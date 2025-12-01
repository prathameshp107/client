# PrismLab Design System

## Color Palette

### Primary Colors
- **Scientific Blue**: `oklch(0.45 0.15 240)` → `bg-primary`
- **Light Teal**: `oklch(0.92 0.05 200)` → `bg-secondary`
- **Deep Navy**: `oklch(0.15 0.05 240)` → `text-foreground`

### Tailwind Mappings
```css
/* Light Mode */
--background: oklch(0.985 0.01 240);     /* Very light cool gray */
--foreground: oklch(0.15 0.05 240);      /* Deep navy text */
--primary: oklch(0.45 0.15 240);         /* Scientific Blue */
--secondary: oklch(0.92 0.05 200);       /* Light Teal */
--muted: oklch(0.96 0.01 240);
--border: oklch(0.9 0.02 240);

/* Dark Mode */
--background: oklch(0.1 0.05 240);       /* Deep Navy Background */
--foreground: oklch(0.95 0.02 240);
--primary: oklch(0.6 0.15 240);          /* Brighter Blue */
--secondary: oklch(0.25 0.1 200);        /* Dark Teal */
```

### Chart Colors
1. **Blue**: `oklch(0.45 0.15 240)` → `bg-chart-1`
2. **Teal**: `oklch(0.6 0.15 180)` → `bg-chart-2`
3. **Green**: `oklch(0.7 0.15 150)` → `bg-chart-3`
4. **Purple**: `oklch(0.5 0.15 280)` → `bg-chart-4`
5. **Orange**: `oklch(0.8 0.1 80)` → `bg-chart-5`

## Typography

### Font Stack
- **Sans-serif**: System font stack via Tailwind's `font-sans`
- **Monospace**: For data/code snippets via `font-mono`

### Scale
- **Hero Heading**: `text-4xl md:text-6xl font-bold` (36px → 60px)
- **Section Heading**: `text-3xl md:text-4xl font-bold` (30px → 36px)
- **Card Title**: `text-xl font-semibold` (20px)
- **Body Large**: `text-lg md:text-xl` (18px → 20px)
- **Body**: `text-base` (16px)
- **Small**: `text-sm` (14px)
- **Tiny**: `text-xs` (12px)

## Spacing

### Container
- Max width: `container mx-auto px-6`
- Section padding: `py-20 md:py-24` or `py-24`

### Component Gaps
- Card grid: `gap-8`
- Button group: `gap-4`
- Icon + text: `gap-2`

## Components

### Buttons

#### Primary CTA
```tsx
<button className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 transform hover:-translate-y-0.5">
  Start Analyzing Free
</button>
```
**Tailwind**: `bg-primary text-primary-foreground rounded-lg shadow-lg`

#### Secondary Button
```tsx
<button className="px-8 py-4 bg-background border border-input text-foreground font-semibold rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors">
  View Demo
</button>
```
**Tailwind**: `border border-input hover:bg-accent`

### Cards
```tsx
<div className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow">
  {/* Content */}
</div>
```
**Tailwind**: `bg-card rounded-2xl border border-border`

### Navbar
- Fixed position: `fixed top-0 left-0 right-0 z-50`
- Backdrop blur: `bg-background/80 backdrop-blur-md`
- Border: `border-b border-border/40`

## Animations

### Framer Motion Patterns

#### Fade In Up
```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}
```

#### Stagger Children
```tsx
transition={{ delay: index * 0.1, duration: 0.5 }}
```

#### Scale on Hover
```tsx
whileHover={{ scale: 1.5 }}
```

#### Path Drawing (SVG)
```tsx
initial={{ pathLength: 0 }}
animate={{ pathLength: 1 }}
transition={{ duration: 2, ease: "easeInOut" }}
```

## Accessibility

### Focus States
- All interactive elements use `outline-ring/50` (defined in globals.css)
- Keyboard navigation supported on all buttons and links

### Color Contrast
- All text meets WCAG AA standards
- Primary button: White text on blue background (>7:1 ratio)
- Body text: Navy on light gray (>12:1 ratio)

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- `<nav>`, `<main>`, `<section>`, `<footer>` landmarks
- Alt text on all images/icons

## Responsive Breakpoints

- **Mobile**: Default (< 640px)
- **Tablet**: `md:` (≥ 768px)
- **Desktop**: `lg:` (≥ 1024px)

### Layout Patterns
- Hero: `flex-col lg:flex-row` (stacked → side-by-side)
- Feature grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Button group: `flex-col sm:flex-row`

## Effects

### Glassmorphism
```css
bg-background/80 backdrop-blur-md
```

### Gradient Text
```tsx
<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
  Reimagined.
</span>
```

### Grid Background
```tsx
<div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
```

### Blur Orbs
```tsx
<div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
```

## Dev Handoff Notes

### Assets Required
1. **Logo SVG**: Triangle prism icon (currently inline SVG)
2. **Social Icons**: Twitter, LinkedIn, GitHub (placeholders in footer)
3. **Favicon**: 16x16, 32x32, 180x180 (Apple touch icon)

### Integration Points
- `/login` route for authentication
- `#features`, `#solutions`, `#pricing` anchor links
- "Get Started" CTA → signup flow
- "View Demo" → demo video/interactive tour

### Performance
- All animations use `transform` and `opacity` (GPU-accelerated)
- Framer Motion lazy-loads with `whileInView` for scroll animations
- SVG icons inline to reduce HTTP requests

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS `oklch()` color space (fallback to RGB if needed)
- Backdrop filter supported in all modern browsers
