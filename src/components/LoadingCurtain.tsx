import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function LoadingCurtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !prefersReduced;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 780);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080A] pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#C8A45D]"
            >
              <path
                d="M32 8L54 20.5V43.5L32 56L10 43.5V20.5L32 8Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M38 24C34.8 21.5 29.2 22 26 25.5C22.8 29 22.8 35 26 38.5C29.2 42 34.8 42.5 38 40"
                stroke="#F0D797"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-xs tracking-[0.34em] uppercase text-[#E5C983]">
              Chaudhary Detailing Center
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
