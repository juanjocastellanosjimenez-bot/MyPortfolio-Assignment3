import { useState } from "react";

// Shows an image from /public/images. If the file is missing, a colored placeholder appears instead.
// Images below the fold load lazily; pass `eager` for the main image at the top of a page.
export default function Img({ src, alt, className = "", eager = false }) {
  const [isMissing, setIsMissing] = useState(false);
  if (isMissing) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}>{alt}</div>;
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setIsMissing(true)}
    />
  );
}
