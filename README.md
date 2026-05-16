# Neon Velocity — Codex Skills & Motion Animations

A premium single-page gaming-themed hero landing page built with Next.js 15, React 19, Framer Motion 12, and Tailwind CSS. Showcases advanced motion design, custom HUD interfaces, and immersive UI artistry in a cyberpunk-esports aesthetic.

## Demo

<video src="/videos/Screen%20Recording%202026-05-16%20181211.mp4" controls width="100%"></video>

## Tech Stack

| Technology  | Version  |
|-------------|----------|
| Next.js     | 15.3.2   |
| React       | 19.0.0   |
| Framer Motion | 12.10.5 |
| Tailwind CSS | 3.4.17  |
| TypeScript  | 5.8.3    |

## Features

### Hero Section (`NeonHero.tsx`)
- Full-viewport autoplay background video with loading overlay
- HUD stats display (Mode, Signal, Frame rate)
- Floating neon particles with varied motion paths
- Infinite scrolling gaming keyword ticker
- Cyber mist layers with parallax drift
- CRT scanline / grid overlay effects
- Call-to-action button linking to match interface

### Match Interface (`MatchInterface.tsx`)
- Scroll-triggered entrance animation via Framer Motion `whileInView`
- Live match stats (Round, Timer, Signal)
- Arena feed with animated scoreboard
- Lane signal progress bars with runner lights
- Pulsing radar dots with expanding rings
- Audio equalizer bars (18 frequency bars)
- Real-time event stack with timestamps
- Command stat cards (Pressure, Combo, Momentum) with hover effects
- Glassmorphic card design with neon accents

### Custom Cursor (`GameCursor.tsx`)
- Gamepad-shaped cursor replacing native pointer
- 5 trailing glow dots with spring-like inertia
- States: visible, hidden, pressed, interactive
- Auto-disables on touch devices and reduced-motion preferences

### Accessibility
- `prefers-reduced-motion` respected across all components
- `aria-hidden` on decorative elements
- Semantic HTML structure

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Lint

```bash
npm run lint
```

## Project Structure

```
app/
├── globals.css          # Tailwind + 525 lines custom CSS animations
├── layout.tsx           # Root layout, metadata ("Neon Velocity")
└── page.tsx             # Single page composing all components

components/
├── GameCursor.tsx       # Custom gamepad cursor with trail physics
├── MatchInterface.tsx   # Live broadcast / match HUD section
└── NeonHero.tsx         # Video hero with HUD overlays

public/videos/
├── neon-gameplay-video-layout.mp4   # Hero background video
├── frog_jumpingmp_.mp4
└── recording-2026-05-16-125328.mp4
```

## Color Palette

| Swatch | Usage       |
|--------|-------------|
| `#03040d` | Background |
| `#4dfcff` | Cyan accent |
| `#ff2d6f` | Magenta accent |
| `#ff7a18` | Orange accent |

## Animations

- **Framer Motion:** Scroll-triggered reveals, hover states, continuous loops, staggered variants
- **CSS Keyframes:** Scanlines, lane runners, equalizer bars, ripple breaths, grid drift, word slide
- **Custom Cursor:** 60fps pointer tracking with lerp-based easing
