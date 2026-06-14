# rentooo — Coming Soon Landing Page
### Cursor IDE Implementation Plan

---

## 0. PROJECT OVERVIEW

Build a **"Coming Soon" landing page** for **rentooo** — a peer-to-peer rental marketplace where people rent out their unused belongings to others nearby (tools, cameras, camping gear, appliances, etc.). The page should feel like a premium, modern product launch — confident, tactile, and memorable.

---

## 1. SCAFFOLD THE PROJECT

```bash
npm create vite@latest rentooo -- --template react
cd rentooo
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install framer-motion
```

---

## 2. FILE STRUCTURE

```
rentooo/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── CategoryStrip.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── LocationFeature.jsx
│   │   ├── WaitlistBanner.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tailwind.config.js
└── index.html
```

---

## 3. CONFIGURATION FILES

### `tailwind.config.js`
Extend the default theme with custom color tokens and font families:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "brand-orange":      "#F5520C",
        "brand-orange-glow": "#FF6B35",
        "surface-black":     "#0A0A0A",
        "surface-deep":      "#111111",
        "surface-muted":     "#1A1A1A",
        "text-white":        "#F7F7F7",
        "text-dim":          "#8A8A8A",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body:    ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
```

### `index.html`
- Title: `rentooo — Coming Soon`
- Meta description: `Rent things from people near you. Join the waitlist.`
- OG description tag with the same copy
- Google Fonts link in `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
```

### `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
  background-color: #0A0A0A;
}

/* Grain texture overlay */
.grain::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 100;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 128px 128px;
}

/* Marquee animation for category strip */
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 30s linear infinite;
}
.animate-marquee:hover {
  animation-play-state: paused;
}

/* Map pin pulse animation */
@keyframes pin-pulse {
  0%, 100% { transform: scale(1);   opacity: 1; }
  50%       { transform: scale(1.2); opacity: 0.7; }
}
.animate-pin-pulse {
  animation: pin-pulse 2s ease-in-out infinite;
}

