import { PROFILE, SOCIAL_LINKS } from "../../data/portfolioData";
import { AbdaLogo } from "../common/AbdaLogo";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

interface MastheadProps {
  onCopyEmail: () => void;
  onReplayIntro: () => void;
  logoPulsing?: boolean;
}

export function Masthead({
  onCopyEmail,
  onReplayIntro,
  logoPulsing = false,
}: MastheadProps) {
  return (
    <header className="masthead">
      <AbdaLogo onReplay={onReplayIntro} pulsing={logoPulsing} />
      <nav aria-label="Social links">
        {SOCIAL_LINKS.map((link) => (
          <ExternalLinkButton key={link.label} href={link.href} showArrow>
            {link.label}
          </ExternalLinkButton>
        ))}
        <button type="button" onClick={onCopyEmail}>
          Copy email
        </button>
      </nav>
      <div className="mobile-nav">
        <ExternalLinkButton href={PROFILE.githubUrl} showArrow>
          GitHub
        </ExternalLinkButton>
        <button type="button" onClick={onCopyEmail}>
          Copy email
        </button>
      </div>
    </header>
  );
}
