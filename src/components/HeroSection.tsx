import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HERO_STORIES, SIGNATURE_BAKES, type MenuCategory } from '../data/bakeryData';
import { HeritagePhotoFrame, HeritageSeal, MagneticButton } from './HeritagePrimitives';

interface HeroSectionProps {
  onJumpToCategory: (category: MenuCategory) => void;
}

export function HeroSection({ onJumpToCategory }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const story = HERO_STORIES[activeIndex];

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_STORIES.length);
    }, 6800);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const mapToMenuCategory = (cat: string): MenuCategory => {
    if (cat.toLowerCase().includes('bread') || cat.toLowerCase().includes('tea-time')) return 'Breads';
    if (cat.toLowerCase().includes('cake') || cat.toLowerCase().includes('patisserie')) return 'Cakes';
    return 'Pastries';
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_STORIES.length) % HERO_STORIES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_STORIES.length);
  };

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#221611] text-[#F3EAD8] overflow-hidden pt-20"
    >
      {/* Full-bleed photographic canvas with measured contrast scrim */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={story.index}
            initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <HeritagePhotoFrame
              src={story.image}
              alt={story.imageAlt}
              itemTitle={story.caption}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured multi-stop editorial roast scrim for WCAG AA+ readability */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A100C] via-[#1A100C]/60 to-[#1A100C]/75"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A100C]/90 via-[#1A100C]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Top Heritage Dateline Strip inside Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D9AE62] pb-3 border-b border-[#F3EAD8]/20">
          <span>Est. Madras · Baked Fresh Daily</span>
          <span className="hidden sm:inline text-[#E8DCC4]" aria-hidden="true">
            Alwarpet · Adyar · Chetpet · Nungambakkam
          </span>
          <span className="tabular-nums text-[#F3EAD8]">8:00 AM – 9:00 PM</span>
        </div>
      </div>

      {/* Main Editorial Centerpiece + Story Selector */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 flex-1 flex flex-col justify-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Dominant Editorial Headline */}
          <div className="lg:col-span-8">
            {/* Delta-inspired 01 / 02 / 03 Story Switcher */}
            <div className="flex flex-wrap items-center gap-4 mb-6" role="tablist" aria-label="Featured bakehouse stories">
              {HERO_STORIES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] transition-colors pb-1.5 border-b whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#F3EAD8] border-[#D9AE62] font-semibold'
                        : 'text-[#C4AEA4] border-transparent hover:text-[#F3EAD8]'
                    }`}
                  >
                    <span className="tabular-nums text-[#D9AE62]">{item.index}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={story.index}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-serif font-bold text-[#F3EAD8] tracking-tight leading-[1.02] text-[clamp(2.65rem,5.4vw,5.1rem)] [text-wrap:balance] max-w-4xl">
                  {story.headlinePrefix}
                  <em className="italic font-normal text-[#D9AE62]">{story.headlineItalic}</em>
                  {story.headlineSuffix}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#E8DCC4] leading-relaxed max-w-2xl">
                  {story.subline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <MagneticButton
                    type="button"
                    onClick={() => scrollToSection(story.targetId)}
                    data-cursor-label="Explore"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#F3EAD8] text-[#2B1E16] border border-[#D9AE62] hover:bg-[#D9AE62] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AE62]"
                  >
                    <span>{story.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => scrollToSection('menu')}
                    className="py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3EAD8] border-b border-[#D9AE62]/60 hover:text-[#D9AE62] hover:border-[#D9AE62] transition-colors whitespace-nowrap shrink-0"
                  >
                    Daily Counter Ledger
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Rotating Seal & Slide Controls */}
          <div className="lg:col-span-4 flex lg:flex-col items-center lg:items-end justify-between gap-6">
            <div className="hidden sm:block w-28 h-28 lg:w-32 lg:h-32">
              <HeritageSeal tone="dark" className="w-full h-full" />
            </div>

            <div className="flex flex-col sm:items-end gap-3">
              <p className="text-xs text-[#E8DCC4]/90 text-left sm:text-right max-w-xs">
                {story.caption}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous hero story"
                  className="w-10 h-10 flex items-center justify-center border border-[#F3EAD8]/30 bg-[#1A100C]/60 text-[#F3EAD8] hover:border-[#D9AE62] hover:text-[#D9AE62] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero story"
                  className="w-10 h-10 flex items-center justify-center border border-[#F3EAD8]/30 bg-[#1A100C]/60 text-[#F3EAD8] hover:border-[#D9AE62] hover:text-[#D9AE62] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Signature Strip (inspired by Delta's bottom origin/blend ticker) */}
      <div className="relative z-10 border-t border-[#F3EAD8]/15 bg-[#1A100C]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-1">
            {SIGNATURE_BAKES.map((bake) => (
              <button
                key={bake.id}
                type="button"
                onClick={() => onJumpToCategory(mapToMenuCategory(bake.category))}
                className="group flex items-baseline gap-2.5 shrink-0 text-left hover:text-[#D9AE62] transition-colors whitespace-nowrap"
              >
                <span className="font-serif text-sm sm:text-base font-semibold text-[#F3EAD8] group-hover:text-[#D9AE62] transition-colors">
                  {bake.name}
                </span>
                <span className="text-xs text-[#D9AE62] tabular-nums">{bake.price}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('story')}
            aria-label="Scroll to heritage story"
            className="hidden md:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#D9AE62] hover:text-[#F3EAD8] shrink-0 transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
