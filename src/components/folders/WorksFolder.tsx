import {
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import type { ProjectItem, ViewPreset } from "../../types/portfolio";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface ProjectRowProps {
  project: ProjectItem;
  rankIndex: number;
  onOpenSpread: (slug: string) => void;
}

function ProjectRow({ project, rankIndex, onOpenSpread }: ProjectRowProps) {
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
    const relX =
      ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 14;
    const relY =
      ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 10;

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

  const handleRowClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;
    onOpenSpread(project.slug);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenSpread(project.slug);
    }
  };

  const staggerStyle = {
    "--stagger-index": rankIndex,
  } as CSSProperties;

  return (
    <article
      className="project-row stagger-row"
      style={staggerStyle}
      tabIndex={0}
      aria-label={`${project.no}. ${project.title}, ${project.sector}. Open project spread.`}
      onClick={handleRowClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span className="project-no">{project.no}</span>
      <div className="project-main">
        <span>
          {project.sector} · {project.year}
        </span>
        <h3>{project.title}</h3>
        <p>{project.evidence}</p>
      </div>
      <div className="project-actions">
        <ExternalLinkButton href={project.githubUrl} showArrow>
          GITHUB
        </ExternalLinkButton>
        <button type="button" onClick={() => onOpenSpread(project.slug)}>
          OPEN SPREAD <ArrowIcon />
        </button>
      </div>
      <div className="hover-card" ref={hoverCardRef} aria-hidden="true">
        <span>DOSSIER {project.no}</span>
        <strong>{project.sector}</strong>
        <p>Open plates, deck, and audit formula.</p>
      </div>
    </article>
  );
}

interface WorksFolderProps {
  projects: ProjectItem[];
  activePreset: ViewPreset;
  onOpenSpread: (slug: string) => void;
}

export function WorksFolder({
  projects,
  activePreset,
  onOpenSpread,
}: WorksFolderProps) {
  return (
    <div className="folder-content works-content">
      <div className="section-heading">
        <span>
          02 PROJECT INDEX · {activePreset.label.toUpperCase()}
        </span>
        <h2>Selected works</h2>
        <p>Systems designed to survive review.</p>
      </div>
      <div className="project-list" key={activePreset.id}>
        {projects.map((project, rankIndex) => (
          <ProjectRow
            key={project.slug}
            project={project}
            rankIndex={rankIndex}
            onOpenSpread={onOpenSpread}
          />
        ))}
      </div>
    </div>
  );
}