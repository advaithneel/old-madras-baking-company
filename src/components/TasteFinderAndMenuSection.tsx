import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MENU_ITEMS,
  PAIRING_RECOMMENDATIONS,
  type MenuCategory,
} from '../data/bakeryData';
import { HeritagePhotoFrame, OrnamentalDivider } from './HeritagePrimitives';

const CATEGORIES: MenuCategory[] = ['Breads', 'Pastries', 'Cakes', 'Coffee'];

type TimeChoice = 'morning' | 'afternoon' | 'evening';
type CravingChoice = 'sweet' | 'savory';

interface TasteFinderAndMenuSectionProps {
  activeCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
}

export function TasteFinderAndMenuSection({
  activeCategory,
  onSelectCategory,
}: TasteFinderAndMenuSectionProps) {
  const prefersReduced = useReducedMotion();
  const [timeChoice, setTimeChoice] = useState<TimeChoice>('morning');
  const [cravingChoice, setCravingChoice] = useState<CravingChoice>('sweet');

  const pairingKey = `${timeChoice}-${cravingChoice}`;
  const recommendation =
    PAIRING_RECOMMENDATIONS.find((p) => p.key === pairingKey) || PAIRING_RECOMMENDATIONS[0];

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="py-24 sm:py-32 bg-[#F3EAD8] text-[#2B1E16] border-b border-[#B8893B]/35"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Part A: Delta Quiz-inspired Counter Pairing Finder */}
        <div className="mb-20 sm:mb-24">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#6B1E1E] font-semibold">
              Counter Pairing Finder · Personalized Selection
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1E16] [text-wrap:balance]">
              What is <em className="italic font-normal text-[#6B1E1E]">your</em> bakehouse pairing?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C493C]">
              Choose your hour and craving below for a tailored Chennai counter bake and brew pairing.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#FAF5E8] border border-[#B8893B]/45 p-5 sm:p-8">
            {/* Controls Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8A611E] font-semibold mb-3">
                    01. Hour of Visit
                  </p>
                  <div className="grid grid-cols-3 gap-2" role="group" aria-label="Hour of visit">
                    {(
                      [
                        { id: 'morning', label: 'Morning' },
                        { id: 'afternoon', label: 'Afternoon' },
                        { id: 'evening', label: 'Evening' },
                      ] as const
                    ).map((opt) => {
                      const active = timeChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTimeChoice(opt.id)}
                          aria-pressed={active}
                          className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#1F3A2E] text-[#F3EAD8] border-[#1F3A2E]'
                              : 'bg-[#F3EAD8] text-[#2B1E16] border-[#B8893B]/45 hover:border-[#6B1E1E]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8A611E] font-semibold mb-3">
                    02. Counter Craving
                  </p>
                  <div className="grid grid-cols-2 gap-2" role="group" aria-label="Counter craving">
                    {(
                      [
                        { id: 'sweet', label: 'Sweet & Flaky' },
                        { id: 'savory', label: 'Savory & Hearth' },
                      ] as const
                    ).map((opt) => {
                      const active = cravingChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCravingChoice(opt.id)}
                          aria-pressed={active}
                          className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#6B1E1E] text-[#F3EAD8] border-[#6B1E1E]'
                              : 'bg-[#F3EAD8] text-[#2B1E16] border-[#B8893B]/45 hover:border-[#6B1E1E]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#B8893B]/25 flex items-center justify-between text-xs text-[#5C493C]">
                <span>Preservative-free daily batch</span>
                <span className="tabular-nums font-medium text-[#2B1E16]">~₹300 for two</span>
              </div>
            </div>

            {/* Recommendation Output */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={recommendation.key}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch bg-[#F3EAD8] border border-[#B8893B]/50 p-4 sm:p-5 h-full"
                >
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#EAE0CA]">
                    <HeritagePhotoFrame
                      src={recommendation.image}
                      alt={recommendation.imageAlt || recommendation.bakeName}
                      itemTitle={recommendation.bakeName}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover"
                    />
                  </div>

                  <div className="sm:col-span-7 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B1E1E] font-semibold">
                        Recommended Pairing
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#2B1E16]">
                        {recommendation.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5C493C] leading-relaxed">
                        {recommendation.rationale}
                      </p>

                      <dl className="mt-4 divide-y divide-[#B8893B]/25 text-sm">
                        <div className="py-2 flex items-baseline justify-between gap-3">
                          <dt className="font-medium text-[#2B1E16]">{recommendation.bakeName}</dt>
                          <dd className="font-serif font-bold text-[#2B1E16] tabular-nums">
                            {recommendation.bakePrice}
                          </dd>
                        </div>
                        <div className="py-2 flex items-baseline justify-between gap-3">
                          <dt className="font-medium text-[#2B1E16]">{recommendation.drinkName}</dt>
                          <dd className="font-serif font-bold text-[#2B1E16] tabular-nums">
                            {recommendation.drinkPrice}
                          </dd>
                        </div>
                        <div className="py-2 flex items-baseline justify-between gap-3">
                          <dt className="text-xs uppercase tracking-[0.14em] text-[#8A611E] font-semibold">
                            Combined Counter Total
                          </dt>
                          <dd className="font-serif text-lg font-bold text-[#6B1E1E] tabular-nums">
                            {recommendation.totalPrice}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(recommendation.bakeCategory)}
                        className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F3A2E] border-b border-[#1F3A2E]/60 hover:text-[#6B1E1E] hover:border-[#6B1E1E] pb-0.5 transition-colors"
                      >
                        View {recommendation.bakeCategory} in Daily Ledger →
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Part B: Tabbed Daily Bakehouse Ledger */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#6B1E1E] font-semibold">
              Daily Counter Ledger · All Natural
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B1E16] [text-wrap:balance]">
              The Daily Bakehouse Menu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C493C]">
              Baked fresh without preservatives in small morning and afternoon batches. Walk in or
              order online—around ₹300 for two.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Bakery menu categories"
            className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] border transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1E1E] ${
                    isActive
                      ? 'bg-[#1F3A2E] text-[#F3EAD8] border-[#1F3A2E]'
                      : 'bg-[#FAF5E8] text-[#2B1E16] border-[#B8893B]/50 hover:border-[#6B1E1E] hover:text-[#6B1E1E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 vintage-double-border bg-[#FAF5E8] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#B8893B]/45">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#2B1E16]">{activeCategory}</h3>
                <p className="text-xs text-[#5C493C] mt-0.5">
                  {filteredItems.length} selections · Prepared daily in Chennai
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A611E]">
                In-Store &amp; Delivery Tariff
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[#B8893B]/25"
              >
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                  >
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#2B1E16]">
                          {item.name}
                        </h4>
                        {item.highlight && (
                          <span className="text-xs text-[#6B1E1E] font-medium">
                            · {item.highlight}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[#5C493C] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="font-serif text-lg font-bold text-[#2B1E16] tabular-nums">
                        {item.price}
                      </span>
                      {item.priceVerified && (
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#8A611E]">
                          Counter Card Rate
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            <OrnamentalDivider className="mt-6 mb-4" />
            <p className="text-center text-xs text-[#5C493C]">
              Counter card prices marked directly from our glass display; other tariff figures are
              indicative seasonal guides (approx. ₹300 for two).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
