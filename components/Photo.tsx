/* A plain photo frame: shows the image file, nothing else.
   imgClassName: which part of the photo stays in view, e.g. "object-top".
   pushDown: moves the picture down inside its frame by this many percent
   of the frame height (leaves empty space above it), so heads are not cut.
   diagonalTop: slants the top edge of the picture itself (percent of the
   picture height, left side lower), so it can sit under a diagonal edge. */
export default function Photo({
  src,
  alt,
  className = "",
  imgClassName = "object-center",
  pushDown = 0,
  diagonalTop = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  pushDown?: number;
  diagonalTop?: number;
}) {
  return (
    <div className={`relative overflow-hidden ${pushDown ? "" : "bg-sage-pale"} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`absolute left-0 w-full object-cover ${imgClassName}`}
        style={{
          top: `${pushDown}%`,
          height: `${100 - pushDown}%`,
          clipPath: diagonalTop
            ? `polygon(0 ${diagonalTop}%, 100% 0, 100% 100%, 0 100%)`
            : undefined,
        }}
      />
    </div>
  );
}