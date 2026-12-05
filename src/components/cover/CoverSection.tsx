import { useState } from "react";
import { useDossier } from "../../context/DossierContext";
import { PROFILE, SDG_ITEMS, SOCIAL_LINKS } from "../../data/portfolioData";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface CoverSectionProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function CoverSection({ onCopyEmail, copied }: CoverSectionProps) {
  const dossier = useDossier();
  const profile = dossier?.profile ?? PROFILE;
  const sdgItems = dossier?.sdgItems ?? SDG_ITEMS;
  const socialLinks = dossier?.socials ?? SOCIAL_LINKS;

  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedSdgs, setFailedSdgs] = useState<Record<string, boolean>>({});

  return (
    <section className="cover" aria-label="Introduction">
      <div className="cover-grid">
        <div className="cover-copy">
          <div className="identity-row">
            <p className="cover-hook">{profile.hook}</p>
          </div>

          <h1>
            <span>{profile.firstName}</span>
            <em>{profile.lastName}</em>
          </h1>

          <p className="statement">{profile.statement}</p>

          <div
            className="sdg-columns"
            aria-label="Aligned Sustainable Development Goals"
          >
            {sdgItems.map((sdg) => (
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
                <img src={profile.markSrc} alt={profile.markAlt} />
                <span>{profile.fullName.toUpperCase()}</span>
              </div>
            ) : (
              <img
                src={profile.portraitSrc}
                alt={profile.portraitAlt}
                onError={() => setPortraitFailed(true)}
              />
            )}
          </div>
          <figcaption>{profile.portraitCaption}</figcaption>
        </figure>
      </div>

      <div className="colophon">
        {socialLinks.map((link) => (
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
          <strong>{profile.email}</strong>
          <span aria-hidden="true">{copied ? "✓" : "↗"}</span>
        </button>
      </div>
    </section>
  );
}