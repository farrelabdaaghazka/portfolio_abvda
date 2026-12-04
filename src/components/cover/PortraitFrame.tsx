import { useState } from "react";

interface PortraitFrameProps {
  src: string;
  alt: string;
  caption: string;
  fallbackMarkSrc: string;
  initialsLabel?: string;
}

export function PortraitFrame({
  src,
  alt,
  caption,
  fallbackMarkSrc,
  initialsLabel = "FARREL ABDA AGHAZKA",
}: PortraitFrameProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure className="portrait-card">
      <div className="portrait-wrap">
        {imageFailed ? (
          <div className="portrait-fallback" role="img" aria-label={alt}>
            <img src={fallbackMarkSrc} alt="" width={64} height={64} />
            <span>{initialsLabel}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
