import type { ViewPreset } from "../../types/portfolio";
import { AbdaLogo } from "../common/AbdaLogo";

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
  const handleDownloadClick = () => {
    onNotifyCv?.(`OPENING ${activePreset.cvFileName.toUpperCase()}`);
  };

  return (
    <header className="masthead">
      <div className="masthead-top">
        <AbdaLogo onReplay={onReplayIntro} pulsing={logoPulsing} />

        <nav aria-label="Dossier actions">
          <a
            href={activePreset.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={activePreset.cvFileName}
            className="masthead-cv-btn"
            onClick={handleDownloadClick}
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
            target="_blank"
            rel="noopener noreferrer"
            download={activePreset.cvFileName}
            className="mobile-cv-btn"
            onClick={handleDownloadClick}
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