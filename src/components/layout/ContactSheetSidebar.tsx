import type { FolderId, FolderTab } from "../../types/portfolio";

interface ContactSheetSidebarProps {
  folders: FolderTab[];
  activeFolderId: FolderId;
  onSelectFolder: (id: FolderId) => void;
}

export function ContactSheetSidebar({
  folders,
  activeFolderId,
  onSelectFolder,
}: ContactSheetSidebarProps) {
  const handleSelect = (id: FolderId) => {
    onSelectFolder(id);
    document
      .querySelector("#dossiers")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="contact-sheet" aria-label="Folder quick index">
      <span>CONTACT SHEET</span>
      {folders.map((folder) => (
        <button
          key={folder.id}
          type="button"
          className={activeFolderId === folder.id ? "active" : ""}
          onClick={() => handleSelect(folder.id)}
        >
          <strong>{folder.no}</strong>
          <small>{folder.label}</small>
          <i aria-hidden="true" />
        </button>
      ))}
      <p>
        KEYS [1-4]
        <br />
        FLIP FOLDERS
      </p>
    </aside>
  );
}
