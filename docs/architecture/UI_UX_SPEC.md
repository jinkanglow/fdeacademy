# FDE Academy — UI/UX Specification

## 1. Design Principles

1. **Readability first.** Every design decision serves the reading experience. If a visual element doesn't help the reader understand or navigate, it doesn't belong.
2. **Calm professionalism.** The site should feel like a well-made technical book, not a marketing landing page. No gratuitous animation, no dark patterns, no visual clutter.
3. **Progressive disclosure.** Show the essential information upfront; details are one click or scroll away.
4. **Responsive without compromise.** Mobile readers get the same content quality, not a degraded version.

## 2. Design System

### Color Palette

```
Primary:
  --color-primary-900: #1a1f36    (headings, body text)
  --color-primary-700: #2d3356    (secondary text)
  --color-primary-500: #4f5b93    (links, accents)
  --color-primary-100: #eef0f6    (subtle backgrounds)
  --color-primary-50:  #f7f8fb    (page background)

Accent:
  --color-accent-600:  #2563eb    (interactive elements, links)
  --color-accent-100:  #dbeafe    (link hover backgrounds)

Track colors (for visual differentiation only — never sole identifier):
  --track-business:        #0d9488  (teal)
  --track-data:            #7c3aed  (violet)
  --track-software:        #ea580c  (orange)
  --track-ai:              #2563eb  (blue)
  --track-delivery:        #c026d3  (fuchsia)

Semantic:
  --color-info:     #2563eb
  --color-warning:  #d97706
  --color-success:  #059669
  --color-error:    #dc2626

Neutral:
  --color-gray-50:  #f9fafb
  --color-gray-100: #f3f4f6
  --color-gray-200: #e5e7eb
  --color-gray-300: #d1d5db
  --color-gray-500: #6b7280
  --color-gray-700: #374151
  --color-gray-900: #111827
```

All text-on-background combinations meet **WCAG AA** contrast ratios (4.5:1 for body text, 3:1 for large text).

### Typography

```
Font stack:
  --font-body:    'Inter', system-ui, -apple-system, sans-serif
  --font-heading: 'Inter', system-ui, -apple-system, sans-serif
  --font-mono:    'JetBrains Mono', 'Fira Code', monospace

Scale (fluid, clamp-based):
  --text-xs:   clamp(0.75rem, 0.7rem + 0.25vw, 0.8rem)
  --text-sm:   clamp(0.825rem, 0.8rem + 0.25vw, 0.875rem)
  --text-base: clamp(1rem, 0.95rem + 0.25vw, 1.0625rem)
  --text-lg:   clamp(1.125rem, 1.05rem + 0.4vw, 1.25rem)
  --text-xl:   clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)
  --text-2xl:  clamp(1.5rem, 1.2rem + 1.5vw, 2rem)
  --text-3xl:  clamp(1.875rem, 1.4rem + 2.3vw, 2.5rem)

Line height:
  Body text: 1.7 (generous for readability)
  Headings:  1.2

Max line width: 70ch (article body)
```

**Inter** is self-hosted (subset to Latin + common punctuation, WOFF2 only). Chosen for its excellent readability at body sizes, wide weight range, and professional tone.

**JetBrains Mono** is self-hosted for code blocks. Ligature-free configuration to avoid surprising readers.

### Spacing

8px base grid. All spacing values are multiples of `0.5rem` (8px):

```
--space-1:  0.25rem   (4px)
--space-2:  0.5rem    (8px)
--space-3:  0.75rem   (12px)
--space-4:  1rem      (16px)
--space-6:  1.5rem    (24px)
--space-8:  2rem      (32px)
--space-12: 3rem      (48px)
--space-16: 4rem      (64px)
--space-24: 6rem      (96px)
```

### Border Radius

```
--radius-sm:  0.25rem
--radius-md:  0.5rem
--radius-lg:  0.75rem
```

Consistently rounded, never fully circular except for small indicators.

## 3. Layout System

### Page Grid

```
Desktop (≥1280px):
┌────────────────────────────────────────────────────────────────┐
│                        Header (fixed)                          │
├──────────┬───────────────────────────────┬─────────────────────┤
│ Sidebar  │        Article Content        │   Table of Contents │
│  240px   │       max 70ch / 720px        │       200px         │
│          │       centered in area         │                     │
├──────────┴───────────────────────────────┴─────────────────────┤
│                        Footer                                  │
└────────────────────────────────────────────────────────────────┘

Tablet (768px–1279px):
┌────────────────────────────────────────────────┐
│                  Header (fixed)                 │
├────────────────────────────────────────────────┤
│              Article Content                    │
│             max 70ch, centered                  │
│    (sidebar collapsed, TOC hidden or floating)  │
├────────────────────────────────────────────────┤
│                  Footer                         │
└────────────────────────────────────────────────┘

Mobile (<768px):
┌──────────────────────────────┐
│       Header (hamburger)     │
├──────────────────────────────┤
│      Article Content         │
│    full width with padding   │
├──────────────────────────────┤
│      Prev / Next nav         │
├──────────────────────────────┤
│        Footer                │
└──────────────────────────────┘
```

