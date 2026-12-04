import type { ReactNode } from "react";

export function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

interface ExternalLinkButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
  title?: string;
}

export function ExternalLinkButton({
  href,
  children,
  className,
  showArrow = false,
  ariaLabel,
  title,
}: ExternalLinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      title={title}
    >
      {children}
      {showArrow && (
        <>
          {" "}
          <ArrowIcon />
        </>
      )}
    </a>
  );
}
