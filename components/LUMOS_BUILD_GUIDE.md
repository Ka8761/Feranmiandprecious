# Building Lumos as a .exe (Windows) or .dmg (macOS)

## Prerequisites
- Node.js 18+ installed: https://nodejs.org
- The full Lumos source folder (everything in /home/claude/lumos/)

---

## Step 1 — Add Electron to the project

In the lumos/ folder, run:

```bash
npm install --save-dev electron electron-builder
```

---

## Step 2 — Create electron/main.js

```js
const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron')
const path = require('path')
const os = require('os')

let win, tray

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 900,
    minHeight: 600,
    frame: true,
    backgroundColor: '#0a0a0b',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    title: 'Lumos — Eye Care',
    icon: path.join(__dirname, '../public/icon.png'),
  })

  // In dev: load Vite dev server
  // In prod: load built index.html
  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  // Expose OS info to renderer
  win.webContents.executeJavaScript(`
    window.__LUMOS_OS__ = {
      username: '${os.userInfo().username}',
      hostname: '${os.hostname()}',
      platform: '${os.platform()}',
      arch: '${os.arch()}',
      totalMemory: ${Math.round(os.totalmem() / 1024**3)},
      cpus: ${os.cpus().length},
      release: '${os.release()}',
    }
  `)
}

app.whenReady().then(() => {
  createWindow()

  // System tray
  const icon = nativeImage.createFromPath(path.join(__dirname, '../public/icon.png'))
  tray = new Tray(icon.resize({ width: 16, height: 16 }))
  tray.setToolTip('Lumos — Eye Protection Active')
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Open Lumos', click: () => win.show() },
    { label: 'Take Break Now', click: () => win.webContents.executeJavaScript('window.__triggerBreak && window.__triggerBreak()') },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() },
  ]))
  tray.on('double-click', () => win.show())
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
```

---

## Step 3 — Update package.json

Add this to your package.json:

```json
{
  "main": "electron/main.js",
  "scripts": {
    "electron": "electron .",
    "electron:dev": "NODE_ENV=development electron .",
    "build:win": "vite build && electron-builder --win",
    "build:mac": "vite build && electron-builder --mac",
    "build:all": "vite build && electron-builder --win --mac"
  },
  "build": {
    "appId": "com.lumos.eyecare",
    "productName": "Lumos",
    "copyright": "Copyright © 2025 Lumos",
    "icon": "public/icon.png",
    "win": {
      "target": "nsis",
      "icon": "public/icon.ico"
    },
    "mac": {
      "target": "dmg",
      "icon": "public/icon.icns",
      "category": "public.app-category.healthcare-fitness"
    },
    "nsis": {
      "installerIcon": "public/icon.ico",
      "uninstallerIcon": "public/icon.ico",
      "installerHeader": "public/icon.ico",
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true,
      "shortcutName": "Lumos"
    },
    "files": ["dist/**/*", "electron/**/*", "public/**/*"],
    "directories": { "output": "release" }
  }
}
```

---

## Step 4 — Build the .exe

```bash
# For Windows installer (.exe)
npm run build:win

# For macOS disk image (.dmg)
npm run build:mac

# Both at once (requires Mac or Windows CI)
npm run build:all
```

The output `.exe` installer appears in `release/` folder.

---

## Paystack Setup (IMPORTANT — replace test key)

1. Create a Paystack account at https://paystack.com
2. Go to Settings → API Keys
3. Copy your **Live Public Key** (starts with `pk_live_`)
4. In `src/pages/Pricing.jsx`, replace:
   `'pk_test_YOUR_PAYSTACK_PUBLIC_KEY'`
   with your real key: `'pk_live_xxxxxxxxxxxx'`

### Your Bank Details for Paystack Settlement:
- **Nigerian settlement**: OPay 8035581475 (add as settlement bank in Paystack dashboard)
- **USD settlement**: Lead Bank — Account: 219160977210, Routing: 101019644

For USD payments from international users, Paystack will settle in NGN at the daily exchange rate unless you upgrade to a Paystack USD settlement account.

---

## Real OS Username (Electron only)

In `electron/main.js`, the `os.userInfo().username` is injected into the window
as `window.__LUMOS_OS__.username` — this gets the actual Windows/Mac username,
not a simulated one. Update `Setup.jsx` to read from `window.__LUMOS_OS__` when available.

---

## Auto-launch at Startup (Electron)

```bash
npm install --save auto-launch
```

```js
// In electron/main.js
const AutoLaunch = require('auto-launch')
const lumosLauncher = new AutoLaunch({ name: 'Lumos', path: app.getPath('exe') })
lumosLauncher.enable()
```

---

## Overlay as Real Fullscreen (Electron)

For the overlay to be a true system-level black screen (covering taskbar etc.):

```js
// Create a transparent fullscreen window for the break overlay
const overlayWin = new BrowserWindow({
  fullscreen: true,
  transparent: false,
  backgroundColor: '#000000',
  alwaysOnTop: true,
  skipTaskbar: true,
  frame: false,
})
```

This is the proper way to do a safe black screen overlay — it does NOT shut down
the system, cannot cause data loss, and the user can dismiss it from within Lumos.
