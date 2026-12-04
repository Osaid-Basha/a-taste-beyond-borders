# A Taste Beyond Borders — Al Ameen Ayesh (Since 1927)

**Born in Palestine. Made for the World.**  
*Rooted in Heritage. Ready for Tomorrow.*

An interactive luxury heritage food brand experience telling the story of **Al Ameen Ayesh** (**Orib Ayesh and Sons Company for Tahini and Halva**), its Nablus roots dating back to **1927**, its signature sesame craftsmanship, and its envisioned journey toward international tables in Canada.

---

## Five-Scene Story Architecture

1. **Prologue & Hero**: Slow golden sesame opening sequence with a manual **Continue** entry into the pouring tahini centerpiece.
2. **Scene 01 — Where It All Began (`#heritage`)**: *1927. The beginning of a legacy.* Respectful archival founder portraits, antique textures, and the Arabic heirloom dedication.
3. **Scene 02 — From a Single Seed (`#craft`)**: *Every great taste begins with something simple.* Drifting sesame seeds, flowing tahini, and the 3-moment sensory ritual.
4. **Scene 03 — A Taste of Home (`#taste`)**: *More than a taste. A memory.* Interactive hero product gallery and envisioned bilingual packaging preview.
5. **Scene 04 — Beyond Borders (`#beyond`)**: *Born in Palestine. Ready for the world.* Animated golden arc connecting Nablus, Palestine with Toronto and Montreal.
6. **Scene 05 — The Legacy Continues (`#finale`)**: *The world may change. Authenticity remains.* Closing product & 1927 crest lockup.

---

## Installation & Launch

```bash
cd a-taste-beyond-borders
npm install
npm run dev
npm run build
```

*(On Windows PowerShell where script execution policy is restricted, run `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.)*

---

## Project Structure

```text
public/
  assets/               # Curated WebP photography, cutouts & heritage seal extracted from the report
  report/               # Original 58-page source report PDF
src/
  components/
    scenes/             # HeroSection + Scene01Heritage through Scene05Finale
    ui/                 # SesameCanvas
    GoldenTahiniRibbon.tsx
    OpeningSequence.tsx
    TopNav.tsx
  data/
    brandStory.ts       # Lean bilingual (AR default / EN) brand narrative data
  styles/
    index.css           # Heritage palette, antique textures, tatreez dividers, RTL & motion rules
  types/
    exhibition.ts
  App.tsx
  main.tsx
```
