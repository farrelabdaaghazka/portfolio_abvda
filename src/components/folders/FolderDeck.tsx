import { FOLDERS } from "../../data/portfolioData";
import type {
  FolderId,
  LabItem,
  ProjectItem,
  ViewPreset,
} from "../../types/portfolio";
import { AboutFolder } from "./AboutFolder";
import { ExperienceFolder } from "./ExperienceFolder";
import { LabFolder } from "./LabFolder";
import { WorksFolder } from "./WorksFolder";

interface FolderDeckProps {
  activeFolderId: FolderId;
  activePreset: ViewPreset;
  projects: ProjectItem[];
  labItems: LabItem[];
  onSelectFolder: (id: FolderId) => void;
  onOpenSpread: (slug: string) => void;
}

export function FolderDeck({
  activeFolderId,
  activePreset,
  projects,
  labItems,
  onSelectFolder,
  onOpenSpread,
}: FolderDeckProps) {
  const activeFolderIndex = Math.max(
    0,
    FOLDERS.findIndex((folder) => folder.id === activeFolderId),
  );
  const currentFolder = FOLDERS[activeFolderIndex];
  const prevFolder =
    FOLDERS[(activeFolderIndex + FOLDERS.length - 1) % FOLDERS.length];
  const nextFolder = FOLDERS[(activeFolderIndex + 1) % FOLDERS.length];

  return (
    <section className={`deck deck-${activeFolderId}`} id="dossiers">
      <div className="folder-tabs" role="tablist" aria-label="Portfolio dossiers">
        {FOLDERS.map((folder) => {
          const isActive = activeFolderId === folder.id;
          return (
            <button
              key={folder.id}
              id={`tab-${folder.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${folder.id}`}
              className={isActive ? "active" : ""}
              onClick={() => onSelectFolder(folder.id)}
            >
              <span>{folder.no}.</span> {folder.label}
            </button>
          );
        })}
      </div>
      <div
        className="folder-sheet"
        role="tabpanel"
        id={`panel-${activeFolderId}`}
        aria-labelledby={`tab-${activeFolderId}`}
      >
        {activeFolderId === "about" && <AboutFolder />}
        {activeFolderId === "works" && (
          <WorksFolder
            projects={projects}
            activePreset={activePreset}
            onOpenSpread={onOpenSpread}
          />
        )}
        {activeFolderId === "experience" && <ExperienceFolder />}
        {activeFolderId === "lab" && (
          <LabFolder
            items={labItems}
            activePreset={activePreset}
            onOpenSpread={onOpenSpread}
          />
        )}
        <footer className="flipper">
          <button
            type="button"
            onClick={() => onSelectFolder(prevFolder.id)}
          >
            <span>PREVIOUS</span>
            {prevFolder.no}. {prevFolder.label}
          </button>
          <p>
            ACTIVE DOSSIER <strong>{currentFolder.no} / 04</strong>
          </p>
          <button
            type="button"
            onClick={() => onSelectFolder(nextFolder.id)}
          >
            <span>NEXT</span>
            {nextFolder.no}. {nextFolder.label}
          </button>
        </footer>
      </div>
    </section>
  );
}