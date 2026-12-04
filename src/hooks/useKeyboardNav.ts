import { useEffect } from "react";
import type { FolderId, FolderTab } from "../types/portfolio";

interface UseKeyboardNavOptions {
  folders: FolderTab[];
  onSelectFolder: (id: FolderId) => void;
  onEscape: () => void;
}

export function useKeyboardNav({
  folders,
  onSelectFolder,
  onEscape,
}: UseKeyboardNavOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      if (
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        tagName === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      const folderIndex = Number(event.key) - 1;
      const matchedFolder =
        Number.isInteger(folderIndex) && folderIndex >= 0
          ? folders[folderIndex]
          : undefined;

      if (matchedFolder) {
        onSelectFolder(matchedFolder.id);
        document
          .querySelector("#dossiers")
          ?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (event.key === "Escape") {
        onEscape();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [folders, onEscape, onSelectFolder]);
}
