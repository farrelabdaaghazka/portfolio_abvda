import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import type { ArtifactLink, SpreadRecord } from "../../types/portfolio";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

interface ProjectSpreadModalProps {
  records: SpreadRecord[];
  activeSlug: string;
  onSelectSlug: (slug: string) => void;
  onClose: () => void;
}

type ViewerMode = "plates" | "deck";
type MobileSheetTab = "dossier" | "visuals";

function ArtifactLinkRow({ artifact }: { artifact: ArtifactLink }) {
  if (artifact.href) {
    return (
      <ExternalLinkButton
        href={artifact.href}
        className={artifact.badgeClass}
        showArrow
      >
        <span>{artifact.badge}</span>
        {artifact.label}
      </ExternalLinkButton>
    );
  }

  return (
    <p className="artifact-pending">
      <span>{artifact.badge}</span>
      {artifact.label}{" "}
      <strong>{artifact.statusText ?? "Archived"}</strong>
    </p>
  );
}

export function ProjectSpreadModal({
  records,
  activeSlug,
  onSelectSlug,
  onClose,
}: ProjectSpreadModalProps) {
  const currentIndex = Math.max(
    0,
    records.findIndex((item) => item.slug === activeSlug),
  );
  const record = records[currentIndex];
  const prevRecord =
    records[(currentIndex + records.length - 1) % records.length];
  const nextRecord = records[(currentIndex + 1) % records.length];

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const sheetScrollRef = useRef<HTMLDivElement | null>(null);

  const [turnDirection, setTurnDirection] = useState<"next" | "prev" | "open">(
    "open",
  );
  const [viewerMode, setViewerMode] = useState<ViewerMode>("deck");
  const [mobileTab, setMobileTab] = useState<MobileSheetTab>("dossier");
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [brokenPlates, setBrokenPlates] = useState<Record<string, boolean>>({});

  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    setActivePlateIndex(0);
    setActiveSlideIndex(0);
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    sheetScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeSlug]);

  useEffect(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [activePlateIndex, viewerMode]);

  if (!record) return null;

  const plates = record.figures;
  const activePlate = plates[activePlateIndex] ?? plates[0];
  const isPlateBroken = activePlate
    ? Boolean(brokenPlates[activePlate.id])
    : true;
  const slides = record.slides;
  const activeSlide = slides[activeSlideIndex] ?? slides[0];

  const handleNavigatePrev = () => {
    if (!prevRecord) return;
    setTurnDirection("prev");
    onSelectSlug(prevRecord.slug);
  };

  const handleNavigateNext = () => {
    if (!nextRecord) return;
    setTurnDirection("next");
    onSelectSlug(nextRecord.slug);
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleStagePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isPlateBroken) return;
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragOriginRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      baseX: pan.x,
      baseY: pan.y,
      moved: false,
    };
    if (zoomed) {
      setIsDragging(true);
    }
  };

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragOriginRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 5) {
      drag.moved = true;
    }
    if (!zoomed) return;
    const maxOffset = 180;
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, drag.baseX + dx));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, drag.baseY + dy));
    setPan({ x: clampedX, y: clampedY });
  };

  const handleStagePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragOriginRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
    if (!drag.moved) {
      setZoomed((prev) => {
        const next = !prev;
        if (!next) setPan({ x: 0, y: 0 });
        return next;
      });
    }
    dragOriginRef.current = null;
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-spread-title"
      onClick={handleBackdropClick}
    >
      <div
        key={record.slug}
        className={`spread spread-enter-${turnDirection}`}
        ref={sheetScrollRef}
      >
        <header className="spread-topbar">
          <div className="spread-nav-cluster">
            <button
              type="button"
              className="spread-nav-btn"
              onClick={handleNavigatePrev}
              aria-label={`Previous entry: ${prevRecord?.title ?? ""}`}
            >
              Prev
            </button>
            <span className="spread-counter">
              {currentIndex + 1} of {records.length} (
              {record.sourceFolder === "works" ? "Selected Works" : "Lab"})
            </span>
            <button
              type="button"
              className="spread-nav-btn"
              onClick={handleNavigateNext}
              aria-label={`Next entry: ${nextRecord?.title ?? ""}`}
            >
              Next
            </button>
          </div>

          <div
            className="mobile-sheet-tabs"
            role="tablist"
            aria-label="Mobile spread view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "dossier"}
              className={mobileTab === "dossier" ? "active" : ""}
              onClick={() => setMobileTab("dossier")}
            >
              Summary
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "visuals"}
              className={mobileTab === "visuals" ? "active" : ""}
              onClick={() => setMobileTab("visuals")}
            >
              Figures &amp; Notes
            </button>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            Close
          </button>
        </header>

        <div className="spread-columns">
          <div className="spread-gutter-shadow" aria-hidden="true" />

          <article
            className={`spread-page left-page${mobileTab !== "dossier" ? " mobile-hidden" : ""}`}
          >
            <div className="spread-meta">
              <span>
                No. {record.no} ({record.year})
              </span>
              <strong>{record.sector}</strong>
            </div>

            <h2 id="project-spread-title">{record.title}</h2>

            <section>
              <h3>Problem Context</h3>
              <p>{record.problem}</p>
            </section>

            <section>
              <h3>Methodology</h3>
              <p>{record.approach}</p>
              <ol className="spread-steps">
                {record.steps.map((step, index) => (
                  <li key={step}>
                    <span>{index + 1}.</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h3>Outcome</h3>
              <p>{record.impact}</p>
            </section>

            <div className="spread-bottom-anchor">
              <p className="stack-inline-list" aria-label="Tools used">
                <strong>Tools:</strong> {record.stack.join(", ")}
              </p>
              <div className="artifact-links">
                {record.githubUrl && (
                  <ExternalLinkButton
                    href={record.githubUrl}
                    className="github-badge"
                    showArrow
                  >
                    <span>GITHUB</span>
                    Source Repository
                  </ExternalLinkButton>
                )}
                {record.liveDemoUrl && (
                  <ExternalLinkButton
                    href={record.liveDemoUrl}
                    className="looker-badge"
                    showArrow
                  >
                    <span>DEMO</span>
                    Live Deployment
                  </ExternalLinkButton>
                )}
                {record.artifacts
                  .filter(
                    (a) =>
                      a.badge !== "GITHUB" &&
                      (!record.liveDemoUrl || a.href !== record.liveDemoUrl),
                  )
                  .map((artifact) => (
                    <ArtifactLinkRow key={artifact.badge} artifact={artifact} />
                  ))}
              </div>
            </div>
          </article>

          <article
            className={`spread-page right-page${mobileTab !== "visuals" ? " mobile-hidden" : ""}`}
          >
            <div className="viewer-header">
              <div
                className="viewer-mode-switch"
                role="tablist"
                aria-label="View mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewerMode === "deck"}
                  className={viewerMode === "deck" ? "active" : ""}
                  onClick={() => setViewerMode("deck")}
                >
                  Briefing ({slides.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewerMode === "plates"}
                  className={viewerMode === "plates" ? "active" : ""}
                  onClick={() => setViewerMode("plates")}
                >
                  Figures ({plates.length})
                </button>
              </div>

              {viewerMode === "plates" && !isPlateBroken && (
                <button
                  type="button"
                  className="viewer-action-chip"
                  onClick={() => {
                    setZoomed((prev) => {
                      const next = !prev;
                      if (!next) setPan({ x: 0, y: 0 });
                      return next;
                    });
                  }}
                >
                  {zoomed ? "1.0×" : "1.75×"}
                </button>
              )}
            </div>

            {viewerMode === "plates" && activePlate && (
              <div className="plate-viewer" key={`${record.slug}-plates`}>
                <div
                  className="plate-index-tabs"
                  role="tablist"
                  aria-label="Figures"
                >
                  {plates.map((plate, idx) => (
                    <button
                      key={plate.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activePlateIndex}
                      className={idx === activePlateIndex ? "active" : ""}
                      onClick={() => setActivePlateIndex(idx)}
                    >
                      Fig. {idx + 1}
                    </button>
                  ))}
                </div>

                <div
                  className={`plate-canvas${zoomed ? " is-zoomed" : ""}${isDragging ? " is-dragging" : ""}${isPlateBroken ? " is-missing" : ""}`}
                  onPointerDown={handleStagePointerDown}
                  onPointerMove={handleStagePointerMove}
                  onPointerUp={handleStagePointerUp}
                  onPointerCancel={handleStagePointerUp}
                  role="img"
                  aria-label={activePlate.alt}
                >
                  {isPlateBroken ? (
                    <div className="plate-placeholder">
                      <span>Figure {activePlateIndex + 1}</span>
                      <strong>{activePlate.alt}</strong>
                      <small>Diagram in preparation for print release</small>
                    </div>
                  ) : (
                    <img
                      key={activePlate.id}
                      src={activePlate.src}
                      alt={activePlate.alt}
                      draggable={false}
                      className="plate-image"
                      onError={() =>
                        setBrokenPlates((prev) => ({
                          ...prev,
                          [activePlate.id]: true,
                        }))
                      }
                      style={{
                        transform: zoomed
                          ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(1.75)`
                          : "translate3d(0, 0, 0) scale(1)",
                      }}
                    />
                  )}
                </div>

                <p className="plate-caption-clean">
                  <strong>Figure {activePlateIndex + 1}.</strong>{" "}
                  {activePlate.caption.replace(/^Fig\.\s*\d+\s*[—-]\s*/i, "")}
                </p>
              </div>
            )}

            {viewerMode === "deck" && activeSlide && (
              <div className="deck-viewer" key={`${record.slug}-deck`}>
                <div className="deck-toolbar">
                  <span className="deck-counter">
                    Page {activeSlideIndex + 1} of {slides.length}
                  </span>
                  <div className="deck-controls">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((i) => Math.max(0, i - 1))
                      }
                      disabled={activeSlideIndex === 0}
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((i) =>
                          Math.min(slides.length - 1, i + 1),
                        )
                      }
                      disabled={activeSlideIndex >= slides.length - 1}
                    >
                      Next
                    </button>
                    {record.deckUrl && (
                      <ExternalLinkButton
                        href={record.deckUrl}
                        className="deck-pdf-link"
                        showArrow
                      >
                        PDF
                      </ExternalLinkButton>
                    )}
                  </div>
                </div>

                {record.deckUrl ? (
                  <div className="deck-pdf-embed">
                    <iframe
                      src={record.deckUrl}
                      title={`${record.title} presentation PDF`}
                    />
                  </div>
                ) : (
                  <div className="slide-sheet" key={activeSlide.id}>
                    <h4>{activeSlide.title}</h4>
                    <p className="slide-summary">{activeSlide.summary}</p>

                    <ul className="slide-bullets">
                      {activeSlide.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div
                  className="slide-dots"
                  role="tablist"
                  aria-label="Page selector"
                >
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlideIndex}
                      className={idx === activeSlideIndex ? "active" : ""}
                      onClick={() => setActiveSlideIndex(idx)}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}