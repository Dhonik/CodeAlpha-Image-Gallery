# LUMEN — Editorial Photography Gallery

A dark-theme, portfolio-grade photography gallery built with semantic HTML5, modern CSS3 custom properties, and modular Vanilla JavaScript (ES6+). Designed for **Task 1 of the CodeAlpha Frontend Development Internship** with a focus on editorial typography, zero-dependency execution, and WCAG 2.1 AA accessibility.

---

## Run Instructions

No build step, package manager, or local server is required.

1. Download or clone this repository.
2. Open [`index.html`](./index.html) directly in any modern browser (Chrome, Firefox, Safari, Edge).

> Optionally, you can serve the folder locally with `python3 -m http.server 8080` and open `http://localhost:8080`.

---

## File Structure

```text
CodeAlpha_ImageGallery/
├── index.html    # Semantic HTML5 markup (zero inline styles or scripts)
├── style.css     # Mobile-first editorial dark stylesheet & design tokens
├── script.js     # Self-contained IIFE ES6+ application logic & curated DATA
└── README.md     # Project documentation, feature overview & credits
```

---

## Features

- **Editorial Dark Design System**: Centralized `:root` design tokens (`--bg-void`, `--bg-char`, `--bg-elev`, `--accent` warm brass, shared timing/easing curves) with `Playfair Display` + `Inter` typography.
- **Sticky Glassmorphic Header**: Translucent `backdrop-filter: blur(20px) saturate(180%)` navigation bar with `@supports` solid-surface fallback.
- **Responsive Masonry Grid**: CSS Grid (`repeat(auto-fill, minmax(280px, 1fr))`) with varied row spans (`landscape`, `portrait`, `tall`), scaling from 1 column (`<480px`) to 2 (`768px`), 3 (`1024px`), and 4 (`1440px+`) without horizontal overflow at `320px`.
- **Category Filtering**: Live filter chips (`All`, `Nature`, `Architecture`, `Technology`, `People`) with dynamic counts, jump-free transitions, rapid-click cancellation, styled empty state, and `aria-live="polite"` announcements.
- **Fullscreen Lightbox**:
  - Scale-and-fade entry with `max 90vw / 85vh` framing and glassmorphic inline-SVG controls.
  - Wrapping Next / Previous navigation scoped to the active filter set with `"index / total"` counter.
  - Adjacent high-resolution image preloading for instant transitions.
  - Full keyboard support (`ArrowLeft`, `ArrowRight`, `Escape`, and `Tab` focus trap) with focus restoration to the triggering thumbnail.
  - Touch/pen swipe left/right navigation via Pointer Events.
  - Backdrop click dismissal (clicking the image, caption, or buttons does not close).
  - Scrollbar-compensated body scroll lock to prevent layout shift.
- **Performance & Resilience**: Shimmer loading skeletons, lazy-loaded grid images with explicit dimensions to avoid CLS, `IntersectionObserver` staggered scroll reveal, `prefers-reduced-motion` compliance, and deterministic `onerror` image fallbacks.

---

## Credits

- **Typography**: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts.
- **Photography**: Curated imagery via [Unsplash](https://unsplash.com/) and deterministic seeded placeholders via [Picsum Photos](https://picsum.photos/).
- **Context**: Built for CodeAlpha Frontend Development Internship — Task 1.

