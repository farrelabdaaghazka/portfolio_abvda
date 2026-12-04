import { LAB_ITEMS, LAB_QUOTE } from "../../data/portfolioData";
import type { LabItem } from "../../types/portfolio";
import { ArrowIcon, ExternalLinkButton } from "../common/ExternalLinkButton";

interface LabFolderProps {
  onNotifyPending?: (message: string) => void;
}

interface LabRowProps {
  item: LabItem;
  onNotifyPending?: (message: string) => void;
}

function LabRow({ item, onNotifyPending }: LabRowProps) {
  return (
    <article>
      <span>{item.no}</span>
      <div>
        <small>{item.tool}</small>
        <h3>{item.title}</h3>
        <p>{item.meta}</p>
      </div>
      {item.href ? (
        <ExternalLinkButton href={item.href} showArrow>
          VIEW STUDY
        </ExternalLinkButton>
      ) : (
        <button
          type="button"
          title="Study artifact upload pending"
          onClick={() =>
            onNotifyPending?.(`${item.tool.toUpperCase()} STUDY UPLOAD PENDING`)
          }
        >
          VIEW STUDY <ArrowIcon />
        </button>
      )}
    </article>
  );
}

export function LabFolder({ onNotifyPending }: LabFolderProps) {
  return (
    <div className="folder-content lab-content">
      <div className="section-heading">
        <span>04 WORKING PAPERS</span>
        <h2>Lab</h2>
        <p>
          Experimental and analytical builds across behavior, prediction, and
          civic interfaces.
        </p>
      </div>
      <div className="lab-list">
        {LAB_ITEMS.map((item) => (
          <LabRow
            key={item.no}
            item={item}
            onNotifyPending={onNotifyPending}
          />
        ))}
      </div>
      <blockquote>{LAB_QUOTE}</blockquote>
    </div>
  );
}
