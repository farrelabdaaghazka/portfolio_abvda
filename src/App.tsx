import { useCallback, useState } from "react";
import { IntroOverlay } from "./components/common/AbdaLogo";
import { CoverSection } from "./components/cover/CoverSection";
import { FolderDeck } from "./components/folders/FolderDeck";
import { ContactSheetSidebar } from "./components/layout/ContactSheetSidebar";
import { Masthead } from "./components/layout/Masthead";
import { MobileFolderBar } from "./components/layout/MobileFolderBar";
import { ProjectSpreadModal } from "./components/modals/ProjectSpreadModal";
import { FOLDERS, PROFILE } from "./data/portfolioData";
import { useClipboard } from "./hooks/useClipboard";
import { useIntroAnimation } from "./hooks/useIntroAnimation";
import { useKeyboardNav } from "./hooks/useKeyboardNav";
import type { FolderId } from "./types/portfolio";

export default function App() {
  const [activeFolderId, setActiveFolderId] = useState<FolderId>("works");
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<
    number | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    introVisible,
    introPulse,
    dockedPulse,
    dismissIntro,
    replayIntro,
    triggerSnap,
  } = useIntroAnimation();

  const { copied, toast, showToast, copyText } = useClipboard(PROFILE.email);

  const handleSelectFolder = useCallback((id: FolderId) => {
    setActiveFolderId(id);
    setSelectedProjectIndex(null);
    setMobileMenuOpen(false);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectIndex(null);
  }, []);

  const handleEscape = useCallback(() => {
    dismissIntro();
    setSelectedProjectIndex(null);
    setMobileMenuOpen(false);
  }, [dismissIntro]);

  const handleToggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((open) => !open);
  }, []);

  useKeyboardNav({
    folders: FOLDERS,
    onSelectFolder: handleSelectFolder,
    onEscape: handleEscape,
  });

  return (
    <>
      {introVisible && (
        <IntroOverlay
          introPulse={introPulse}
          onSkip={dismissIntro}
          onSnap={triggerSnap}
        />
      )}
      <Masthead
        onCopyEmail={copyText}
        onReplayIntro={replayIntro}
        logoPulsing={dockedPulse}
      />
      <main>
        <ContactSheetSidebar
          folders={FOLDERS}
          activeFolderId={activeFolderId}
          onSelectFolder={handleSelectFolder}
        />
        <div className="stage">
          <CoverSection onCopyEmail={copyText} copied={copied} />
          <FolderDeck
            activeFolderId={activeFolderId}
            onSelectFolder={handleSelectFolder}
            onOpenProject={setSelectedProjectIndex}
            onNotifyPending={showToast}
          />
        </div>
      </main>
      <MobileFolderBar
        folders={FOLDERS}
        activeFolderId={activeFolderId}
        isOpen={mobileMenuOpen}
        onToggle={handleToggleMobileMenu}
        onSelectFolder={handleSelectFolder}
      />
      {selectedProjectIndex !== null && (
        <ProjectSpreadModal
          projectIndex={selectedProjectIndex}
          onClose={handleCloseModal}
        />
      )}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
