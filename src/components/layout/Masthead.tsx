import { SOCIAL_LINKS } from "../../data/portfolioData";
import type { ViewPreset } from "../../types/portfolio";
import { AbdaLogo } from "../common/AbdaLogo";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

interface MastheadProps {
  activePreset: ViewPreset;
  onCopyEmail: () => void;
  copied: boolean;
  onReplayIntro: () => void;
  onNotifyCv?: (message: string) => void;
  logoPulsing?: boolean;
}

export function Masthead({
  activePreset,
  onCopyEmail,
  copied,
  onReplayIntro,
  onNotifyCv,
  logoPulsing = false,
}: MastheadProps) {
  const handleDownloadCv = () => {
    onNotifyCv?.(`DOWNLOADING ${activePreset.cvFileName.toUpperCase()}`);
  };

  return (
    <header className="masthead">
      <div className="masthead-top">
        <AbdaLogo onReplay={onReplayIntro} pulsing={logoPulsing} />

        <nav aria-label="Social and dossier actions">
          {SOCIAL_LINKS.map((link) => (
            <ExternalLinkButton key={link.label} href={link.href} showArrow>
              {link.label}
            </ExternalLinkButton>
          ))}
          <a
            href={activePreset.cvUrl}
            download={activePreset.cvFileName}
            className="masthead-cv-btn"
            onClick={handleDownloadCv}
          >
            {activePreset.cvButtonLabel} <span>↓</span>
          </a>
          <button
            type="button"
            className={`masthead-copy-btn${copied ? " copied" : ""}`}
            onClick={onCopyEmail}
          >
            {copied ? "Copied ✓" : "Copy Email"}
          </button>
        </nav>

        <div className="mobile-nav">
          <a
            href={activePreset.cvUrl}
            download={activePreset.cvFileName}
            className="mobile-cv-btn"
            onClick={handleDownloadCv}
          >
            CV ↓
          </a>
          <button
            type="button"
            className={copied ? "copied" : ""}
            onClick={onCopyEmail}
          >
            {copied ? "Copied ✓" : "Copy Email"}
          </button>
        </div>
      </div>
    </header>
  );
}