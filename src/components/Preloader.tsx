import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReduced ? 120 : 1550;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, delay);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="ombc-preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#221611] text-[#F3EAD8] px-6"
          aria-label="Loading Old Madras Baking Company"
        >
          <div className="paper-grain-overlay fixed inset-0 z-0" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
            {/* Inspired by Delta's central crest reveal: dual-arch OMBC emblem */}
            <motion.svg
              width="84"
              height="84"
              viewBox="0 0 84 84"
              fill="none"
              className="mb-6"
              aria-hidden="true"
            >
              <motion.circle
                cx="42"
                cy="42"
                r="38"
                stroke="#B8893B"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0.35 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
              <motion.circle
                cx="42"
                cy="42"
                r="31"
                stroke="#D9AE62"
                strokeWidth="0.9"
                strokeDasharray="2 3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              />
              <motion.path
                d="M24 49C24 37 32 28 42 28C52 28 60 37 60 49H24Z"
                stroke="#F3EAD8"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.2, duration: 0.65, ease: 'easeInOut' }}
              />
              <motion.path
                d="M31 40L34 35M42 38V32M53 40L50 35"
                stroke="#D9AE62"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.35 }}
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9AE62] font-medium mb-2.5">
                Est. Madras · Zero Preservatives
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#F3EAD8]">
                Old Madras <span className="italic font-normal text-[#E8DCC4]">Baking</span> Co.
              </h1>
              <p className="mt-3 text-xs tracking-[0.22em] uppercase text-[#C4AEA4]">
                Chennai · Baked Fresh Every Day
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-9 text-xs tracking-[0.18em] uppercase text-[#D9AE62] hover:text-[#F3EAD8] underline underline-offset-4 transition-colors"
            >
              Enter Bakehouse
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
