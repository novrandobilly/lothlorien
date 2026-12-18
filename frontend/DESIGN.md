---
name: Envien Studio
description: One room that gets lighter as lost customers come back.
colors:
  ink: "#0e0b09"
  signal: "#e95e28"
  signal-hover: "#f2713d"
  night: "#0e0b09"
  ember: "#1a1310"
  dusk: "#2a201a"
  dawn: "#d8d3ce"
  morning: "#f3f1ef"
  day: "#ffffff"
typography:
  display:
    fontFamily: "Anek Latin, sans-serif"
    fontSize: "clamp(2.125rem, 5vw, 4rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  rupiah:
    fontFamily: "Anek Latin, sans-serif"
    fontSize: "clamp(2.75rem, 11.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 88"
  title:
    fontFamily: "Anek Latin, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
  body:
    fontFamily: "Anek Latin, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
components:
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-signal-hover:
    backgroundColor: "{colors.signal-hover}"
  button-solid-on-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.day}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
---

# Design System: Envien Studio

Covers the homepage, the demo, and the shared header and footer. The academy pages and the `/projects/*` case studies keep their own older look.

## Overview

**Creative North Star: "The Empty Chair"**

An owner is keeping a chair for someone who used to come. Every lost customer is one empty chair; every customer who returns fills one. The page starts in a dark room and each section stands on a lighter ground, so reading down the page feels like finding out what was hidden.

The tone is calm and plain. Type and empty space do the work; there are no decorative effects.

**Key Characteristics:**
- Dark to light, in one direction only
- One chair shape, drawn the same way everywhere
- Orange is rare and always means something
- Flat surfaces, hairline dividers, small corners

## Colors

Warm neutrals from near black to white, with one orange.

### Primary
- **Signal Orange** (#e95e28): a customer who came back, and the audit button. Text on it is always ink.

### Neutral
- **Ink** (#0e0b09): text on light grounds, and the darkest ground.
- **Night, Ember, Dusk, Dawn, Morning, Day**: the section grounds. Set `data-light` on a section; children read `--text`, `--soft`, `--line`, `--hover`, `--panel`, `--seat`, `--seat-empty`, `--solid` and `--on-solid` from `globals.css`.

### Named Rules
**The Earned Orange Rule.** Orange appears only on returned customers and the audit button. Never as small text on white (contrast 3.4:1).
**The One Way Light Rule.** A later section never stands on a darker ground than the one before it. The footer is the only step back.

## Typography

**Font:** Anek Latin, one variable family with a width axis. Applied with `brandFont.className`.

**Character:** the wide cut echoes the logo; the narrow cut keeps long rupiah amounts on one line.

### Hierarchy
- **Hero** (600, up to 7rem on wide screens, 0.94): the homepage headline only. Indonesian runs smaller because it is longer.
- **Display** (`display` utility): section and scene headings.
- **Rupiah** (`rupiah` utility): every amount of money, with tabular figures.
- **Title** (600, 1.25 to 1.5rem): names, questions, list headings.
- **Body** (400, 17 to 18px, 1.5): at most about 62 characters per line.

## Layout

Content sits in `max-w-7xl` with 20, 32 and 48px side padding. Sections use 80px vertical padding on phones and 128px on large screens. Phones come first; two columns start at `lg`.

The hero shows the whole photograph with text at the lower left on wide screens (`wide` variant: 56rem and at least 5:4). Below that, the picture sits above the text, and phones get a closer crop of the chair and table. Text never covers the chair or the table.

## Elevation & Depth

No shadows. Depth comes from the ground colour and from `--panel`, one step away from the ground.

## Shapes

4px corners on buttons and panels. Message bubbles use 16px with one square corner. Dividers are 1px in `--line`. Months without a purchase are dashed outlines, like the empty chairs.

## Components

### Buttons (`ActionButton`)
- **signal**: the audit button only, through `AuditCall`, which also says what happens after the tap.
- **solid**: the next step. Ink on light grounds, white on dark ones.
- **quiet**: underlined text for everything else.
- All are at least 52px high, press to 97% in 150ms, and show a 2px focus outline.

### Chair (`Seat`, `SeatPlan`, `ChairRow`)
Filled is a regular, outline is empty, orange is returned. Always hidden from screen readers or given one label; nearby text carries the meaning.

### Customer rows
Full-width rows with a hairline above, at least 64px high: name and habit on the left, rupiah on the right.

### Motion
Colour and chair fills take 500ms, interface feedback 150ms, with `--ease-out-strong`. Content is always rendered in its final state first; reduced motion removes the entrances and the count-up.

## Do's and Don'ts

### Do:
- **Do** label every demo figure as sample data.
- **Do** put amounts in the `rupiah` utility through `formatRupiah`.
- **Do** keep at least one chair empty when customers return. Not everyone does.

### Don't:
- **Don't** use the owl outside the logo and the painting in the hero photograph.
- **Don't** add glow, particles, robots, gradients on text, or stock photographs of people typing.
- **Don't** put a small label above a heading.
- **Don't** use em dashes in copy.
