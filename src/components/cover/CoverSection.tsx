import { useState } from "react";
import { PROFILE, SDG_ITEMS, SOCIAL_LINKS } from "../../data/portfolioData";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface CoverSectionProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function CoverSection({ onCopyEmail, copied }: CoverSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedSdgs, setFailedSdgs] = useState<Record<string, boolean>>({});

  return (
    <section className="cover" aria-label="Introduction">
      <div className="cover-grid">
        <div className="cover-copy">
          <div className="identity-row">
            <p className="cover-hook">{PROFILE.hook}</p>
          </div>

          <h1>
            <span>{PROFILE.firstName}</span>
            <em>{PROFILE.lastName}</em>
          </h1>

          <p className="statement">{PROFILE.statement}</p>

          <div
            className="sdg-columns"
            aria-label="Aligned Sustainable Development Goals"
          >
            {SDG_ITEMS.map((sdg) => (
              <figure key={sdg.id}>
                {failedSdgs[sdg.id] ? (
                  <span className="sdg-fallback">{sdg.code}</span>
                ) : (
                  <img
                    src={sdg.src}
                    alt={sdg.alt}
                    onError={() =>
                      setFailedSdgs((prev) => ({ ...prev, [sdg.id]: true }))
                    }
                  />
                )}
              </figure>
            ))}
          </div>
        </div>

        <figure className="portrait-card">
          <div className="portrait-wrap">
            {portraitFailed ? (
              <div className="portrait-fallback">
                <img src={PROFILE.markSrc} alt={PROFILE.markAlt} />
                <span>{PROFILE.fullName.toUpperCase()}</span>
              </div>
            ) : (
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                onError={() => setPortraitFailed(true)}
              />
            )}
          </div>
          <figcaption>{PROFILE.portraitCaption}</figcaption>
        </figure>
      </div>

      <div className="colophon">
        {SOCIAL_LINKS.map((link) => (
          <ExternalLinkButton key={link.label} href={link.href}>
            <span>{link.label.toUpperCase()}</span>
            <strong>{link.detail}</strong>
            <ArrowIcon />
          </ExternalLinkButton>
        ))}
        <button
          type="button"
          className={copied ? "copied" : ""}
          onClick={onCopyEmail}
        >
          <span>{copied ? "COPIED TO CLIPBOARD" : "DIRECT EMAIL"}</span>
          <strong>{PROFILE.email}</strong>
          <span aria-hidden="true">{copied ? "✓" : "↗"}</span>
        </button>
      </div>
    </section>
  );
}