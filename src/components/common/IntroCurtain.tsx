import { useEffect } from "react";
import { motion } from "motion/react";

interface IntroCurtainProps {
    markSrc: string;
    markAlt: string;
    title?: string;
    onComplete: () => void;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const INTRO_DURATION_MS = 2250;

export function IntroCurtain({
    markSrc,
    markAlt,
    title = "Portfolio Farrel Abda Aghazka",
    onComplete,
}: IntroCurtainProps) {
    useEffect(() => {
        const timer = window.setTimeout(onComplete, INTRO_DURATION_MS);
        return () => {
            window.clearTimeout(timer);
        };
    }, [onComplete]);

    return (
        <motion.div
            className="intro-curtain"
            role="dialog"
            aria-label="Opening dossier introduction"
            initial={{ y: "0%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
        >
            <div className="intro-stage">
                <motion.div
                    className="intro-mark-lock"
                    layoutId="editorial-brand-mark"
                    transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                >
                    <motion.span
                        className="intro-half-clip left"
                        initial={{ x: "-32vw", rotate: -14, opacity: 0 }}
                        animate={{ x: 0, rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                    >
                        <img src={markSrc} alt={markAlt} />
                    </motion.span>

                    <motion.span
                        className="intro-half-clip right"
                        initial={{ x: "32vw", rotate: 14, opacity: 0 }}
                        animate={{ x: 0, rotate: 0, opacity: 1 }}
                        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                    >
                        <img src={markSrc} alt="" aria-hidden="true" />
                    </motion.span>
                </motion.div>

                <div className="intro-title-mask">
                    <motion.p
                        className="intro-title"
                        initial={{ y: "105%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{ duration: 0.65, delay: 0.68, ease: EASE_EDITORIAL }}
                    >
                        {title}
                    </motion.p>
                </div>
            </div>
        </motion.div>
    );
}