/* SVG underline draw-in */
@keyframes draw-line {
  from { stroke-dashoffset: 300; }
  to   { stroke-dashoffset: 0; }
}
.animate-draw {
  animation: draw-line 0.8s ease-out 0.9s forwards;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 4. GLOBAL RULES & DESIGN TOKENS

| Token | Value | Usage |
|---|---|---|
| `brand-orange` | `#F5520C` | Primary accent — used sparingly |
| `brand-orange-glow` | `#FF6B35` | Hover / glow states |
| `surface-black` | `#0A0A0A` | Page background |
| `surface-deep` | `#111111` | Card / section backgrounds |
| `surface-muted` | `#1A1A1A` | Inputs, subtle separators |
| `text-white` | `#F7F7F7` | Primary text |
| `text-dim` | `#8A8A8A` | Secondary / label text |
| Display font | **Syne** 700, 800 | All headings and H1/H2 |
| Body font | **DM Sans** 400, 500 | Paragraphs, labels, CTAs |

**Do NOT use:** Inter, Poppins, Roboto, or any other AI-default fonts.

**Section padding standard:** `py-24 md:py-32`

**Framer Motion easing:** `[0.22, 1, 0.36, 1]` — use this cubic bezier for all reveal animations.

**Scroll reveals:** Use Framer Motion's `useInView` with `{ once: true }` on every section. Each element animates `y: 40 → 0`, `opacity: 0 → 1`, `duration: 0.7`.

---

## 5. CUSTOM CURSOR (Desktop Only)

In `App.jsx`, implement a custom cursor:

- A filled orange dot, 12px diameter, `position: fixed`, `z-index: 9999`, `pointer-events: none`
- Follows the mouse with a lerp factor of `0.15` (smooth lag using `requestAnimationFrame`)
- On hover over any `<a>`, `<button>`, or element with `data-cursor="hover"`: scale the dot up to 28px and add an outer ring (`border-2 border-brand-orange bg-transparent`)
- Hide the default cursor on the entire page via `cursor: none` on `html`
- Only mount this component if `window.matchMedia('(pointer: fine)').matches` (skip on touch devices)

---

## 6. COMPONENTS

---

### 6.1 `Navbar.jsx`

**Behavior:**
- Fixed, full-width, `z-50`
- On mount: transparent background
- On scroll past 60px: apply `backdrop-blur-md bg-black/40 border-b border-white/5` with a smooth CSS transition

**Content:**
- **Left — Logo:** The word "rentooo" in `font-display font-bold text-text-white`. The two "o" characters in "Loop" should have an orange SVG underline path beneath them — draw this as an inline SVG absolutely positioned below those letters, using a wavy or arc stroke in `stroke-brand-orange`, `stroke-width: 2`, `fill: none`.
- **Right — CTA button:** Pill-shaped button, label "Join Waitlist". Style: `border border-brand-orange text-brand-orange rounded-full px-5 py-2 font-body font-medium text-sm`. On hover: `bg-brand-orange text-white` with `transition-colors duration-300`.

**Animation:**
- On page load: `y: -20 → 0`, `opacity: 0 → 1`, `duration: 0.6s`, `ease: easeOut`

---

### 6.2 `Hero.jsx`

**Layout:** Full viewport height (`min-h-screen`), flex column, items centered, text centered.

**Background layers (stack with absolute positioning):**
1. Base: `bg-surface-black`
2. Orange radial halo: `position: absolute`, `top: -10%`, `left: 50%`, `transform: translateX(-50%)`, roughly `800px × 600px`, `background: radial-gradient(ellipse at center, rgba(245,82,12,0.28) 0%, transparent 65%)`, `z-index: 0`
3. Grain overlay: apply the `.grain` pseudo-element class to the section

**Content (z-index: 1, relative):**

1. **Eyebrow label**
   - Text: `YOUR STUFF. THEIR NEED.`
   - Style: `font-body text-text-dim tracking-[0.25em] uppercase text-xs`

2. **Main headline**
   - Line 1: `Rent anything.`
   - Line 2: `From anyone nearby.`
   - Style: `font-display font-extrabold text-text-white text-6xl md:text-8xl leading-[1.05]`
   - The word **"anything"** must have an animated SVG underline drawn beneath it:
     - Render an `<svg>` element directly below the word (or overlay it absolutely)
     - Use a curved `<path>` with `stroke: #F5520C`, `stroke-width: 3`, `fill: none`
     - Set `stroke-dasharray: 300` and `stroke-dashoffset: 300`
     - Apply `.animate-draw` class so it draws in over 0.8s after a 0.9s delay

3. **Subheadline**
   - Text: `rentooo connects neighbors to share the things they own but rarely use. Less waste. More value. Coming soon.`
   - Style: `font-body text-text-dim text-lg max-w-[520px] mx-auto`

4. **Waitlist email form**
   - Inline flex row (stack on mobile)
   - Input: `bg-surface-muted border border-white/10 text-text-white placeholder:text-text-dim rounded-l-full md:rounded-full px-6 py-4 focus:outline-none focus:border-brand-orange transition-colors w-full md:w-80`
   - Placeholder: `your@email.com`
   - Button: `bg-brand-orange text-white rounded-r-full md:rounded-full px-8 py-4 font-body font-medium hover:bg-brand-orange-glow transition-colors`
   - Label: `Notify Me`
   - On submit (prevent default): animate button → replace text with a ✓ checkmark, brief `scale: 1 → 1.1 → 1` pulse, hold state

5. **Social proof line**
   - Text: `— 1,200+ people already on the list`
   - Style: `font-body text-text-dim text-sm italic`

**Staggered entrance animation (Framer Motion):**
- Eyebrow: delay 0s
- Headline: delay 0.15s
- Subheadline: delay 0.3s
- Form: delay 0.45s
- Social proof: delay 0.55s
- Each: `y: 30 → 0`, `opacity: 0 → 1`, `duration: 0.7`, `ease: [0.22, 1, 0.36, 1]`

---

### 6.3 `CategoryStrip.jsx`

**Purpose:** Showcase the rental categories available on the platform.

**Categories array:**
```js
const categories = [
  { icon: "🔧", label: "Tools & DIY" },
  { icon: "📸", label: "Cameras & Lenses" },
  { icon: "⛺", label: "Camping Gear" },
  { icon: "🚴", label: "Bikes & Scooters" },
  { icon: "🎉", label: "Party & Events" },
  { icon: "🏠", label: "Home Appliances" },
  { icon: "🎮", label: "Gaming & Electronics" },
  { icon: "🧗", label: "Sports & Outdoors" },
];
```

Duplicate the array so the list seamlessly loops: `[...categories, ...categories]`

**Card style:**
- `bg-surface-deep border border-white/8 rounded-full px-5 py-3`
- Content: emoji + label in `font-body text-text-white text-sm whitespace-nowrap`
- On hover: `border-brand-orange/60 shadow-[0_0_12px_rgba(245,82,12,0.2)]` with `transition-all duration-300`

**Marquee container:**
- `overflow-hidden` wrapper
- Inner `div` with `flex gap-4 w-max` and `.animate-marquee` class (30s linear infinite)
- Pause on hover via CSS `animation-play-state: paused`
- On mobile: allow horizontal touch scroll instead of auto-scroll (detect via `pointer: coarse` media query and swap to `overflow-x-auto flex`)

---

### 6.4 `HowItWorks.jsx`

**Section background:** `bg-surface-deep`

**Section title:** `How rentooo works` — `font-display font-bold text-text-white text-4xl md:text-5xl text-center`

**Three cards (flex row on desktop, stacked on mobile):**

```js
const steps = [
  {
    number: "01",
    title: "List your things",
    body: "Post what you're not using right now. Set your price, pickup or dropoff preference, and your availability window.",
  },
  {
    number: "02",
    title: "Renters find you nearby",
    body: "People browsing in your area see your item. They request it, you approve it — that's it.",
  },
  {
    number: "03",
    title: "Both sides earn",
    body: "Renters save money. Lenders earn passive income from things sitting in storage. Everyone wins.",
  },
];
```

**Card style:**
- `bg-surface-muted rounded-2xl p-8 flex-1`
- Top: step number in `font-display font-extrabold text-7xl text-brand-orange/30` (large, faded orange)
- Title: `font-display font-bold text-text-white text-xl mt-4 mb-3`
- Body: `font-body text-text-dim text-base leading-relaxed`

**Scroll animation:**
- Trigger with `useInView({ once: true })`
- Stagger: card 1 → delay 0s, card 2 → delay 0.15s, card 3 → delay 0.3s
- Each: `y: 40 → 0`, `opacity: 0 → 1`, `duration: 0.7`

---

### 6.5 `LocationFeature.jsx`

**Section background:** `bg-surface-black` with orange radial glow at bottom-right:
`background: radial-gradient(ellipse at 100% 120%, rgba(245,82,12,0.2) 0%, transparent 60%)`

**Layout:** Two-column grid on desktop (`grid-cols-2 gap-16`), single column stacked on mobile (text first, visual second).

**Left — Text block:**

- Eyebrow: `HYPERLOCAL BY DESIGN` — `font-body text-brand-orange tracking-[0.2em] uppercase text-xs`
- Headline: `Everything you see is within reach.` — `font-display font-bold text-text-white text-4xl md:text-5xl`
- Body: `rentooo only shows listings in your area. No shipping, no strangers across the country. Just your neighbors sharing what they've got.` — `font-body text-text-dim text-lg`
- Feature list (replace bullets with orange `■` prefix `text-brand-orange mr-2`):
  - Adjust your search radius
  - See listings on a live map
  - Meet locally or arrange doorstep pickup

**Right — Abstract Map Visual (pure CSS/SVG, no images):**

Build a card-shaped dark box (`bg-surface-deep rounded-2xl border border-white/8 p-6`) containing:
1. **Dot grid background:** SVG pattern of small circles at regular intervals, `fill: #2a2a2a`, arranged in a 10×10 grid
2. **Coverage radius blur:** Absolute-positioned `div`, `400px × 400px` circle, `bg-brand-orange/10`, `border-2 border-brand-orange/20`, `rounded-full`, blurred with `filter: blur(40px)` — centered in the card
3. **Map pin markers (3 total):** Small SVG teardrop pins in `fill: #F5520C`, scattered at: top-left area, center-right, bottom-center. Each pin has:
   - The `.animate-pin-pulse` class (scale 1.0 → 1.15 → 1.0, 2s infinite)
   - A small `shadow-[0_0_8px_rgba(245,82,12,0.6)]` glow
   - Staggered animation delays: 0s, 0.6s, 1.2s
4. **Distance labels:** Tiny pill labels near each pin showing `0.3 km`, `1.1 km`, `0.7 km` in `font-body text-xs text-text-white bg-surface-muted px-2 py-0.5 rounded-full`

---

### 6.6 `WaitlistBanner.jsx`

**Background:**
```css
background: linear-gradient(135deg, #1a0800 0%, #2d0f00 50%, #0A0A0A 100%);
```

Add a faint diagonal repeating line texture on top at 5% opacity using an SVG `<pattern>` with diagonal lines in white.

**Content (centered, max-width 600px):**

- Headline: `Be first in your neighborhood.` — `font-display font-extrabold text-text-white text-4xl md:text-5xl`
- Subtext: `Early members get priority access, founder badges, and zero platform fees for 6 months.` — `font-body text-text-dim text-lg`
- Repeat the exact same email form from the Hero section (extract it into a shared `<WaitlistForm />` component used in both Hero and this banner)

---

### 6.7 `Footer.jsx`

**Background:** `bg-surface-black border-t border-white/5`

**Layout:** Three-column flex on desktop, centered stacked on mobile.

- **Left:** rentooo logo (same as navbar, smaller size)
- **Center:** `© 2025 rentooo. Coming soon.` — `font-body text-text-dim text-sm`
- **Right:** Social icon links for Twitter/X and Instagram
  - Use simple SVG icons (no external icon libraries)
  - Style: `text-text-dim hover:text-brand-orange transition-colors`

---

## 7. `App.jsx` ASSEMBLY

```jsx
import Navbar          from "./components/Navbar";
import Hero            from "./components/Hero";
import CategoryStrip   from "./components/CategoryStrip";
import HowItWorks      from "./components/HowItWorks";
import LocationFeature from "./components/LocationFeature";
import WaitlistBanner  from "./components/WaitlistBanner";
import Footer          from "./components/Footer";
import CustomCursor    from "./components/CustomCursor";

export default function App() {
  return (
    <div className="grain bg-surface-black font-body text-text-white">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <CategoryStrip />
        <HowItWorks />
        <LocationFeature />
        <WaitlistBanner />
      </main>
      <Footer />
    </div>
  );
}
```

---

## 8. RESPONSIVE BREAKPOINTS

| Breakpoint | Behavior |
|---|---|
| `375px` (mobile) | Single column, marquee → touch scroll, hero text `text-5xl`, form stacks vertically |
| `768px` (tablet) | Two-column grids activate, form goes inline |
| `1280px` (desktop) | Full layout, custom cursor enabled |
| `1440px` | Max content width `max-w-6xl mx-auto` on all sections |

---

## 9. BUILD ORDER

Build components in this sequence to avoid broken imports:

1. `tailwind.config.js` + `index.css` — tokens and keyframes first
2. `index.html` — fonts, meta tags
3. `WaitlistForm.jsx` — shared sub-component (used in Hero + WaitlistBanner)
4. `Navbar.jsx`
5. `Hero.jsx`
6. `CategoryStrip.jsx`
7. `HowItWorks.jsx`
8. `LocationFeature.jsx`
9. `WaitlistBanner.jsx`
10. `Footer.jsx`
11. `CustomCursor.jsx`
12. `App.jsx` — assemble everything

---

## 10. QUALITY CHECKLIST

Before finishing, verify:

- [ ] All fonts render as Syne (headings) and DM Sans (body) — no system fonts visible
- [ ] Orange radial glow visible in hero and LocationFeature
- [ ] SVG underline animates on the word "anything" on page load
- [ ] Marquee pauses on hover
- [ ] Map pins pulse with staggered delays
- [ ] Custom cursor appears on desktop, hidden on touch devices
- [ ] Waitlist form shows success state on submit
- [ ] Navbar blurs on scroll
- [ ] All scroll-reveal animations fire once and don't repeat
- [ ] `prefers-reduced-motion` disables all animations gracefully
- [ ] Page is fully responsive at 375px, 768px, 1280px, 1440px
- [ ] No images used — all visuals are CSS/SVG
- [ ] No placeholder `lorem ipsum` text anywhere