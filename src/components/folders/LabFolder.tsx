import type { CSSProperties, KeyboardEvent, MouseEvent } from "react";
import { useDossier } from "../../context/DossierContext";
import { LAB_QUOTE } from "../../data/portfolioData";
import type { LabItem, ViewPreset } from "../../types/portfolio";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface LabFolderProps {
  items: LabItem[];
  activePreset: ViewPreset;
  onOpenSpread: (slug: string) => void;
}

interface LabRowProps {
  item: LabItem;
  rankIndex: number;
  onOpenSpread: (slug: string) => void;
}

function LabRow({ item, rankIndex, onOpenSpread }: LabRowProps) {
  const handleRowClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;
    onOpenSpread(item.slug);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenSpread(item.slug);
    }
  };

  const staggerStyle = {
    "--stagger-index": rankIndex,
  } as CSSProperties;

  return (
    <article
      className="lab-row stagger-row"
      style={staggerStyle}
      tabIndex={0}
      aria-label={`${item.no}. ${item.title}. Open working paper spread.`}
      onClick={handleRowClick}
      onKeyDown={handleKeyDown}
    >
      <span>{item.no}</span>
      <div>
        <small>
          {item.tool} · {item.year}
        </small>
        <h3>{item.title}</h3>
        <p>{item.meta}</p>
      </div>
      <div className="lab-actions">
        {item.href && (
          <ExternalLinkButton href={item.href} showArrow>
            EXTERNAL
          </ExternalLinkButton>
        )}
        <button type="button" onClick={() => onOpenSpread(item.slug)}>
          OPEN SPREAD <ArrowIcon />
        </button>
      </div>
    </article>
  );
}

export function LabFolder({
  items,
  activePreset,
  onOpenSpread,
}: LabFolderProps) {
  const dossier = useDossier();
  const labQuote = dossier?.labQuote ?? LAB_QUOTE;

  return (
    <div className="folder-content lab-content">
      <div className="section-heading">
        <span>
          04 WORKING PAPERS · {activePreset.label.toUpperCase()}
        </span>
        <h2>Lab</h2>
        <p>
          Experimental and analytical builds across behavior, prediction, and
          civic interfaces.
        </p>
      </div>
      <div className="lab-list" key={activePreset.id}>
        {items.map((item, rankIndex) => (
          <LabRow
            key={item.slug}
            item={item}
            rankIndex={rankIndex}
            onOpenSpread={onOpenSpread}
          />
        ))}
      </div>
      <blockquote>{labQuote}</blockquote>
    </div>
  );
}