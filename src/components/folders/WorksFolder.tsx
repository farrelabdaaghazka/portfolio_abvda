import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { PROJECTS } from "../../data/portfolioData";
import type { ProjectItem } from "../../types/portfolio";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface ProjectRowProps {
  project: ProjectItem;
  index: number;
  onOpenProject: (index: number) => void;
}

function ProjectRow({ project, index, onOpenProject }: ProjectRowProps) {
  const hoverCardRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = hoverCardRef.current;
    if (!card) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 14;
    const relY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 10;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      card.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0) rotate(2deg)`;
      rafRef.current = null;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (hoverCardRef.current) {
      hoverCardRef.current.style.transform = "";
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenProject(index);
    }
  };

  return (
    <article
      className="project-row"
      tabIndex={0}
      aria-label={`${project.no}. ${project.title}, ${project.sector}. Press Enter to open project spread.`}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span className="project-no">{project.no}</span>
      <div className="project-main">
        <span>{project.sector}</span>
        <h3>{project.title}</h3>
        <p>{project.evidence}</p>
      </div>
      <div className="project-actions">
        <ExternalLinkButton href={project.githubUrl} showArrow>
          GITHUB
        </ExternalLinkButton>
        <button type="button" onClick={() => onOpenProject(index)}>
          OPEN SPREAD <ArrowIcon />
        </button>
      </div>
      <div className="hover-card" ref={hoverCardRef} aria-hidden="true">
        <span>DOSSIER {project.no}</span>
        <strong>{project.sector}</strong>
        <p>Open methods, stack, and audit formula.</p>
      </div>
    </article>
  );
}

interface WorksFolderProps {
  onOpenProject: (index: number) => void;
}

export function WorksFolder({ onOpenProject }: WorksFolderProps) {
  return (
    <div className="folder-content works-content">
      <div className="section-heading">
        <span>02 PROJECT INDEX</span>
        <h2>Selected works</h2>
        <p>Systems designed to survive review.</p>
      </div>
      <div className="project-list">
        {PROJECTS.map((project, index) => (
          <ProjectRow
            key={project.no}
            project={project}
            index={index}
            onOpenProject={onOpenProject}
          />
        ))}
      </div>
    </div>
  );
}
