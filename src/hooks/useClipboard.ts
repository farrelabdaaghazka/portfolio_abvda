import { useCallback, useEffect, useRef, useState } from "react";

const TOAST_DURATION_MS = 2200;

export function useClipboard(textToCopy: string) {
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, markCopied = false) => {
    setToast(message);
    setCopied(markCopied);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToast("");
      setCopied(false);
      timerRef.current = null;
    }, TOAST_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch {
      const field = document.createElement("textarea");
      field.value = textToCopy;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    showToast("EMAIL COPIED TO CLIPBOARD", true);
  }, [showToast, textToCopy]);

  return {
    copied,
    toast,
    showToast,
    copyText,
  };
}
