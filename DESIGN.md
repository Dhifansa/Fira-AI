# DESIGN.md: FIRA Visual Direction

## Identity & Character
- **Product:** FIRA (Financial Intelligence & Recommendation Assistant)
- **Domain:** Personal finance platform for Indonesian students, young professionals, and individuals managing spending, budgets, and financial goals.
- **Visual Language:** Clean Modern Fintech Product Showcase. Crisp, approachable, uncluttered layout matching FIRA's in-app emerald and warm-white visual system.
- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 1`

## Color System (2 Core + 1 Deliberate Accent + Neutrals)
- **Core 1 (FIRA Emerald):** `#145c46` primary brand & CTA fill in Light mode (`#ffffff` text, 7.9:1 contrast); `#6ee7b7` primary CTA fill in Dark mode (`#082017` text, 11.8:1 contrast).
- **Core 2 (Clean Canvas & Slate Ink):** `#f6f8f7` page canvas and `#ffffff` card surfaces with `#13251e` primary ink and `#41544c` secondary ink in Light mode; `#0d1714` page canvas and `#14231e` card surfaces with `#eef5f1` primary ink and `#b6c9bf` secondary ink in Dark mode.
- **Deliberate Accent (Alert Coral & Amber):** `#a6362c` on `#fef2f1` (Light) / `#f7a69e` on `#2c1716` (Dark) reserved strictly for overspending alerts, risk weather states, and deficit comparisons.

## Typography & Motif
- **Headings:** `Manrope` (700, 800) for clear, friendly modern headlines and financial numerals.
- **Body & UI:** `DM Sans` (400, 500, 600, 700) for clean, scannable Indonesian descriptions.
- **Identity Motif:** Financial status indicators (`Aman`, `Waspada`, `Berisiko`), tabular Rupiah figures (`font-variant-numeric: tabular-nums`), and mini live UI previews echoing the real FIRA dashboard.

## Layout, Radius & Motion Rules
- **Composition Rhythm (`RHYTHM 2`):** Follows the 10-section PRD narrative with deliberate layout variety: Split Hero with Dashboard Analytics Mockup -> 2x2 Staggered Problem Grid -> 2-Column About Narrative -> Tiered 2+4 Feature Showcase with mini visuals -> Interactive 3-Step Process Explorer -> 2-Column Comparison Table -> Full-width Final CTA Banner -> Accordion FAQ -> 3-Zone Footer with working Legal/Contact modals.
- **Border Radius Hierarchy:** `16px` for major showcase panels and hero mockup, `12px` for feature/problem cards, `8px` for buttons and interactive controls, `6px` for status indicators.
- **Motion (`MOTION 1`):** Clean `150ms` hover/active transitions and instant interactive state switches. Respects `prefers-reduced-motion: reduce`.
