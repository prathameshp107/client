# PrismLab Landing Page - Developer Handoff

## Project Overview
Modern landing page for PrismLab, a scientific graphing and analysis tool targeting researchers and scientists. Built with Next.js 16, TypeScript, Tailwind CSS 4, and Framer Motion.

## 📁 File Structure

```
client/src/
├── app/
│   ├── page.tsx              # Main landing page
│   └── globals.css           # Global styles + design tokens
├── components/
│   ├── landing/
│   │   ├── Navbar.tsx        # Fixed navigation bar
│   │   ├── Hero.tsx          # Hero section with CTA
│   │   ├── InteractiveGraph.tsx  # Animated SVG graph
│   │   ├── Features.tsx      # Feature grid (6 cards)
│   │   └── Footer.tsx        # Footer with links
│   └── ui/
│       └── button.tsx        # Reusable button component (shadcn/ui)
└── DESIGN_SYSTEM.md          # Complete design system documentation
```

## 🎨 Design Principles

### Visual Identity
- **Scientific & Trustworthy**: Deep blue (#2E5AAC) and teal (#4DB8C4) palette
- **Minimal & Clean**: White space, subtle grid patterns, no clutter
- **Data-Focused**: Interactive graph as hero visual
- **Accessible**: WCAG AA compliant, semantic HTML

### Key Features
1. **Interactive Hero Graph**: Animated SVG line chart with data points
2. **Smooth Animations**: Framer Motion for micro-interactions
3. **Responsive Design**: Mobile-first, tablet, desktop breakpoints
4. **Glassmorphism**: Navbar with backdrop blur effect
5. **Clear CTAs**: "Start Analyzing Free" primary action throughout

## 🚀 Running Locally

```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:3000`

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 768px | Stacked layout, hamburger menu (to implement) |
| Tablet | 768px - 1024px | 2-column feature grid |
| Desktop | > 1024px | 3-column feature grid, side-by-side hero |

## 🎯 Interactive Elements

### Hero Section
- **Primary CTA**: "Start Analyzing Free" → `/signup` (to implement)
- **Secondary CTA**: "View Demo" → Demo modal/video (to implement)
- **Animated Graph**: Auto-plays on load, hover effects on data points

### Navigation
- **Anchor Links**: #features, #solutions, #pricing
- **Login Link**: `/login` route
- **Get Started**: Primary CTA button

### Features Section
- **6 Feature Cards**: Hover effects with icon color change
- **Icons**: Lucide React icons (BarChart3, Zap, FileCheck, etc.)

## 🎨 Color Palette (Tailwind Classes)

### Primary Colors
```css
bg-primary          /* Scientific Blue - oklch(0.45 0.15 240) */
bg-secondary        /* Light Teal - oklch(0.92 0.05 200) */
bg-background       /* Very light cool gray */
text-foreground     /* Deep navy text */
```

### Chart Colors
```css
bg-chart-1  /* Blue */
bg-chart-2  /* Teal */
bg-chart-3  /* Green */
bg-chart-4  /* Purple */
bg-chart-5  /* Orange */
```

## 🔧 Component API

### InteractiveGraph
```tsx
<InteractiveGraph />
```
- Self-contained animated SVG graph
- Generates random data points on mount
- Framer Motion path drawing animation
- Hover states on data points
- Floating tooltip with R² value

### Navbar
```tsx
<Navbar />
```
- Fixed position with backdrop blur
- Responsive (desktop nav, mobile to be implemented)
- Framer Motion slide-in animation

### Features
```tsx
<Features />
```
- Grid of 6 feature cards
- Stagger animation on scroll
- Hover effects with icon transitions

## 📋 TODO / Future Enhancements

### High Priority
- [ ] Mobile hamburger menu for Navbar
- [ ] Signup/Login page integration
- [ ] Demo video modal
- [ ] Pricing section (#pricing anchor)
- [ ] Solutions section (#solutions anchor)

### Medium Priority
- [ ] Social media icons in footer (Twitter, LinkedIn, GitHub)
- [ ] Newsletter signup form
- [ ] Testimonials section
- [ ] Logo animation on load
- [ ] Dark mode toggle

### Low Priority
- [ ] Analytics integration (Google Analytics, Plausible)
- [ ] A/B testing setup for CTAs
- [ ] SEO meta tags optimization
- [ ] Open Graph images
- [ ] Sitemap generation

## 🎬 Animations

All animations use Framer Motion for performance:

```tsx
// Fade in up (common pattern)
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}

// Stagger children
transition={{ delay: index * 0.1 }}

// SVG path drawing
initial={{ pathLength: 0 }}
animate={{ pathLength: 1 }}
```

## ♿ Accessibility

- ✅ Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<footer>`)
- ✅ Proper heading hierarchy (h1 → h2 → h3)
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus visible states
- ✅ Color contrast WCAG AA compliant
- ⚠️ Mobile menu needs ARIA attributes (when implemented)

## 🔗 External Dependencies

```json
{
  "framer-motion": "^12.23.25",    // Animations
  "lucide-react": "^0.555.0",      // Icons
  "tailwindcss": "^4",             // Styling
  "next": "16.0.6"                 // Framework
}
```

## 📊 Performance

- **First Contentful Paint**: < 1s (target)
- **Largest Contentful Paint**: < 2.5s (target)
- **Time to Interactive**: < 3s (target)

### Optimizations
- SVG icons inlined (no HTTP requests)
- Framer Motion lazy-loads with `whileInView`
- All animations use GPU-accelerated properties (`transform`, `opacity`)
- No external font loading (system fonts)

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note**: Uses `oklch()` color space. Fallback to RGB may be needed for older browsers.

## 📞 Integration Points

### Authentication
- `/login` → Login page
- `/signup` → Signup flow (triggered by "Get Started" CTAs)

### Content
- `#features` → Features section (implemented)
- `#solutions` → Solutions section (to implement)
- `#pricing` → Pricing section (to implement)

### Assets Needed
1. **Logo**: High-res SVG/PNG (currently using placeholder triangle)
2. **Favicon**: 16x16, 32x32, 180x180
3. **Social Icons**: Twitter, LinkedIn, GitHub SVGs
4. **Demo Video**: MP4/WebM for "View Demo" CTA
5. **OG Image**: 1200x630 for social sharing

## 🎓 Design System

See `DESIGN_SYSTEM.md` for complete documentation including:
- Color palette with Tailwind mappings
- Typography scale
- Spacing system
- Component patterns
- Animation recipes
- Accessibility guidelines

## 📝 Notes

- **CSS Warnings**: The `@custom-variant`, `@theme`, and `@apply` warnings in `globals.css` are expected with Tailwind CSS 4 and can be ignored.
- **Port Conflicts**: If port 3000 is in use, Next.js will automatically use 3001.
- **Hot Reload**: All components support hot module replacement for rapid development.

---

**Last Updated**: December 2, 2025  
**Version**: 1.0.0  
**Status**: Ready for development handoff
