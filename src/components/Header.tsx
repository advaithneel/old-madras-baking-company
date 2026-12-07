import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#cycle', label: 'Craft' },
  { href: '#culture', label: 'Culture' },
  { href: '#menu', label: 'Menu' },
  { href: '#outlets', label: 'Outlets' },
];

export function Header({ onOrderClick }: { onOrderClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F3EAD8]/95 text-[#2B1E16] backdrop-blur-md border-b border-[#B8893B]/35 shadow-sm'
          : 'bg-[#1A100C]/45 text-[#F3EAD8] backdrop-blur-md border-b border-[#F3EAD8]/12'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className={`font-serif text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled
              ? 'text-[#2B1E16] focus-visible:outline-[#6B1E1E]'
              : 'text-[#F3EAD8] focus-visible:outline-[#D9AE62]'
          }`}
        >
          Old Madras Baking Co.
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            scrolled ? 'text-[#2B1E16]/85' : 'text-[#F3EAD8]/90'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                scrolled
                  ? 'hover:text-[#6B1E1E] after:bg-[#6B1E1E] focus-visible:outline-[#6B1E1E]'
                  : 'hover:text-[#D9AE62] after:bg-[#D9AE62] focus-visible:outline-[#D9AE62]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOrderClick}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled
                ? 'bg-[#1F3A2E] text-[#F3EAD8] border border-[#B8893B]/50 hover:bg-[#6B1E1E] focus-visible:outline-[#6B1E1E]'
                : 'bg-[#F3EAD8] text-[#2B1E16] border border-[#D9AE62]/60 hover:bg-[#D9AE62] focus-visible:outline-[#D9AE62]'
            }`}
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors focus-visible:outline-2 ${
              scrolled
                ? 'text-[#2B1E16] border-[#B8893B]/45 bg-[#FAF5E8]/90 focus-visible:outline-[#6B1E1E]'
                : 'text-[#F3EAD8] border-[#F3EAD8]/30 bg-[#2B1E16]/70 focus-visible:outline-[#D9AE62]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#221611] text-[#F3EAD8] border-b border-[#B8893B]/45 px-5 py-5 shadow-xl"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="py-2 text-base font-serif font-semibold text-[#F3EAD8] border-b border-[#B8893B]/20 hover:text-[#D9AE62]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOrderClick();
                }}
                className="mt-2 w-full py-3 text-xs font-semibold uppercase tracking-[0.16em] bg-[#F3EAD8] text-[#2B1E16] border border-[#B8893B]/60"
              >
                Order on Swiggy &amp; Zomato
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
