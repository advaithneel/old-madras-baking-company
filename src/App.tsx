import { useState } from 'react';
import { BakehouseWallSection } from './components/BakehouseWallSection';
import { BakingCycleSection } from './components/BakingCycleSection';
import { CultureAndCoffeeSection } from './components/CultureAndCoffeeSection';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { OutletsSection } from './components/OutletsSection';
import { PreFooterAndFooter } from './components/PreFooterAndFooter';
import { Preloader } from './components/Preloader';
import { StorySection } from './components/StorySection';
import { TasteFinderAndMenuSection } from './components/TasteFinderAndMenuSection';
import type { MenuCategory } from './data/bakeryData';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuCategory, setMenuCategory] = useState<MenuCategory>('Pastries');

  const scrollToOutlets = () => {
    const el = document.getElementById('outlets');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const handleJumpToCategory = (category: MenuCategory) => {
    setMenuCategory(category);
    const el = document.getElementById('menu');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#221611] text-[#F3EAD8]">
      {/* Subtle global aged-paper grain texture overlay */}
      <div className="paper-grain-overlay fixed inset-0 z-30" aria-hidden="true" />

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <CustomCursor />
      <Header onOrderClick={scrollToOutlets} />

      <main>
        <HeroSection onJumpToCategory={handleJumpToCategory} />
        <MarqueeTicker />
        <StorySection />
        <BakingCycleSection />
        <BakehouseWallSection />
        <CultureAndCoffeeSection onJumpToCategory={handleJumpToCategory} />
        <TasteFinderAndMenuSection
          activeCategory={menuCategory}
          onSelectCategory={setMenuCategory}
        />
        <OutletsSection />
        <PreFooterAndFooter />
      </main>
    </div>
  );
}
