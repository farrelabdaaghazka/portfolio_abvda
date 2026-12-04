import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { IntroCurtain } from "./components/common/IntroCurtain";
import { CoverSection } from "./components/cover/CoverSection";
import { FolderDeck } from "./components/folders/FolderDeck";
import { ContactSheetSidebar } from "./components/layout/ContactSheetSidebar";
import { Masthead } from "./components/layout/Masthead";
import { MobileFolderBar } from "./components/layout/MobileFolderBar";
import { ProjectSpreadModal } from "./components/modals/ProjectSpreadModal";
import {
  FOLDERS,
  PROFILE,
  VIEW_PRESETS,
  getCuratedSpreadRecords,
  getOrderedLabItems,
  getOrderedProjects,
} from "./data/portfolioData";
import { useClipboard } from "./hooks/useClipboard";
import { useKeyboardNav } from "./hooks/useKeyboardNav";
import { usePortfolioUrlSync } from "./hooks/usePortfolioUrlSync";
import type { FolderId } from "./types/portfolio";

export default function App() {
  const {
    activeView,
    selectedProjectSlug,
    setSelectedProjectSlug,
  } = usePortfolioUrlSync();

  const activePreset = VIEW_PRESETS[activeView];
  const orderedProjects = useMemo(
    () => getOrderedProjects(activeView),
    [activeView],
  );
  const orderedLabItems = useMemo(
    () => getOrderedLabItems(activeView),
    [activeView],
  );
  const spreadRecords = useMemo(
    () => getCuratedSpreadRecords(activeView),
    [activeView],
  );

  const [activeFolderId, setActiveFolderId] = useState<FolderId>("works");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [logoPulsing, setLogoPulsing] = useState(false);

  const { copied, toast, copyText } = useClipboard(PROFILE.email);

  useEffect(() => {
    if (!selectedProjectSlug) return;
    const matched = spreadRecords.find((r) => r.slug === selectedProjectSlug);
    if (matched) {
      setActiveFolderId(matched.sourceFolder);
    }
  }, [selectedProjectSlug, spreadRecords]);

  const activeSpreadRecord = useMemo(() => {
    if (!selectedProjectSlug) return null;
    return (
      spreadRecords.find((item) => item.slug === selectedProjectSlug) ?? null
    );
  }, [selectedProjectSlug, spreadRecords]);

  const handleSelectFolder = useCallback(
    (id: FolderId) => {
      setActiveFolderId(id);
      setSelectedProjectSlug(null);
      setMobileMenuOpen(false);
    },
    [setSelectedProjectSlug],
  );

  const handleOpenSpread = useCallback(
    (slug: string) => {
      setSelectedProjectSlug(slug);
      setMobileMenuOpen(false);
    },
    [setSelectedProjectSlug],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProjectSlug(null);
  }, [setSelectedProjectSlug]);

  const handleEscape = useCallback(() => {
    setSelectedProjectSlug(null);
    setMobileMenuOpen(false);
  }, [setSelectedProjectSlug]);

  const handleReplayIntro = useCallback(() => {
    setLogoPulsing(true);
    setShowIntro(true);
    window.setTimeout(() => setLogoPulsing(false), 400);
  }, []);

  const handlePrevSpread = useCallback(() => {
    if (!activeSpreadRecord || spreadRecords.length === 0) return;
    const idx = spreadRecords.findIndex(
      (item) => item.slug === activeSpreadRecord.slug,
    );
    const prev =
      spreadRecords[(idx + spreadRecords.length - 1) % spreadRecords.length];
    if (prev) setSelectedProjectSlug(prev.slug);
  }, [activeSpreadRecord, setSelectedProjectSlug, spreadRecords]);

  const handleNextSpread = useCallback(() => {
    if (!activeSpreadRecord || spreadRecords.length === 0) return;
    const idx = spreadRecords.findIndex(
      (item) => item.slug === activeSpreadRecord.slug,
    );
    const next = spreadRecords[(idx + 1) % spreadRecords.length];
    if (next) setSelectedProjectSlug(next.slug);
  }, [activeSpreadRecord, setSelectedProjectSlug, spreadRecords]);

  const handleToggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((open) => !open);
  }, []);

  useKeyboardNav({
    folders: FOLDERS,
    isModalOpen: Boolean(activeSpreadRecord),
    onSelectFolder: handleSelectFolder,
    onEscape: handleEscape,
    onPrevSpread: handlePrevSpread,
    onNextSpread: handleNextSpread,
  });

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroCurtain
            key="intro-curtain"
            markSrc={PROFILE.markSrc}
            markAlt={PROFILE.markAlt}
            onComplete={() => setShowIntro(false)}
          />
        )}
      </AnimatePresence>

      <Masthead
        activePreset={activePreset}
        onCopyEmail={copyText}
        copied={copied}
        onReplayIntro={handleReplayIntro}
        logoPulsing={logoPulsing}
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
            activePreset={activePreset}
            projects={orderedProjects}
            labItems={orderedLabItems}
            onSelectFolder={handleSelectFolder}
            onOpenSpread={handleOpenSpread}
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
      {activeSpreadRecord && (
        <ProjectSpreadModal
          records={spreadRecords}
          activeSlug={activeSpreadRecord.slug}
          onSelectSlug={setSelectedProjectSlug}
          onClose={handleCloseModal}
        />
      )}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </MotionConfig>
  );
}