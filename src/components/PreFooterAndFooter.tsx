import { BAKERY_PHOTOS, OUTLETS } from '../data/bakeryData';
import { HeritagePhotoFrame, HeritageSeal, OrnamentalDivider } from './HeritagePrimitives';

export function PreFooterAndFooter() {
  const lineOne = [
    'Baked the Old Madras Way',
    'Zero Preservatives',
    'Alwarpet · Adyar · Chetpet · Nungambakkam',
  ];
  const lineTwo = [
    'தி ஓல்டு மெட்ராஸ் பேக்கிங் கம்பெனி',
    'Fresh Every Morning at 8 AM',
    'Madras Filter Coffee & Hearth Loaves',
  ];

  const repeatedLineOne = [...lineOne, ...lineOne, ...lineOne];
  const repeatedLineTwo = [...lineTwo, ...lineTwo, ...lineTwo];

  return (
    <>
      {/* Delta-inspired Full-Bleed Kinetic Pre-Footer */}
      <section
        aria-label="Bakehouse closing statement"
        className="relative py-24 sm:py-32 bg-[#221611] text-[#F3EAD8] overflow-hidden marquee-wrapper"
      >
        <div className="absolute inset-0 z-0">
          <HeritagePhotoFrame
            src={BAKERY_PHOTOS.interiorTable}
            alt="Warm yellow Edison bulbs over wooden tables at Old Madras Baking Company"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#1F3A2E]/75 via-[#221611]/75 to-[#1A100C]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 space-y-6">
          <div className="motion-safe:block motion-reduce:hidden overflow-hidden">
            <div className="animate-marquee-slow flex items-center gap-12">
              {repeatedLineOne.map((text, idx) => (
                <div key={`pf1-${idx}`} className="flex items-center gap-12 shrink-0">
                  <span className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#F3EAD8] whitespace-nowrap">
                    {text}
                  </span>
                  <span className="text-[#D9AE62] text-2xl" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="motion-safe:block motion-reduce:hidden overflow-hidden">
            <div className="animate-marquee-reverse flex items-center gap-12">
              {repeatedLineTwo.map((text, idx) => (
                <div key={`pf2-${idx}`} className="flex items-center gap-12 shrink-0">
                  <span className="font-serif italic text-3xl sm:text-5xl text-[#D9AE62] whitespace-nowrap">
                    {text}
                  </span>
                  <span className="text-[#F3EAD8]/50 text-xl" aria-hidden="true">
                    ·
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Static Fallback for Reduced Motion */}
          <div className="hidden motion-reduce:block text-center px-5">
            <p className="font-serif text-3xl font-bold text-[#F3EAD8]">
              Baked the Old Madras Way · Chennai
            </p>
            <p className="mt-2 font-serif italic text-xl text-[#D9AE62]">
              தி ஓல்டு மெட்ராஸ் பேக்கிங் கம்பெனி
            </p>
          </div>
        </div>
      </section>

      {/* Deep Roast Espresso Bakehouse Ledger Footer */}
      <footer className="bg-[#1A100C] text-[#F3EAD8] pt-16 pb-12 border-t border-[#B8893B]/45">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-[#B8893B]/30">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D9AE62]">
                Bakehouse Ledger · Madras Division
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#F3EAD8]">
                Old Madras Baking Company
              </h2>
              <p className="mt-2 text-sm text-[#E8DCC4]/80 max-w-md">
                All natural, preservative-free European breads, laminated pastries, heritage cakes,
                and Madras filter coffee—baked fresh every day in Chennai.
              </p>
            </div>
            <div className="w-24 h-24 shrink-0">
              <HeritageSeal tone="dark" className="w-full h-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 border-b border-[#B8893B]/30">
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D9AE62] font-semibold">
                House Register
              </h3>
              <dl className="divide-y divide-[#B8893B]/20 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E8DCC4]/75">Daily Hours</dt>
                  <dd className="font-medium tabular-nums">8:00 AM – 9:00 PM</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E8DCC4]/75">Typical Spend</dt>
                  <dd className="font-medium tabular-nums">~₹300 for two</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E8DCC4]/75">Preservatives</dt>
                  <dd className="font-medium tabular-nums">0% · Baked Daily</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#E8DCC4]/75">Alwarpet Phone</dt>
                  <dd className="font-medium tabular-nums">
                    <a href="tel:+914442084422" className="hover:text-[#D9AE62] transition-colors">
                      +91 44 4208 4422
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-5 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D9AE62] font-semibold">
                Chennai Outlets
              </h3>
              <ul className="divide-y divide-[#B8893B]/20 text-sm">
                {OUTLETS.map((outlet) => (
                  <li key={outlet.id} className="py-2.5 flex items-baseline justify-between gap-4">
                    <span className="font-serif font-semibold text-[#F3EAD8]">
                      {outlet.neighbourhood}
                    </span>
                    <a
                      href={outlet.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#E8DCC4]/80 hover:text-[#D9AE62] text-right transition-colors"
                    >
                      {outlet.address}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#D9AE62] font-semibold">
                Ledger Index
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#top" className="text-[#E8DCC4]/85 hover:text-[#D9AE62] transition-colors">
                    Back to Top
                  </a>
                </li>
                <li>
                  <a
                    href="#story"
                    className="text-[#E8DCC4]/85 hover:text-[#D9AE62] transition-colors"
                  >
                    Our Story
                  </a>
                </li>
                <li>
                  <a
                    href="#cycle"
                    className="text-[#E8DCC4]/85 hover:text-[#D9AE62] transition-colors"
                  >
                    Journey of the Bake
                  </a>
                </li>
                <li>
                  <a
                    href="#culture"
                    className="text-[#E8DCC4]/85 hover:text-[#D9AE62] transition-colors"
                  >
                    Bakehouse Culture &amp; Coffee
                  </a>
                </li>
                <li>
                  <a
                    href="#menu"
                    className="text-[#E8DCC4]/85 hover:text-[#D9AE62] transition-colors"
                  >
                    Pairing Finder &amp; Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#outlets"
                    className="text-[#E8DCC4]/85 hover:text-[#D9AE62] transition-colors"
                  >
                    Chennai Outlets
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <OrnamentalDivider tone="dark" className="my-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E8DCC4]/70">
            <p>© {new Date().getFullYear()} Old Madras Baking Company · Chennai</p>
            <p>Baked Fresh Everyday · All Natural · No Preservatives</p>
          </div>
        </div>
      </footer>
    </>
  );
}
