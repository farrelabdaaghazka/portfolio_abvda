import { useEffect, useRef, type MouseEvent } from "react";
import { PROJECTS } from "../../data/portfolioData";
import type { ArtifactLink } from "../../types/portfolio";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

interface ProjectSpreadModalProps {
  projectIndex: number;
  onClose: () => void;
}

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
      <strong>{artifact.statusText ?? "Upload pending"}</strong>
    </p>
  );
}

export function ProjectSpreadModal({
  projectIndex,
  onClose,
}: ProjectSpreadModalProps) {
  const project = PROJECTS[projectIndex];
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [projectIndex]);

  if (!project) return null;

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-spread-title"
      onClick={handleBackdropClick}
    >
      <div className="spread">
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project dossier"
        >
          CLOSE ×
        </button>
        <article className="spread-page left-page">
          <div className="spread-meta">
            <span>DOSSIER {project.no} / 04</span>
            <strong>{project.sector}</strong>
          </div>
          <h2 id="project-spread-title">{project.title}</h2>
          <section>
            <h3>THE PROBLEM</h3>
            <p>{project.problem}</p>
          </section>
          <section>
            <h3>ENGINEERING APPROACH</h3>
            <p>{project.approach}</p>
          </section>
          <section>
            <h3>VERIFIABLE IMPACT</h3>
            <p>{project.impact}</p>
          </section>
          <div className="artifact-links">
            {project.artifacts.map((artifact) => (
              <ArtifactLinkRow key={artifact.badge} artifact={artifact} />
            ))}
          </div>
        </article>
        <article className="spread-page right-page">
          <h3>TECHNICAL STACK</h3>
          <div className="pills">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <h3>PIPELINE & VERIFICATION STEPS</h3>
          <ol>
            {project.steps.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <div className="formula">
            <span>AUDIT AND CALCULATION LOGIC</span>
            <code>{project.formula}</code>
            <p>{project.formulaMeta}</p>
            <small>{project.evidence}</small>
          </div>
          <div className="verification">{project.auditState}</div>
        </article>
      </div>
    </div>
  );
}
