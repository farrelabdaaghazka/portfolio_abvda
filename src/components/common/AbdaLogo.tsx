import { useState, type AnimationEvent } from "react";
import { useDossier } from "../../context/DossierContext";
import { PROFILE } from "../../data/portfolioData";

function AbdaFallbackGlyph({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect width="36" height="36" fill="#141518" />
      <path d="M18 6L8 30H13.5L18 18.5L22.5 30H28L18 6Z" fill="#F5F4EF" />
      <rect x="13" y="21" width="10" height="2.5" fill="#74B749" />
    </svg>
  );
}

interface SplitMarkWingsProps {
  size: number;
  halfClassName: string;
  leftClassName: string;
  rightClassName: string;
  imgClassName?: string;
}

function SplitMarkWings({
  size,
  halfClassName,
  leftClassName,
  rightClassName,
  imgClassName,
}: SplitMarkWingsProps) {
  const dossier = useDossier();
  const markSrc = dossier?.profile?.markSrc ?? PROFILE.markSrc;
  const [markFailed, setMarkFailed] = useState(false);

  const renderHalf = (sideClass: string) => (
    <div className={`${halfClassName} ${sideClass}`}>
      {markFailed ? (
        <AbdaFallbackGlyph size={size} />
      ) : (
        <img
          className={imgClassName}
          src={markSrc}
          alt=""
          width={size}
          height={size}
          onError={() => setMarkFailed(true)}
        />
      )}
    </div>
  );

  return (
    <>
      {renderHalf(leftClassName)}
      {renderHalf(rightClassName)}
    </>
  );
}

interface AbdaLogoProps {
  compact?: boolean;
  pulsing?: boolean;
  onReplay?: () => void;
  title?: string;
}

export function AbdaLogo({
  compact = false,
  pulsing = false,
  onReplay,
  title,
}: AbdaLogoProps) {
  const dossier = useDossier();
  const displayTitle = title ?? dossier?.profile?.brandTitle ?? PROFILE.brandTitle;
  const size = compact ? 35 : 36;

  return (
    <div className="brand-lockup">
      <button
        type="button"
        className={`brand-symbol${compact ? " compact" : ""}${pulsing ? " snap" : ""}`}
        onClick={onReplay}
        aria-label="Replay logo introduction"
      >
        <SplitMarkWings
          size={size}
          halfClassName="brand-half"
          leftClassName="brand-left"
          rightClassName="brand-right"
          imgClassName={compact ? "brand-mark compact" : "brand-mark"}
        />
      </button>
      <div>
        <strong>{displayTitle}</strong>
      </div>
    </div>
  );
}

interface IntroOverlayProps {
  introPulse: boolean;
  onSkip: () => void;
  onSnap: () => void;
}

export function IntroOverlay({
  introPulse,
  onSkip,
  onSnap,
}: IntroOverlayProps) {
  const dossier = useDossier();
  const introLabel = dossier?.profile?.introLabel ?? PROFILE.introLabel;

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.animationName === "introExit") {
      onSkip();
    }
  };

  return (
    <div
      className="intro"
      role="dialog"
      aria-label="Portfolio introduction"
      onAnimationEnd={handleAnimationEnd}
    >
      <button type="button" className="intro-skip" onClick={onSkip}>
        Skip intro
      </button>
      <button
        type="button"
        className={`intro-lock ${introPulse ? "snap" : ""}`}
        aria-label="Interactive Abda emblem"
        onClick={onSnap}
      >
        <SplitMarkWings
          size={160}
          halfClassName="intro-half"
          leftClassName="intro-left"
          rightClassName="intro-right"
        />
      </button>
      <div className="intro-copy">
        <strong>{introLabel}</strong>
      </div>
    </div>
  );
}