### Content Width Constraints

| Element | Max Width |
|---|---|
| Article body text | `70ch` (~720px) |
| Diagrams / images | `100%` of content area (can break out of text column) |
| Code blocks | `100%` of content area, horizontal scroll if needed |
| Callout boxes | Same as article body text |
| Homepage content | `1200px` |

## 4. Component Specifications

### Header

- Height: `64px`
- Position: `sticky` top
- Background: white with subtle bottom border
- Logo: "FDE Academy" text mark, `--font-heading` weight 700
- Nav items: horizontal on desktop, hamburger on mobile
- Search icon triggers search overlay or navigates to `/search`

### Sidebar (Article Pages, Desktop)

- Width: `240px`
- Position: sticky, scrolls independently
- Shows: track name, article list with current highlighted
- Track name has track color indicator (small bar or dot, not background fill)
- Collapsible: toggle button, state persisted in `localStorage`

### Article Body

- Headings: `h2`–`h4` only within articles (the article title is `h1`)
- Heading anchors: hover-visible `#` link for direct linking
- Paragraphs: `--text-base` size, `1.7` line height, `--space-6` between paragraphs
- Lists: `--space-2` between items, `--space-4` indent
- Links: `--color-accent-600`, underline on hover
- Images/diagrams: centered, with caption below, `--space-8` vertical margin

### Callout Boxes

```
┌─ ℹ Info ──────────────────────────────────────────────┐
│                                                        │
│  Callout body text, same typography as article body    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

- Left border: 3px solid, color matches callout type
- Background: type color at 5% opacity
- Icon + label in top-left
- Border radius: `--radius-md`
- Padding: `--space-4`

### Code Blocks

- Background: `--color-gray-50`
- Border: 1px `--color-gray-200`
- Font: `--font-mono`, `--text-sm`
- Padding: `--space-4`
- Syntax highlighting: minimal palette (not distracting)
- Language label in top-right corner
- Horizontal scroll for long lines (no wrapping)

### Track Cards (Homepage)

```
┌─────────────────────────────────────────┐
│  ● Business Understanding               │
│                                          │
│  How FDEs decompose and model business   │
│  domains for technical implementation    │
│                                          │
│  4 articles · 35 min total reading       │
└─────────────────────────────────────────┘
```

- Track color dot (small circle, decorative only)
- Title, description, article count + total reading time
- Hover: subtle shadow elevation
- Click: navigates to track landing

### Prev / Next Navigation

- Full-width at article bottom, before footer
- Two cards side by side (stacked on mobile)
- Shows direction arrow, article title, and track name if crossing tracks

## 5. Dark Mode

**Deferred to M6 (Production) or later.** Rationale:

- Light mode is the standard for educational/documentation sites
- Dark mode done well requires testing every color, every diagram, every code block
- Shipping a buggy dark mode is worse than shipping none
- The design token structure supports dark mode addition later (CSS custom properties, semantic color names)

When implemented: media query `prefers-color-scheme: dark` with manual toggle, persisted in `localStorage`.

## 6. Motion and Animation

**Minimal by design.**

- Page transitions: none (static site, no client-side routing)
- Hover states: color change only, `150ms ease`
- Mobile menu: `200ms` slide-in
- Search overlay: `150ms` fade-in
- No scroll-triggered animations
- No parallax
- `prefers-reduced-motion: reduce` disables all transitions

## 7. Responsive Breakpoints

| Name | Width | Changes |
|---|---|---|
| Mobile | < 768px | Single column, hamburger nav, stacked prev/next |
| Tablet | 768px–1023px | Single column, full header nav, no sidebars |
| Desktop | 1024px–1279px | Two-column (content + TOC), sidebar hidden by default |
| Wide | ≥ 1280px | Three-column (sidebar + content + TOC) |

## 8. Accessibility

- All interactive elements keyboard-focusable with visible focus ring (`2px solid --color-accent-600`, `2px offset`)
- Skip-to-content link (visually hidden until focused)
- Semantic HTML landmarks: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`
- ARIA labels on icon-only buttons (search, hamburger, collapse)
- Heading hierarchy: one `h1` per page, sequential `h2`→`h3`→`h4`
- Color is never the sole means of conveying information
- Focus management: search overlay traps focus; mobile menu traps focus
- Minimum touch target: 44×44px on mobile
