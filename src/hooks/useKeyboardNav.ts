import { useEffect } from "react";
import type { FolderId, FolderTab } from "../types/portfolio";

interface UseKeyboardNavOptions {
  folders: FolderTab[];
  isModalOpen: boolean;
  onSelectFolder: (id: FolderId) => void;
  onEscape: () => void;
  onPrevSpread: () => void;
  onNextSpread: () => void;
}

export function useKeyboardNav({
  folders,
  isModalOpen,
  onSelectFolder,
  onEscape,
  onPrevSpread,
  onNextSpread,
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

      if (event.key === "Escape") {
        onEscape();
        return;
      }

      if (isModalOpen) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          onPrevSpread();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          onNextSpread();
        }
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
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    folders,
    isModalOpen,
    onEscape,
    onNextSpread,
    onPrevSpread,
    onSelectFolder,
  ]);
}