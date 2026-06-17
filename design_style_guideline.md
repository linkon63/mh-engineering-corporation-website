# MM Engineering Corporation — Design Style Guideline

This document defines the visual design system, UI components, and design tokens for the MM Engineering Corporation website. It is built to ensure a high-end, premium, and unified aesthetic across all pages.

---

## 1. Color System

We use a modern **"Industrial Luxury"** color palette, combining high-contrast construction safety orange with deep slate/charcoal blue tones. This represents heavy machinery, structural engineering, precision, and steel, while maintaining a clean, premium digital presentation.

### Primary Brand Colors
- **Accent (Safety Orange)**: `#F97316` / HSL `24 95% 53%`
  *Usage*: Primary buttons, active navigation states, callouts, and key highlight lines.
- **Accent Hover (Darker Orange)**: `#EA580C` / HSL `22 90% 48%`
- **Secondary (Steel Blue)**: `#38BDF8` / HSL `199 89% 60%`
  *Usage*: Secondary highlights, subtle links, and borders.

### Background Colors
- **Main Background (Deep Charcoal)**: `#0B0F19` / HSL `222 47% 7%`
  *Usage*: Body background, global layouts.
- **Card Background (Slate Card)**: `#111827` / HSL `224 71% 4%`
  *Usage*: Section cards, testimonials, form wrappers, and headers.
- **Surface Elevation (Glass/Overlay)**: `rgba(17, 24, 39, 0.7)`
  *Usage*: Navigation header backdrop, popups.

### Text & Neutral Colors
- **Text Primary (Pristine Gray)**: `#F3F4F6` / HSL `220 14% 96%`
  *Usage*: Main headings and high-priority body text.
- **Text Muted (Cool Gray)**: `#9CA3AF` / HSL `218 11% 65%`
  *Usage*: Standard body paragraphs, footer details, labels.
- **Border / Separator**: `rgba(243, 244, 246, 0.1)` / HSL `220 13% 18%`

---

## 2. Typography

All font scales use Google Fonts. We use **Outfit** for bold, structural geometric headings, and **Inter** for readable, clean text.

- **Primary Font**: `Inter`, sans-serif (Weights: 400, 500)
- **Heading Font**: `Outfit`, sans-serif (Weights: 600, 700, 800)

### Typographic Scale
- **H1 (Hero Main Title)**: `4.5rem` / `72px` (Line height: 1.1, Weight: 800)
- **H2 (Section Headings)**: `2.5rem` / `40px` (Line height: 1.2, Weight: 700)
- **H3 (Card / Subsection Headings)**: `1.5rem` / `24px` (Line-height: 1.3, Weight: 600)
- **Body Large**: `1.125rem` / `18px` (Line-height: 1.6, Weight: 400)
- **Body Standard**: `1rem` / `16px` (Line-height: 1.6, Weight: 400)
- **Small / Muted**: `0.875rem` / `14px` (Line-height: 1.5, Weight: 400)

---

## 3. UI Layout & Elevation

- **Max Width**: `1280px` (`max-width: 80rem`) for container elements.
- **Grid Layout**: 12-column grid system for complex structures; 3-column / 4-column flexible grids for project/service cards.
- **Spacings**: Base 4px scaling system.
  - Section spacing: `8rem` (`128px`) vertical padding.
  - Component spacing: `2rem` (`32px`) or `1.5rem` (`24px`).
- **Glassmorphism Spec**:
  ```css
  background: rgba(17, 24, 39, 0.75);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(243, 244, 246, 0.1);
  ```

---

## 4. Interactive Elements & Micro-Animations

All interactive elements must respond to user hover, focus, and active states with smooth, ease-in-out transitions.

### Buttons
1. **Primary Button**: Solid Orange (`#F97316`), white text.
   - *Hover state*: Shifts to `#EA580C`, scales up slightly (`scale(1.02)`), and adds a subtle glow effect (`box-shadow: 0 0 15px rgba(249, 115, 22, 0.5)`).
   - *Active state*: Scales down slightly (`scale(0.98)`).
2. **Secondary Button**: Outlined border in `#F3F4F6` with semi-transparent background.
   - *Hover state*: Background shifts to safety orange (`#F97316`) or border turns orange.

### Cards
- **Elevation Cards**:
  - *Default*: Soft border, dark background.
  - *Hover State*: Translate upward by `-6px` (`transform: translateY(-6px)`), border shifts to highlight color (`#F97316` or `#38BDF8`), and background glows subtly.
  - *Transition duration*: `0.3s cubic-bezier(0.4, 0, 0.2, 1)`.

### Forms
- **Input Fields**:
  - *Default*: Charcoal background, light gray border.
  - *Focus State*: Border changes to Orange (`#F97316`), box shadow glow, and placeholder text floats upwards.

---

## 5. Coding & Performance Conventions

1. **No Ad-Hoc Styling**: All core styles must refer to global custom properties defined in `globals.css`.
2. **Semantic HTML**: Use `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` tags properly.
3. **Accessibility**: All buttons and interactive elements must have clear focus rings (`outline: 2px solid var(--accent)`) and accessibility tags (`aria-label`, correct heading hierarchies).
