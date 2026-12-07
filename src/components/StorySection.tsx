import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BAKERY_PHOTOS, STORY_CHAPTERS } from '../data/bakeryData';
import { HeritagePhotoFrame, OrnamentalDivider } from './HeritagePrimitives';

export function StorySection() {
  const prefersReduced = useReducedMotion();
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const activeChapter = STORY_CHAPTERS[activeChapterIdx];

  return (
    <section id="story" className="py-24 sm:py-32 bg-[#2B1E16] text-[#F3EAD8] border-b border-[#B8893B]/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Delta History-inspired Centered Monumental Headline */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#D9AE62] font-semibold">
            Madras Heritage · Corner Bakehouse Revival
          </p>
          <h2 className="mt-4 font-serif font-bold text-[#F3EAD8] leading-[1.03] tracking-tight text-[clamp(2.25rem,4.4vw,4rem)] [text-wrap:balance]">
            Baked fresh, bread <em className="italic font-normal text-[#D9AE62]">that</em> remembers Madras
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#E8DCC4]/85 leading-relaxed">
            Old Madras Baking Company was born out of affection for the unhurried European and
            British bakehouses that once scented Georgetown, Mount Road, and Mylapore—before loaves
            came wrapped in plastic with weeks of preservatives.
          </p>
        </div>

        <OrnamentalDivider tone="dark" className="max-w-md mx-auto my-12" />

        {/* Two-Column Interactive Story Stage + Real Storefront Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Interactive Chapter Index & Editorial Reading Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#221611] border border-[#B8893B]/35 p-6 sm:p-9">
            <div>
              {/* Chapter Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Old Madras heritage chapters"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-6 border-b border-[#B8893B]/25"
              >
                {STORY_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeChapterIdx;
                  return (
                    <button
                      key={chapter.roman}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`px-3 py-2.5 text-left border transition-colors ${
                        isActive
                          ? 'bg-[#F3EAD8] text-[#2B1E16] border-[#F3EAD8]'
                          : 'bg-[#2B1E16] text-[#E8DCC4] border-[#B8893B]/30 hover:border-[#D9AE62]'
                      }`}
                    >
                      <span
                        className={`block text-[10px] uppercase tracking-[0.18em] tabular-nums ${
                          isActive ? 'text-[#6B1E1E] font-semibold' : 'text-[#D9AE62]'
                        }`}
                      >
                        Chapter {chapter.roman}
                      </span>
                      <span className="mt-0.5 block font-serif text-sm font-semibold truncate">
                        {chapter.era}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Chapter Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.roman}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-7"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#D9AE62]">
                      Chapter {activeChapter.roman} · {activeChapter.era}
                    </span>
                    <span className="font-serif italic text-xs text-[#C4AEA4] tabular-nums">
                      0{activeChapterIdx + 1} / 0{STORY_CHAPTERS.length}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#F3EAD8] [text-wrap:balance]">
                    {activeChapter.title}
                  </h3>

                  <p className="mt-4 text-[#E8DCC4]/90 leading-relaxed text-base">
                    {activeChapter.summary}
                  </p>

                  <p className="mt-4 pt-4 border-t border-[#B8893B]/20 text-sm text-[#D9AE62] italic font-serif leading-relaxed">
                    {activeChapter.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quiet Promises Bar */}
            <div className="mt-8 pt-6 border-t border-[#B8893B]/25 grid grid-cols-3 gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4AEA4]">Preservatives</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#F3EAD8] tabular-nums">
                  0% · Natural
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4AEA4]">Daily Hours</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#F3EAD8] tabular-nums">
                  8 AM – 9 PM
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4AEA4]">Typical Spend</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#F3EAD8] tabular-nums">
                  ~₹300 / two
                </p>
              </div>
            </div>
          </div>

          {/* Right: Dual Real Photo Plates (Tamil & English Fascia + Communal Dining Hall) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <figure className="vintage-double-border-roast bg-[#221611] p-2.5">
              <div className="aspect-[16/9] overflow-hidden">
                <HeritagePhotoFrame
                  src={BAKERY_PHOTOS.exteriorTamilSign}
                  alt="The Old Madras Baking Company exterior with wooden English and Tamil vertical signage"
                  imgClassName="w-full h-full object-cover"
                  className="w-full h-full"
                />
              </div>
              <figcaption className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C4AEA4]">
                <span className="font-medium text-[#F3EAD8]">
                  தி ஓல்டு மெட்ராஸ் பேக்கிங் கம்பெனி · Tamil &amp; English Fascia
                </span>
                <span>Traditional Timber Signage</span>
              </figcaption>
            </figure>

            <figure className="vintage-double-border-roast bg-[#221611] p-2.5">
              <div className="aspect-[16/9] overflow-hidden">
                <HeritagePhotoFrame
                  src={BAKERY_PHOTOS.interiorTable}
                  alt="Warm Edison bulbs above the communal timber table and chalkboards inside OMBC"
                  imgClassName="w-full h-full object-cover"
                  className="w-full h-full"
                />
              </div>
              <figcaption className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C4AEA4]">
                <span className="font-medium text-[#F3EAD8]">Inside the Bakehouse</span>
                <span>Warm Yellow Bulbs &amp; Dark Wood</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
