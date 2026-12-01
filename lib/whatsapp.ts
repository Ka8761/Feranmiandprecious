// Helpers that make the WhatsApp buttons open reliably.
// Hyphens and dashes are stripped from every message that is sent.

export function cleanChatText(text: string) {
  return text
    .replace(/[-\u2010-\u2015\u2212]/g, " ")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export function whatsappUrl(number: string, text?: string) {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(cleanChatText(text))}` : base;
}

// Clicks a real link, which browsers and phones treat as a genuine tap
// (window.open with "noopener" was being blocked or ignored).
export function openWhatsApp(number: string, text?: string) {
  const a = document.createElement("a");
  a.href = whatsappUrl(number, text);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
