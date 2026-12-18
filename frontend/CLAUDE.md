@AGENTS.md

# Envien Studio

Company site of Envien Studio (https://envienstudio.com), a solo-run studio that helps business owners win back customers who quietly stopped buying. The site is copy- and design-driven, and it is mostly static content. Read `PRODUCT.md` before changing copy and `DESIGN.md` before changing the look. The repo is named `lothlorien`.

- `frontend/`: the entire site. Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4.
- `backend/`: a placeholder reserved for PocketBase. Nothing is implemented, and the site has no data layer.

## Commands

Run from `frontend/`. The package manager is Yarn (`yarn.lock`).

- `yarn dev`: start the dev server
- `yarn build`: production build
- `yarn lint`: ESLint CLI with the native flat config
- `npx tsc --noEmit`: type check. Errors under `.next/` that name deleted routes are stale generated types. Only errors in `src/` matter.

There is no test suite.

## Feature folder structure

The owner likes this structure, so follow it for all new work. `src/features/home` is the reference implementation.

```
src/app/<route>/page.tsx         Thin route: renders one *PageFeature and nothing else
src/features/home/
  index.tsx                      HomePageFeature: page shell and section order only
  features/
    how-it-works/                One folder per page section (kebab-case)
      index.tsx                  HowItWorksSection: layout and composition
      constants/
        index.ts                 Barrel: export * from "./how-it-works"
        how-it-works.ts          Content in both languages and its types
      features/                  Components private to this section (PascalCase files)
        StepItem.tsx
  components/                    Shared by sections of this page
```

The same shape applies at every depth: a feature is a folder with an `index.tsx`, optional `constants/`, and a `features/` folder for its children.

### How the structure maps to SOLID

- **Single responsibility**: `index.tsx` lays out and composes. `constants/` holds copy, data, and types. Each file in `features/` renders one thing. Page shells only decide section order.
- **Open/closed**: sections take a `locale` and read their copy from constants. Change content by editing data, not JSX.
- **Interface segregation**: components declare a small local `interface XProps` and receive only what they use, such as `step` or `title`/`items`.
- **Dependency direction**: parents import children, and children receive data through props. Leaves import types from `../constants`, not the section's data.

### Rules for new code

- Add a section by creating `features/home/features/<name>/` in the shape above, then placing it in `features/home/index.tsx`.
- Keep user-facing copy in `constants/`, not inline in JSX, and always in both languages as `Localized<T>`.
- Sections write their own heading with the `display` utility rather than a shared header component.
- Put code in the narrowest scope that uses it: the section's `features/`, then the section's `components/`, then `src/components/` only when used across pages.
- Use relative imports inside a feature and `@/` for anything outside it.
- Use named exports. Section and page `index.tsx` files also add a default export, and `app/` routes import the named one.
- Add `"use client"` only to files that use hooks or event handlers, as far down the tree as possible. Sections are server components by default.

### Known departures from the pattern

Don't copy these into new code.

- `features/projects/bagels` imports `BagelIcon` from `features/home/icons`.
- `src/constants/index.ts` re-exports feature constants but has no consumers. Import from the feature's own `constants/`.

## Languages

English is the default (`/`), Indonesian lives under `/id`. Build links with `localePath(locale, path)` from `lib/i18n.ts`. Indonesian copy addresses the reader as "Anda".

## Retention sample data

`components/retention/` holds the sample businesses (tennis court and supplier), the lost-value formulas and the chair components. `lost-value.ts` is the only place that computes amounts, including the calculator's estimates. The old four-scene demo at `/demo` and the homepage sections between the hero and how-it-works (familiar-day, lost-value, first-clients, FAQ) were removed; they live in commit `86fac78` if one is needed again.

## Deliverables page

`features/deliverables` is at `/deliverables` and `/id/deliverables`, linked from the header as "Lost customer check". It shows what a client gets, one piece at a time.

- `lost-customer-check`: the owner picks an Excel or CSV file, and `read-file.ts` reads it in the browser (`read-excel-file`, `papaparse`, both loaded on demand). The file is never sent to a server, and the page says so at the top. Columns are guessed from header words and the owner can correct them. Messy rows are skipped, not fatal. `analyzePurchases` in `lost-value.ts` applies the spec v1 rhythm rules (median gap, late at 1.5, lost above 3, counted up to the newest date in the file). The WhatsApp message carries totals only, never customer names.
- `calculator`: the fallback for owners without a file, with two numbers and two plain choices.
- The owner picks the return share; never suggest a return rate.

## Other routes

`features/projects/{kickserve,bagels,online-assessment}` use the same shape for the `/projects/*` case studies. Each has a `*PageFeature` that renders `Header`, `Footer`, and its content. They link back to `/#work` and `/#products`, which are ids in the footer. Shared types are in `features/projects/types.ts`.

## Shared code

- `components/ui/`: `ActionButton` (homepage; variants `signal`, `solid`, `quiet`), `Button` (renders a `Link` when given `href`; variants `primary`, `secondary`, `outline`, `dark`, `ghost`), `Modal`, `Toast`, `EnvienLogo`
- `components/AuditCall.tsx`: the one call to action, the free audit in WhatsApp
- `components/retention/`: sample businesses, lost-value formulas, chairs, and the lost-customers scene (unused for now)
- `constants/contact.ts` and `constants/navigation.ts`: WhatsApp, social links, header and footer copy
- `context/`: `useToast` and `useModal`, mounted through `components/providers/AppProviders.tsx`
- `lib/utils.ts`: `cn()` (`clsx` + `tailwind-merge`)
- `lib/analytics.ts`: `trackEvent()` for GA4. It has no callers yet.
- `constants/metadata.ts`: site URL, SEO metadata, JSON-LD

## Styling

Tailwind v4 is configured in CSS (`app/globals.css`); there is no `tailwind.config`. Styles are utility classes in JSX, and the homepage uses the tokens below. The case studies and academy predate them and use literal values.

- `bg-signal` (`#E95E28`) only for returned customers and the audit button, with `text-ink` on it
- `data-light="night|ember|dusk|dawn|morning|day"` on a section sets its ground. Children use `text-(--soft)`, `border-(--line)`, `bg-(--panel)` and so on
- `display` for headings, `rupiah` for amounts of money, `wide:` for the full hero layout
- `brandFont.className` (Anek Latin) on the page shell

Case studies only:

- Accent: `#f26522`, hover `#e05616`
- Neutrals: the `stone` scale
- Section backgrounds: `#fafaf9` (light), `#f4f3ee` (warm), `bg-stone-950` (dark)
- Fonts: Plus Jakarta Sans (`font-sans`) for most text, Cormorant Garamond (`font-serif`, italic) for accents such as service numbers

Everywhere:

- Section skeleton: `<section data-light="...">` wrapping `mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32`
- Layouts are mobile-first.
- Icons come from `lucide-react`. Custom ones live in `features/home/icons.tsx`.
- Remote images must be allowed in `next.config.ts`. Only `images.unsplash.com` is today.

## Parked code

Commented-out or unmounted code here is intentional, so don't remove it as cleanup.

- `features/home/features/digital-storefront`: kept for a future multi-product showcase
- `features/home/features/hero-section`: the previous hero, unmounted. Its commented-out variants are copy experiments. The live hero is `empty-chair-hero`
- `hero-section/features/VisualCard.tsx` and `constants/visual-cards.tsx`: currently unused by the hero

## Housekeeping

`next dev` rewrites `next-env.d.ts` to point at `.next/dev/types`, and `tsc` rewrites the tracked `tsconfig.tsbuildinfo`. Leave those changes out of commits unless asked.
