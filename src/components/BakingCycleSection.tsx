import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BAKING_CYCLE_STAGES } from '../data/bakeryData';
import { HeritagePhotoFrame, OrnamentalDivider } from './HeritagePrimitives';

export function BakingCycleSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(BAKING_CYCLE_STAGES[0].id);
  const activeStage =
    BAKING_CYCLE_STAGES.find((stage) => stage.id === activeId) || BAKING_CYCLE_STAGES[0];

  return (
    <section
      id="cycle"
      className="py-24 sm:py-32 bg-[#221611] text-[#F3EAD8] border-b border-[#B8893B]/35 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Headline inspired by Delta's "The journey of coffee" */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.24em] text-[#D9AE62] font-semibold">
            Daily Bakehouse Craft · Zero Shortcuts
          </p>
          <h2 className="mt-3 font-serif font-bold text-[#F3EAD8] leading-[1.03] text-[clamp(2.25rem,4.4vw,4rem)] [text-wrap:balance]">
            <em className="italic font-normal text-[#D9AE62]">The</em> journey{' '}
            <em className="italic font-normal text-[#D9AE62]">of</em> the bake
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E8DCC4]/85 max-w-xl mx-auto">
            Bread begins with wild fermentation, finds its flake in pure butter lamination, deepens
            in deck ovens, and meets its match in brass-filtered Madras coffee.
          </p>
        </div>

        {/* 4-Stage Interactive Cycle Selector (Ferment · Laminate · Bake · Brew) */}
        <div
          role="tablist"
          aria-label="Four stages of the OMBC bake cycle"
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto"
        >
          {BAKING_CYCLE_STAGES.map((stage) => {
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(stage.id)}
                className={`px-5 py-3.5 text-left border transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#F3EAD8] text-[#2B1E16] border-[#F3EAD8]'
                    : 'bg-[#2B1E16] text-[#F3EAD8] border-[#B8893B]/35 hover:border-[#D9AE62]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-xs uppercase tracking-[0.18em] tabular-nums ${
                      isActive ? 'text-[#6B1E1E] font-semibold' : 'text-[#D9AE62]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-[#5C493C]' : 'text-[#C4AEA4]'
                    }`}
                  >
                    {stage.metricValue}
                  </span>
                </div>
                <span className="mt-1 block font-serif text-xl font-bold">{stage.title}</span>
              </button>
            );
          })}
        </div>

        <OrnamentalDivider tone="dark" className="my-10 max-w-4xl mx-auto" />

        {/* Stage Detail Split */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#2B1E16] border border-[#B8893B]/40 p-5 sm:p-8 lg:p-10"
          >
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#D9AE62]">
                  Stage {activeStage.step} · {activeStage.subtitle}
                </p>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#F3EAD8]">
                  {activeStage.title}
                </h3>
                <p className="mt-4 text-base text-[#E8DCC4]/90 leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#B8893B]/25 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C4AEA4]">
                    {activeStage.metricLabel}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-[#D9AE62] tabular-nums">
                    {activeStage.metricValue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C4AEA4]">
                    {activeStage.secondMetricLabel}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-[#F3EAD8] tabular-nums">
                    {activeStage.secondMetricValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="vintage-double-border-roast p-2 bg-[#1A100C] h-full">
                <div className="aspect-[16/10] lg:h-full overflow-hidden">
                  <HeritagePhotoFrame
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    itemTitle={activeStage.title}
                    imgClassName="w-full h-full object-cover"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
