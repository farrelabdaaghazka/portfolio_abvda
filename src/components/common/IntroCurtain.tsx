import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface IntroCurtainProps {
    markSrc: string;
    markAlt: string;
    title?: string;
    onComplete: () => void;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const INTRO_DURATION_MS = 2100;

export function IntroCurtain({
    markSrc,
    markAlt,
    title = "Portfolio Farrel Abda Aghazka",
    onComplete,
}: IntroCurtainProps) {
    const [imageReady, setImageReady] = useState(false);
    const completedRef = useRef(false);
    const onCompleteRef = useRef(onComplete);
    onCompleteRef.current = onComplete;

    const finishIntro = () => {
        if (completedRef.current) return;
        completedRef.current = true;
        onCompleteRef.current();
    };

    useEffect(() => {
        let cancelled = false;
        const img = new Image();
        img.onload = () => {
            if (!cancelled) setImageReady(true);
        };
        img.onerror = () => {
            if (!cancelled) setImageReady(true);
        };
        img.src = markSrc;

        // Fallback maksimal 350ms agar intro tidak pernah tertahan jaringan lambat
        const readyFallback = window.setTimeout(() => {
            if (!cancelled) setImageReady(true);
        }, 350);

        return () => {
            cancelled = true;
            window.clearTimeout(readyFallback);
        };
    }, [markSrc]);

    useEffect(() => {
        if (!imageReady) return;
        const timer = window.setTimeout(finishIntro, INTRO_DURATION_MS);
        return () => window.clearTimeout(timer);
    }, [imageReady]);

    return (
        <motion.div
            className="intro-curtain"
            role="dialog"
            aria-label="Opening dossier introduction"
            onClick={finishIntro}
            title="Click anywhere to skip"
            initial={{ y: "0%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
        >
            <div className="intro-stage">
                <div className="intro-mark-lock">
                    <motion.span
                        className="intro-half-clip left"
                        initial={{ x: -72, rotate: -10, opacity: 0 }}
                        animate={
                            imageReady
                                ? { x: 0, rotate: 0, opacity: 1 }
                                : { x: -72, rotate: -10, opacity: 0 }
                        }
                        transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
                    >
                        <img src={markSrc} alt={markAlt} />
                    </motion.span>

                    <motion.span
                        className="intro-half-clip right"
                        initial={{ x: 72, rotate: 10, opacity: 0 }}
                        animate={
                            imageReady
                                ? { x: 0, rotate: 0, opacity: 1 }
                                : { x: 72, rotate: 10, opacity: 0 }
                        }
                        transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
                    >
                        <img src={markSrc} alt="" aria-hidden="true" />
                    </motion.span>
                </div>

                <div className="intro-title-mask">
                    <motion.p
                        className="intro-title"
                        initial={{ y: "105%", opacity: 0 }}
                        animate={
                            imageReady
                                ? { y: "0%", opacity: 1 }
                                : { y: "105%", opacity: 0 }
                        }
                        transition={{ duration: 0.6, delay: 0.52, ease: EASE_EDITORIAL }}
                    >
                        {title}
                    </motion.p>
                </div>
            </div>
        </motion.div>
    );
}