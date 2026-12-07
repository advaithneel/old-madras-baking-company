# Design Specification — Old Madras Baking Company (Chennai)
**Inspired by**: [deltacafes.com/en](https://deltacafes.com/en)  
**Primary Business Listing**: [Old Madras Baking Company (Alwarpet) — Google Maps](https://share.google/YqkfCix3Eqn3mD3lI)

---

## 1. Inspiration Audit: What Makes `deltacafes.com/en` Distinctive

An architectural and visual audit of `deltacafes.com/en` identifies seven core design mechanics that elevate it from a standard food brand site into an editorial heritage flagship:

1. **Chromatic Rhythm (Roast Brown ↔ Warm Cream ↔ Botanical Moss)**:
   - Rather than remaining on one flat background color, Delta Cafés paces the user through alternating tonal chapters:
     - **Deep Roast Espresso** (`#35221A` / `#2B1B14` / `#221611`) paired with **Warm Cream** (`#F8EAE0` / `#EDD1BD`) typography for heritage, story, and craftsmanship sections.
     - **Warm Cream Paper** (`#FCF3ED` / `#F8EAE0`) paired with **Roast Espresso** (`#35221A`) typography for culture, interactive discovery, and journal/menu ledgers.
     - **Deep Botanical Moss** (`#142115` / `#23301E`) paired with **Pale Leaf Cream** (`#F0FFDF`) for origin/sustainability/natural ingredients statements.
     - **Translucent Frosted Espresso Glass** (`rgba(20, 14, 7, 0.4)` + `backdrop-filter: blur(12px)`) for floating navigation and footer panels.
2. **Expressive Editorial Serif + Italic Contrast**:
   - Headlines combine upright serif statements with expressive italic mid-sentence emphasis (e.g., *"Since 1961, coffee `that` awakens stories"*, *"`The` journey `of` coffee"*), establishing warmth and storytelling cadence instead of rigid corporate headers.
3. **Full-Viewport Multi-Story Hero with Bottom Product Strip**:
   - A 100vh dark photographic canvas featuring numbered story switchers (`01`, `02`, `03`), bottom-left display typography, a concise action link, and a horizontal bottom strip of signature blends/products.
4. **4-Stage Craft Cycle (`Origins · Roast · Blend · Tasting`)**:
   - A full-bleed dark atmospheric band allowing visitors to step interactively through the 4 stages of craft, revealing the philosophy and technical details of each phase.
5. **Dual-Track Kinetic Visual Wall (`D de Delta`)**:
   - Opposing horizontal photographic strips framing a centered editorial centerpiece, creating motion and depth across real documentary imagery.
6. **Interactive Taste Profile Finder (`Delta Quiz`)**:
   - A lightweight interactive selector that matches a guest's flavor mood and occasion to a concrete product recommendation.
7. **Kinetic Pre-Footer Marquee + Deep Espresso Footer**:
   - Large-scale dual-row marquee leading into a dark, structured directory footer.

---

## 2. Translation to Old Madras Baking Company (Brand Layer Preserved)

Every mechanic from `deltacafes.com/en` is adapted directly to **Old Madras Baking Company (OMBC)** while preserving 100% of OMBC's Victorian-Madras brand identity, real photography, Chennai outlets, counter pricing, and static GitHub Pages architecture.

### A. Brand Palette Mapping
| Semantic Role | Delta Inspiration | OMBC Brand Layer Token | Hex |
| :--- | :--- | :--- | :--- |
| Deep Roast Canvas | `--color-brown-500 / 600` | **Roast Espresso** | `#2B1E16` / `#221611` |
| Deep Roast Elevated | `--color-brown-400` | **Dark Timber** | `#3A281E` |
| Warm Cream Canvas | `--color-creme-100 / 50` | **Aged Cream Paper** | `#F3EAD8` / `#FAF5E8` |
| Botanical Dark Canvas | `--color-moss-green-700` | **Deep Bottle Green** | `#1F3A2E` |
| Heritage Emblem Accent | `--color-geral-delta-darkRed` | **Oxblood** | `#6B1E1E` |
| Metallic Seal & Rule | `--color-geral-delta-yellow` | **Brass Gold** | `#B8893B` / `#D9AE62` |
| Muted Body Copy (Light) | `--color-brown-300` | **Muted Espresso** | `#5C493C` |

### B. Typography (Strict 2-Font System)
- **Display & Editorial**: `Playfair Display` (400–800, italic emphasis on key words inside upright headlines, balanced wrapping via `text-wrap: balance`).
- **Body & Tabular Data**: `DM Sans` (400–700, `tabular-nums` for prices, hours, phone numbers, and chapter indices).

### C. Section-by-Section Architecture
1. **Letterpress Seal Preloader (`Preloader`)**:
   - Opens on deep Roast Espresso (`#2B1E16`) with an animated brass-and-cream OMBC arch emblem (`Est. Madras · Baked Daily`), then sweeps upward to reveal the hero. Includes a skip button and respects `prefers-reduced-motion`.
2. **Translucent 3-Zone Top Bar (`Header`)**:
   - Single-row, 3-zone layout (`gap-8`):
     - Zone 1: `Old Madras Baking Co.` single-line wordmark.
     - Zone 2: 5 concise single-line links (`Story`, `Craft`, `Culture`, `Menu`, `Outlets`).
     - Zone 3: 1 primary CTA (`Order Now`) + mobile menu drawer.
   - Frosted warm espresso glass over the dark hero, transitioning smoothly to aged cream parchment (`#F3EAD8/95`) with brass hairline rule when scrolled.
3. **Full-Viewport Story Hero (`HeroSection`)**:
   - Dark photographic canvas (`#221611`) with 3 switchable curated stories (`01. Baked the Old Madras Way`, `02. Zero Preservatives, Natural Dough`, `03. Brass Filter Coffee & Morning Viands`) backed by real OMBC photographs (`pastryFlatlay`, `interiorTable`, `exteriorTrees`).
   - Bottom interactive **Signature Counter Strip** (`Country Sourdough`, `Custard Danish`, `Butter Croissant`, `Portuguese Custard Pie`, `Madras Filter Coffee`, `Christmas Plum Cake`, `Coconut Bun`, `Banoffee Tart`) that lets visitors jump straight to the menu category or inspect a bake.
4. **Centered Heritage Statement & Milestone Archive (`StorySection`)**:
   - Deep Roast Espresso (`#2B1E16`) section modeled after Delta's *History* block: *"Baked fresh, bread `that` remembers Madras"*.
   - Interactive 4-chapter Madras heritage archive (`I. European Ovens Along Madras Streets`, `II. Zero Preservatives, All Natural Dough`, `III. Victorian Warmth in Modern Chennai`, `IV. Four Neighbourhoods, Open 8 AM – 9 PM`) paired with real storefront & bakehouse photography (`exteriorTamilSign`, `interiorBakers`).
5. **The Journey of the Bake — 4-Stage Interactive Cycle (`BakingCycleSection`)**:
   - Deep Dark Cocoa (`#221611`) interactive craft cycle inspired by Delta's *Coffee Cycle*:
     - `01. Ferment` (36-hour natural starter)
     - `02. Laminate` (27-layer pure dairy butter)
     - `03. Bake` (Crisp hearth loaves & custard pastries)
     - `04. Brew` (Brass-filtered South Indian decoction)
   - Switching stages updates the craft readout, temperature/time specs, and featured bakehouse frame.
6. **Dual-Track Kinetic Bakehouse Wall (`BakehouseWallSection`)**:
   - Deep Roast Espresso (`#2B1E16`) band modeled after Delta's *D de Delta* dual opposing strips:
     - Two opposing continuous horizontal tracks showcasing all 7 real OMBC Chennai photographs (plus the seasonal archival plate) framing a centered editorial statement (*"Old Madras Stories — Warm wood, Edison bulbs & morning trays"*).
     - Clicking any photograph opens a high-resolution inspection lightbox with caption and location.
7. **Culture of the Bakehouse & Filter Coffee Split (`CultureAndCoffeeSection`)**:
   - Warm Cream Parchment (`#FAF5E8`) section modeled after Delta's *Culture of Coffee* architectural split:
     - Left manifesto column (*"The Culture of Bread & Filter Coffee"*) + right 2-column showcase cards:
       1. **Signature Bakes & Glass Counter** (interactive horizontal card preview using real counter photos + archival plates for items awaiting shoots).
       2. **Madras Filter Coffee Bar** (deep `#1F3A2E` Bottle Green card featuring the custom rising-steam brass davara-tumbler SVG and coffee menu tariffs).
8. **Interactive Bake & Coffee Finder + Tabbed Ledger Menu (`TasteFinderAndMenuSection`)**:
   - Aged Cream Paper (`#F3EAD8`) section combining Delta's *Quiz* concept with OMBC's **Daily Bakehouse Ledger**:
     - Interactive 3-step **Counter Pairing Finder** (Time of Day · Craving · Style) that calculates and recommends an exact OMBC bake + beverage pairing with total price (`~₹155–₹295`).
     - Tabbed Daily Ledger (`Breads` / `Pastries` / `Cakes` / `Coffee`) preserving all verified counter card prices (`Custard Bun ₹50`, `Apple Crumble ₹75`, `Custard Danish ₹80`, `3 Cheese Puffs ₹80`, `Paneer/Egg Puff ₹80`).
9. **Zero-Preservatives Manifesto & Four Chennai Bakehouses (`OutletsSection`)**:
   - Deep Bottle Green (`#1F3A2E`) atmospheric manifesto inspired by Delta's *Sustainability* section (*"All Natural · Zero Preservatives · Baked Daily"*) with dual framed exterior photographs (`exteriorTrees`, `exteriorTamilSign`), flowing directly into the **4 Chennai Outlet Cards**:
     - **Alwarpet (Flagship)** — `279, TTK Road, Sri Ram Nagar, Alwarpet, Chennai 600018`, Phone `+91 44 4208 4422`, direct Google Maps link (`https://share.google/YqkfCix3Eqn3mD3lI`), Swiggy, and Zomato.
     - **Adyar** — `36 1st Cross St, Kasturibai Nagar, Adyar, Chennai`.
     - **Chetpet** — `91/1 Harrington Road, Chetpet, Chennai`.
     - **Nungambakkam** — `Khader Nawaz Khan Road, Nungambakkam, Chennai`.
10. **Kinetic Pre-Footer Marquee & Frosted Espresso Footer (`PreFooterAndFooter`)**:
    - Full-bleed atmospheric pre-footer over a warm-scrimmed interior table photograph (`interiorTable`) with opposing bilingual/editorial marquees (*"Baked the Old Madras Way"* / *"தி ஓல்டு மெட்ராஸ் பேக்கிங் கம்பெனி"*), settling into a deep Espresso & Brass Bakehouse Ledger Footer.

---

## 3. Asset, Integrity & Deployment Rules

- **Zero Stock Fabrication**: Only the 7 verified OMBC photographs in `public/assets/aistudio/` are used via relative `./assets/aistudio/...` paths. Products without an individual photo render clearly marked vintage archival placeholders (`HeritagePhotoFrame`).
- **Zero Backend / Runtime APIs**: Pure static React + Vite + Tailwind CSS v4 + Motion (`motion/react`).
- **GitHub Pages Ready**: `vite.config.ts` sets `base: './'` so `dist/` deploys cleanly at root domains or repository subpaths.
- **Accessibility & Motion**: Full `prefers-reduced-motion` support, semantic landmarks, keyboard-accessible tabs and lightboxes, WCAG AA contrast across dark espresso, deep green, and warm cream surfaces.
