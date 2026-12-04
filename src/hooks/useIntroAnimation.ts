import { useCallback, useEffect, useRef, useState } from "react";

const INTRO_DURATION_MS = 2200;
const SNAP_RESET_MS = 220;

export function useIntroAnimation() {
  const [introVisible, setIntroVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [introPulse, setIntroPulse] = useState(false);
  const [dockedPulse, setDockedPulse] = useState(false);
  const snapTimerRef = useRef<number | null>(null);
  const dockedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!introVisible) return;
    const timer = window.setTimeout(() => {
      setIntroVisible(false);
    }, INTRO_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
      if (dockedTimerRef.current !== null) {
        window.clearTimeout(dockedTimerRef.current);
      }
    };
  }, []);

  const dismissIntro = useCallback(() => {
    setIntroVisible(false);
  }, []);

  const triggerSnap = useCallback(() => {
    setIntroPulse(true);
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
    }
    snapTimerRef.current = window.setTimeout(() => {
      setIntroPulse(false);
      snapTimerRef.current = null;
    }, SNAP_RESET_MS);
  }, []);

  const replayIntro = useCallback(() => {
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
    if (dockedTimerRef.current !== null) {
      window.clearTimeout(dockedTimerRef.current);
    }
    setDockedPulse(true);
    dockedTimerRef.current = window.setTimeout(() => {
      setDockedPulse(false);
      dockedTimerRef.current = null;
    }, SNAP_RESET_MS);
    setIntroPulse(false);
    setIntroVisible(true);
  }, []);

  return {
    introVisible,
    introPulse,
    dockedPulse,
    dismissIntro,
    replayIntro,
    triggerSnap,
  };
}
