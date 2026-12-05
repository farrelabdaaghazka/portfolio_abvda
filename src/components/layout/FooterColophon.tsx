import { useDossier } from "../../context/DossierContext";
import { PROFILE, SOCIAL_LINKS } from "../../data/portfolioData";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface FooterColophonProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function FooterColophon({ onCopyEmail, copied }: FooterColophonProps) {
  const dossier = useDossier();
  const socialLinks = dossier?.socials ?? SOCIAL_LINKS;
  const email = dossier?.profile?.email ?? PROFILE.email;

  return (
    <div className="colophon">
      {socialLinks.map((link) => (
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
        <strong>{copied ? "Ready to paste" : email}</strong>
        <span aria-hidden="true">{copied ? "✓" : "↗"}</span>
      </button>
    </div>
  );
}