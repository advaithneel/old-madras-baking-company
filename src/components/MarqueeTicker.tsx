import { MARQUEE_ITEMS } from '../data/bakeryData';

export function MarqueeTicker() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Signature bakes ticker"
      className="bg-[#1F3A2E] text-[#F3EAD8] border-y border-[#B8893B]/60 py-3.5 overflow-hidden marquee-wrapper"
    >
      {/* Animated marquee for motion-safe viewports */}
      <div className="motion-safe:block motion-reduce:hidden">
        <div className="animate-marquee flex items-center gap-8">
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-serif text-base sm:text-lg tracking-wide whitespace-nowrap text-[#F3EAD8]">
                {item}
              </span>
              <span className="text-[#D9AE62] text-sm" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reduced-motion accessible static wrap */}
      <div className="hidden motion-reduce:flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5">
        {MARQUEE_ITEMS.map((item) => (
          <span key={item} className="font-serif text-sm tracking-wide text-[#F3EAD8]">
            {item} <span className="text-[#D9AE62] ml-2" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
