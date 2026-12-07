import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MENU_ITEMS, SIGNATURE_BAKES, type MenuCategory } from '../data/bakeryData';
import { HeritagePhotoFrame, HeritageSeal, OrnamentalDivider } from './HeritagePrimitives';

interface CultureAndCoffeeSectionProps {
  onJumpToCategory: (category: MenuCategory) => void;
}

export function CultureAndCoffeeSection({ onJumpToCategory }: CultureAndCoffeeSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(SIGNATURE_BAKES[0].id);
  const coffeeDrinks = MENU_ITEMS.filter((item) => item.category === 'Coffee');

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const mapToMenuCategory = (cat: string): MenuCategory => {
    if (cat.toLowerCase().includes('bread') || cat.toLowerCase().includes('tea-time')) return 'Breads';
    if (cat.toLowerCase().includes('cake') || cat.toLowerCase().includes('patisserie')) return 'Cakes';
    return 'Pastries';
  };

  return (
    <section
      id="culture"
      className="py-24 sm:py-32 bg-[#FAF5E8] text-[#2B1E16] border-b border-[#B8893B]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Inspired by Delta's "Culture of Coffee" Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs uppercase tracking-[0.22em] text-[#6B1E1E] font-semibold">
              Bakehouse Culture · Morning &amp; Afternoon Counter
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1E16] leading-[1.06] [text-wrap:balance]">
              The Culture of Hearth <em className="italic font-normal text-[#6B1E1E]">&amp;</em> Filter Coffee
            </h2>
            <p className="mt-5 text-[#5C493C] leading-relaxed text-base">
              Two daily rituals anchor every Old Madras Baking Company counter: hand-shaped
              preservative-free loaves and pastries straight from deck ovens, and brass-dripped
              Madras filter coffee frothed high to order.
            </p>

            <OrnamentalDivider className="my-7" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8A611E]">
                  Browse Counter Plates
                </p>
                <p className="mt-1 text-sm text-[#5C493C]">
                  Click any signature bake to jump straight to its daily menu ledger.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollTrack('left')}
                  aria-label="Scroll signature bakes left"
                  className="w-10 h-10 flex items-center justify-center border border-[#B8893B]/60 bg-[#F3EAD8] text-[#2B1E16] hover:bg-[#1F3A2E] hover:text-[#F3EAD8] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('right')}
                  aria-label="Scroll signature bakes right"
                  className="w-10 h-10 flex items-center justify-center border border-[#B8893B]/60 bg-[#F3EAD8] text-[#2B1E16] hover:bg-[#1F3A2E] hover:text-[#F3EAD8] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Signature Counter Cards + Brass Filter Coffee House Bar */}
          <div className="lg:col-span-7 space-y-10">
            {/* Horizontal-Scroll Signature Counter Strip */}
            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
              tabIndex={0}
              aria-label="Signature counter bakes"
            >
              {SIGNATURE_BAKES.map((bake, idx) => {
                const isSelected = activeId === bake.id;
                return (
                  <motion.article
                    key={bake.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                    onClick={() => {
                      setActiveId(bake.id);
                      onJumpToCategory(mapToMenuCategory(bake.category));
                    }}
                    data-cursor-label="View"
                    className={`group snap-start shrink-0 w-[280px] sm:w-[310px] bg-[#F3EAD8] border transition-colors duration-200 cursor-pointer flex flex-col ${
                      isSelected ? 'border-[#6B1E1E]' : 'border-[#B8893B]/45 hover:border-[#6B1E1E]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE0CA]">
                      <HeritagePhotoFrame
                        src={bake.image}
                        alt={bake.imageAlt || bake.name}
                        placeholderLabel={bake.placeholderNote}
                        itemTitle={bake.name}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#8A611E]">
                          <span>{bake.category}</span>
                          <span className="tabular-nums font-semibold text-[#6B1E1E]">
                            {bake.price}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-lg font-bold text-[#2B1E16] group-hover:text-[#6B1E1E] transition-colors">
                          {bake.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#5C493C] leading-relaxed">
                          {bake.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#B8893B]/25 flex items-center justify-between text-xs">
                        <span className="text-[#5C493C]">{bake.bakeNote}</span>
                        <span className="font-semibold uppercase tracking-[0.12em] text-[#1F3A2E] group-hover:text-[#6B1E1E]">
                          In Menu →
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Deep Bottle Green Brass Filter Coffee Bar Showcase */}
            <div
              id="coffee"
              className="vintage-double-border-dark bg-[#1F3A2E] text-[#F3EAD8] p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                <div className="sm:col-span-5 flex flex-col items-center">
                  <div className="relative w-48 h-56 flex items-center justify-center">
                    <svg
                      viewBox="0 0 240 280"
                      className="w-full h-full"
                      role="img"
                      aria-label="Illustration of steaming hot Madras Filter Coffee in a traditional brass davara and tumbler"
                    >
                      <g fill="none" stroke="#F3EAD8" strokeLinecap="round">
                        <path
                          d="M95 112 C88 94, 104 78, 94 56 C86 40, 100 28, 95 16"
                          strokeWidth="2.2"
                          strokeOpacity="0.55"
                          className="animate-steam-1"
                        />
                        <path
                          d="M122 108 C114 88, 132 70, 120 48 C112 34, 126 22, 121 10"
                          strokeWidth="2.6"
                          strokeOpacity="0.65"
                          className="animate-steam-2"
                        />
                        <path
                          d="M148 114 C142 96, 156 80, 147 60 C140 44, 152 32, 146 20"
                          strokeWidth="2"
                          strokeOpacity="0.5"
                          className="animate-steam-3"
                        />
                      </g>
                      <circle
                        cx="120"
                        cy="176"
                        r="86"
                        fill="none"
                        stroke="#B8893B"
                        strokeWidth="0.9"
                        strokeDasharray="3 4"
                        opacity="0.65"
                      />
                      <ellipse cx="120" cy="134" rx="44" ry="10" fill="#B8893B" opacity="0.28" />
                      <ellipse
                        cx="120"
                        cy="134"
                        rx="44"
                        ry="10"
                        fill="none"
                        stroke="#D9AE62"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M76 134 L86 206 C88 214, 152 214, 154 206 L164 134"
                        fill="#2B1E16"
                        fillOpacity="0.4"
                        stroke="#D9AE62"
                        strokeWidth="2"
                      />
                      <path
                        d="M71 134 C71 130, 169 130, 169 134"
                        fill="none"
                        stroke="#D9AE62"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M54 196 C56 232, 184 232, 186 196"
                        fill="#B8893B"
                        fillOpacity="0.16"
                        stroke="#D9AE62"
                        strokeWidth="2"
                      />
                      <ellipse
                        cx="120"
                        cy="196"
                        rx="66"
                        ry="11"
                        fill="none"
                        stroke="#D9AE62"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M94 224 L88 234 L152 234 L146 224"
                        fill="none"
                        stroke="#D9AE62"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="hidden sm:block absolute -bottom-2 -right-2 w-20 h-20">
                      <HeritageSeal tone="dark" className="w-full h-full" />
                    </div>
                  </div>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#D9AE62] text-center">
                    Brass Filter · Chicory Decoction
                  </p>
                </div>

                <div className="sm:col-span-7">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#D9AE62] font-semibold">
                    House Coffee Bar
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#F3EAD8]">
                    Madras Filter Coffee &amp; Pours
                  </h3>

                  <div className="mt-5 divide-y divide-[#B8893B]/25">
                    {coffeeDrinks.map((drink) => (
                      <div key={drink.id} className="py-3 flex items-baseline justify-between gap-4">
                        <div>
                          <p className="font-serif text-base font-semibold text-[#F3EAD8]">
                            {drink.name}
                          </p>
                          <p className="text-xs text-[#E8DCC4]/75 mt-0.5">{drink.description}</p>
                        </div>
                        <span className="font-serif text-base font-bold text-[#D9AE62] tabular-nums shrink-0">
                          {drink.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
