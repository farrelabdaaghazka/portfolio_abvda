import { useState } from "react";
import { PROFILE, SDG_ITEMS } from "../../data/portfolioData";
import type { SdgItem } from "../../types/portfolio";
import { FooterColophon } from "../layout/FooterColophon";
import { PortraitFrame } from "./PortraitFrame";

interface SdgBadgeProps {
  item: SdgItem;
}

function SdgBadge({ item }: SdgBadgeProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure>
      {imgFailed ? (
        <div className="sdg-fallback" role="img" aria-label={item.alt}>
          {item.code}
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.alt}
          width={48}
          height={48}
          onError={() => setImgFailed(true)}
        />
      )}
    </figure>
  );
}

interface CoverSectionProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function CoverSection({ onCopyEmail, copied }: CoverSectionProps) {
  return (
    <section className="cover" id="cover">
      <div className="cover-grid">
        <div className="cover-copy">
          <p className="cover-hook">{PROFILE.hook}</p>
          <div className="identity-row">
            <h1>
              {PROFILE.firstName} <em>{PROFILE.lastName}</em>
            </h1>
          </div>
          <p className="statement">{PROFILE.statement}</p>
          <div
            className="sdg-columns"
            aria-label="United Nations Sustainable Development Goals"
          >
            {SDG_ITEMS.map((item) => (
              <SdgBadge key={item.id} item={item} />
            ))}
          </div>
        </div>
        <PortraitFrame
          src={PROFILE.portraitSrc}
          alt={PROFILE.portraitAlt}
          caption={PROFILE.portraitCaption}
          fallbackMarkSrc={PROFILE.markSrc}
        />
      </div>
      <FooterColophon onCopyEmail={onCopyEmail} copied={copied} />
    </section>
  );
}
