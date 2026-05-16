# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

No test suite is configured.

## Architecture

**Next.js 14 App Router** dental clinic website in Slovak (sk-SK). All UI text and metadata is in Slovak.

### Component model

- **Server Components** (default): all page files under `src/app/*/page.tsx`
- **Client Components** (`'use client'`): `Navbar.tsx` (scroll/mobile state), `BookingForm.tsx` (multi-step form), and the contact form in `src/app/kontakt/page.tsx`

### Routes

| Path | File | Purpose |
|------|------|---------|
| `/` | `src/app/page.tsx` | Home — hero, services, testimonials, stats |
| `/o-nas` | `src/app/o-nas/page.tsx` | About — team, certifications, values |
| `/sluzby` | `src/app/sluzby/page.tsx` | Services — detailed cards with pricing |
| `/cennik` | `src/app/cennik/page.tsx` | Pricing — categorized, payment methods |
| `/objednanie` | `src/app/objednanie/page.tsx` | Booking — hosts `<BookingForm />` |
| `/kontakt` | `src/app/kontakt/page.tsx` | Contact — form + opening hours |

Global layout (`src/app/layout.tsx`) wraps every page with `<Navbar>` and `<Footer>`.

### Styling

Tailwind CSS with custom theme in `tailwind.config.ts`:
- **Primary**: sky-blue `#0284c7`
- **Secondary**: teal `#0d9488`
- Custom animations: `fade-in`, `slide-up`, `slide-in-right`, `pulse-ring` — defined in `globals.css` and exposed as Tailwind utilities

Path alias `@/*` resolves to `src/*`.

### Known stubs

Both the booking form (`BookingForm.tsx`) and the contact form (`kontakt/page.tsx`) currently log to the console on submit. Both have `// TODO: Replace with actual API call` comments marking where backend integration is needed.
