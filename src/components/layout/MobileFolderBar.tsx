import { useDossier } from "../../context/DossierContext";
import { PROFILE } from "../../data/portfolioData";
import type { FolderId, FolderTab } from "../../types/portfolio";
import { ExternalLinkButton } from "../common/ExternalLinkButton";

interface MobileFolderBarProps {
  folders: FolderTab[];
  activeFolderId: FolderId;
  isOpen: boolean;
  onToggle: () => void;
  onSelectFolder: (id: FolderId) => void;
}

export function MobileFolderBar({
  folders,
  activeFolderId,
  isOpen,
  onToggle,
  onSelectFolder,
}: MobileFolderBarProps) {
  const dossier = useDossier();
  const githubUrl =
    dossier?.socials?.find((s) => s.label.toLowerCase() === "github")?.href ??
    dossier?.profile?.githubUrl ??
    PROFILE.githubUrl;

  const activeFolder = folders.find((folder) => folder.id === activeFolderId);

  const handleSelect = (id: FolderId) => {
    onSelectFolder(id);
    document
      .querySelector("#dossiers")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {isOpen && (
        <div
          id="mobile-folder-drawer"
          className="mobile-drawer"
          aria-label="Folder drawer"
        >
          <p>CHOOSE A DOSSIER</p>
          {folders.map((folder) => (
            <button
              key={folder.id}
              type="button"
              className={folder.id === activeFolderId ? "active" : ""}
              onClick={() => handleSelect(folder.id)}
            >
              <span>{folder.no}</span>
              {folder.label}
            </button>
          ))}
        </div>
      )}
      <div className="mobile-bar">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-folder-drawer"
          onClick={onToggle}
        >
          <span>
            {activeFolder?.no} of 04, {activeFolder?.label}
          </span>
          {isOpen ? "Close folders" : "Browse folders"}
        </button>
        <ExternalLinkButton href={githubUrl}>GitHub</ExternalLinkButton>
      </div>
    </>
  );
}