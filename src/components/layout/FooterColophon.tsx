import { PROFILE, SOCIAL_LINKS } from "../../data/portfolioData";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface FooterColophonProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function FooterColophon({ onCopyEmail, copied }: FooterColophonProps) {
  return (
    <div className="colophon">
      {SOCIAL_LINKS.map((link) => (
        <ExternalLinkButton key={link.label} href={link.href}>
          <span>{link.label}</span>
          <strong>{link.detail}</strong>
          <ArrowIcon />
        </ExternalLinkButton>
      ))}
      <button
        type="button"
        onClick={onCopyEmail}
        className={copied ? "copied" : ""}
      >
        <span>{copied ? "Copied" : "Copy email"}</span>
        <strong>{copied ? "Ready to paste" : PROFILE.email}</strong>
        <span aria-hidden="true">{copied ? "✓" : "↗"}</span>
      </button>
    </div>
  );
}
