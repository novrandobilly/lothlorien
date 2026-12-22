@AGENTS.md

# Envien Studio

Company site of Envien Studio (https://envienstudio.com): free guides for putting AI to work in a business, plus a done-for-you service. The design is called "Kota Bisnis". The starting point is `../design-revamp/BRIEF.md`; where the homepage hero differs, the owner asked for it. Visual references are in `../design-revamp/reference/`. The repo is named `lothlorien`.

- `frontend/`: the entire site. Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4.
- `backend/`: a placeholder reserved for PocketBase. Nothing is implemented, and the site has no data layer.
- `design-revamp/`: brief, references, source assets and the Blender script of the city. The site does not import from it.

## Commands

Run from `frontend/`. The package manager is Yarn (`yarn.lock`).

- `yarn dev`: start the dev server
- `yarn build`: production build
- `yarn lint`: ESLint CLI with the native flat config
- `npx tsc --noEmit`: type check. Errors under `.next/` that name deleted routes are stale generated types: delete `.next/dev/types`.

There is no test suite.

## Routes

| Route | Code |
|---|---|
| `/` | `features/home` |
| `/guide/[slug]` | `features/guide`, content in `content/guides` |
| `/academy/strategic-ai-collaboration` and `/thankyou` | `features/academy`, the webinar "Kerja Bareng AI, Siapa Takut?" |

New pages go in `app/(site)/`, whose layout sets the fonts, colors and the `.site` class.

### The webinar is frozen

Don't change its look or its text. It predates the revamp, has its own fonts and literal colors, and sells through a Mayar link in `constants/batches.ts`. It shares only these with the rest: `app/layout.tsx`, `app/globals.css`, `constants/metadata.ts` (`DEFAULT_OG_IMAGE` and `siteViewport` are its own), `components/ui/EnvienLogo.tsx`, `lib/utils.ts` and `public/og-hero.png`. Report before changing any of them.

## Copy

- Indonesian only for now. The reader is "kamu". Say "guide", not "artikel".
- Text in `[square brackets]` is a placeholder that Envien fills in. Never invent guide content, testimonials, numbers or clients.
- A guide name is always `Claude + Tool`, rendered by `components/site/GuideName`, which adds the icons.
- Copy lives in `constants/`, typed `Localized<T>`. To add English, add `"en"` to `LOCALES` in `lib/locale.ts` and TypeScript lists what is missing. Build links with `localePath`.

## Adding a guide

1. Write `content/guides/<slug>.ts` in the shape of `claude-gmail.ts` (type `Guide`).
2. Add it to `guides` in `content/guides/index.ts`. The route follows from it.
3. Add its path to `constants/guides.ts`, so the homepage card shows "Baca guide ini".
4. Update its status in `features/home/features/city/constants/kota.json` and `guide-list/constants`.

## The city

`features/home/features/city` holds the panorama, the six bubbles, the car and the guide card. Positions in `kota.json` are fractions of the image. `--end` in `city.module.css` cuts off the empty street after the last building. `useDrive` moves the car by writing transforms straight to the DOM, and the city pans in CSS over the same duration. Animate only `transform` and `opacity`, and keep `prefers-reduced-motion` working.

The images are rendered from `../design-revamp/3d/kota.py`. To change a building, follow the README next to it. The day and night city must show the same buildings.

Each building stands for one tool: a post office for Gmail, a paint studio for Canva, a storage shed for Google Drive, a calendar for Google Calendar, a stack of books for Notion, a video studio for Zoom. No arrows at the sides of the city and no chevrons in the bubbles: the owner had them removed. The arrows to the next tool are in the guide card, small and at the bottom right of the hero.

The owner wants the whole hero, guide card included, visible without scrolling on a laptop. From `wide:` (1200px) the whole street fits the screen, so the city does not pan, and the hero text sits in its sky. Check 1440x813 and 1280x720 after any change here.

## Feature folder structure

The owner likes this structure, so follow it for all new work.

```
src/app/(site)/<route>/page.tsx  Thin route: renders one *PageFeature
src/features/home/
  index.tsx                      HomePageFeature: page shell and section order
  constants/                     Copy of the page itself
  features/
    city/                        One folder per page section (kebab-case)
      index.tsx                  CitySection: layout and composition
      constants/                 Copy, data and types, behind an index.ts barrel
      features/                  Components private to this section (PascalCase files)
```

- `index.tsx` composes, `constants/` holds data, each file in `features/` renders one thing.
- Components declare a small local `interface XProps` and receive only what they use.
- Put code in the narrowest scope that uses it. `components/site/` is for what several pages share.
- Relative imports inside a feature, `@/` outside it. Named exports, plus a default export in section and page `index.tsx` files.
- `"use client"` only where hooks or event handlers need it.

## Styling

Tailwind v4 is configured in `app/globals.css`; there is no `tailwind.config`.

- Colors: `ink`, `mint`, `mint-city` (matches the edge of the city image), `mint-soft`, `brand`, `sun`, `line`, `peach`, `mist`
- `heading` for Baloo 2 headings, `font-text` (Nunito) for the rest, `gutter` for the side padding of a page
- `desk:` (901px): below it every page is one column. `wide:` (1200px): homepage hero only.
- Rules for bare elements are scoped to `.site`, so they don't reach the webinar.
- 3D images use `unoptimized`: the `.webp` files are already small, and recompressing shifts the mint so it no longer matches the background.

## Housekeeping

`next dev` and `next build` rewrite `next-env.d.ts`, and `tsc` rewrites the tracked `tsconfig.tsbuildinfo`. Leave those changes out of commits unless asked.
