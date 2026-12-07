# Old Madras Baking Company — Heritage Website

A static, responsive website for **Old Madras Baking Company (OMBC), Chennai**, rebuilt from a design specification inspired by [deltacafes.com/en](https://deltacafes.com/en) while preserving OMBC's Victorian-Madras heritage identity, real Chennai photographs, verified counter pricing, and GitHub Pages deployment setup.

See [`DESIGN_SPEC.md`](./DESIGN_SPEC.md) for the complete inspiration analysis, chromatic mapping, typographic rules, and section-by-section specification.

## Design Highlights

- **Chromatic Rhythm**: Alternates between Deep Roast Espresso (`#2B1E16` / `#221611`), Warm Aged Cream (`#F3EAD8` / `#FAF5E8`), and Deep Bottle Green (`#1F3A2E`) accented with Oxblood (`#6B1E1E`) and Brass Gold (`#B8893B`), layered with subtle paper-grain texture.
- **Section Architecture**: Letterpress crest preloader → frosted 3-zone header → 3-story full-bleed hero with bottom counter strip → interactive 4-chapter Madras heritage archive → 4-stage Journey of the Bake cycle (`Ferment · Laminate · Bake · Brew`) → dual-track kinetic photo wall with lightbox → Bakehouse Culture & Brass Filter Coffee split → Counter Pairing Finder & Tabbed Bakehouse Ledger → Zero-Preservatives manifesto & 4 Chennai outlets (featuring the [Alwarpet Google Maps listing](https://share.google/YqkfCix3Eqn3mD3lI)) → kinetic pre-footer & frosted espresso footer.
- **Typography**: `Playfair Display` (editorial display with expressive italic contrast) + `DM Sans` (body prose & `tabular-nums` for tariffs, hours, and phone numbers).
- **Real Assets & Honest Fallbacks**: Uses only the 7 verified OMBC Chennai photographs in `public/assets/aistudio/` via `./assets/aistudio/...` relative paths; items without an individual photograph display vintage archival plate placeholders.

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages

`vite.config.ts` is configured with `base: './'` so all JavaScript, CSS, and `./assets/...` image paths work seamlessly whether hosted at a custom domain root or a GitHub Pages subfolder (`https://<username>.github.io/<repo-name>/`).

```bash
npm run build
```

Deploy the generated `dist/` folder via `npx gh-pages -d dist` or a GitHub Actions Pages workflow.
