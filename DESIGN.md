# Agri Mesh Design System

> Institutional design language derived from the public visual identity of the Fundação Shunji Nishimura de Tecnologia (FSNT) and adapted for the Agri Mesh applied-research project. AI agents must read this entire file before changing visual code.

## 1. Visual Theme & Atmosphere

Agri Mesh is an **institutional research website with an agricultural-technology character**. It must feel compatible with the FSNT ecosystem: welcoming, educational, credible and connected to the field. It is not a startup dashboard, a futuristic IoT control room or an agribusiness sales page.

The interface uses a bright, predominantly white canvas. White and pale gray keep the project approachable. FSNT Green anchors headings, navigation details, statistics and full-width chapter bands. FSNT Bright Green is reserved for small signals of activity. FSNT Orange is used sparingly for the highest-priority actions and attention markers.

Typography establishes the institutional tone. **Montserrat** carries titles and structured labels; **Open Sans** carries explanatory content. Headings are confident but conventional, paragraphs are comfortable to read, and the section order follows a familiar research-project website.

Decorative elements translate the project: connected nodes, radio rings, fields, leaves, sensor stations and data-flow diagrams. Geometry is clean and flat. Rounded corners are restrained. Shadows are quiet. Color blocks establish hierarchy more often than effects.

**Key characteristics:**

- White and pale-gray institutional canvas with broad green chapter bands.
- FSNT-derived green palette with clearly separated semantic roles.
- Orange restricted to primary calls to action and small directional markers.
- Montserrat headings paired with Open Sans body copy.
- Conventional institutional information architecture and generous whitespace.
- Project-specific field, sensor, radio and cloud motifs.
- 3px buttons, 4px information panels and minimal card rounding.
- Flat color blocks; no glassmorphism, neon, cinematic darkness or gradients.
- Clear, factual language suitable for education and research.

**Page rhythm:** White navigation → Pale hero → Green statistics → White overview → Pale objective cards → Green architecture → White technologies → Pale comparison → White timeline → Green result → White closing → Green footer.

## 2. Color Palette & Roles

**Source analyzed:** FSNT homepage (`https://fsnt.org.br`) and its public computed styles. Observed foundation colors include `rgb(57,132,20)`, `rgb(98,205,45)`, `rgb(255,159,16)`, white and pale gray.

### Primary

| Token | Hex | Functional role |
|---|---:|---|
| `--green` / FSNT Green | `#398414` | Primary identity, chapter bands, headings, active links and statistics |
| `--green-dark` | `#286510` | Hover states and darker green hierarchy |
| `--green-bright` | `#62CD2D` | Activity indicators, nodes and small highlights |
| `--green-soft` | `#EEF7E9` | Icon wells and subtle green grouping |

### Accent

| Token | Hex | Functional role |
|---|---:|---|
| `--orange` / FSNT Orange | `#FF9F10` | Primary filled CTA, short rules, arrows and status accents |

Orange is never a section background and never competes with green as a second primary color.

### Surfaces, text and lines

| Token | Hex | Functional role |
|---|---:|---|
| White | `#FFFFFF` | Main canvas, cards and navigation |
| `--surface` | `#FBFBFB` | Hero canvas and near-white separation |
| Pale Section | `#F7F7F5` | Alternating institutional sections |
| `--ink` | `#2F3033` | Headings and strong labels |
| `--body` | `#707070` | Paragraphs and descriptions |
| Soft Metadata | `#929292` | Eyebrows and auxiliary labels |
| `--line` | `#E6E8E4` | Dividers and quiet card boundaries |
| Text on Green | `#FFFFFF` | Primary copy on green bands |
| Soft Text on Green | `#DEF1D7` | Supporting copy on green bands |

### Color rules

- FSNT Green is the dominant identity signal.
- Bright Green only appears at small scale.
- Orange is limited to one primary action or a few tiny accents per viewport.
- Use solid colors; structural gradients are prohibited.
- Body text on light backgrounds remains gray, not green.
- Text on green backgrounds must preserve accessible contrast.

## 3. Typography Rules

### Font families

- **Display and headings:** `Montserrat, Arial, sans-serif`
- **Body and UI:** `Open Sans, Arial, sans-serif`
- **Fallback:** Arial or the operating-system sans-serif stack

### Hierarchy

| Role | Desktop | Mobile | Weight | Line height | Tracking |
|---|---:|---:|---:|---:|---:|
| Hero H1 | `clamp(48px,5.7vw,78px)` | `40-47px` | 700 | 1.03 | up to `-3.7px` |
| Section H2 | `clamp(36px,4.3vw,60px)` | `38px` | 700 | 1.12 | up to `-2.5px` |
| Green Chapter H2 | `clamp(44px,5vw,68px)` | `38-44px` | 700 | 1.02 | up to `-3px` |
| Card H3 | `16-20px` | `16-19px` | 600-700 | 1.35 | normal |
| Hero Lead | `17px` | `16px` | 400 | 1.75 | normal |
| Body | `15px` | `14-15px` | 400 | 1.75-1.8 | normal |
| Card Body | `11-13px` | `13px` | 400 | 1.55-1.7 | normal |
| Eyebrow | `10px` | `10px` | 800 | 1.2 | `2.1px` |
| Navigation | `13px` | hidden | 700 | 1.2 | normal |
| Button | `12px` | `12px` | 700 | 1.2 | normal |

### Principles

- Montserrat is used only for hierarchy and brand recognition.
- Open Sans is used for every paragraph, metadata item and explanation.
- One meaningful phrase may be green; never color every title line.
- Paragraphs should stay near 55-75 characters per line.
- No serif, script, condensed, monospace or novelty fonts.
- Uppercase is reserved for short eyebrows and metadata.

## 4. Component Stylings

### Global navigation

- White surface, 92px desktop height and 78px mobile height.
- Sticky top position with a 1px `#ECEEEB` bottom boundary.
- Desktop links: Open Sans 13/700 with a 2px animated green underline.
- Hide links below 1020px rather than crowding them.
- Right CTA: green outline, 3px radius; inverts to green on hover.

### Agri Mesh brand lockup

- Original leaf-and-radio symbol, never the FSNT trademark.
- “Agri” uses Green and “Mesh” uses Ink.
- `FATEC / FSNT` qualifier: 8px uppercase, 1.5px tracking.
- Orange appears only in the radio-status dot.

### Buttons

- Primary: Orange fill, white Open Sans 12/700 label, 3px radius, `14px 19px` padding.
- Secondary: white fill, 1px Green border, Green label and 3px radius.
- Primary hover: slightly darker Orange and `translateY(-2px)`.
- Secondary hover: Green fill with white text.
- Buttons are never pill shaped.

### Section label

- Open Sans 10/800 uppercase with 2.1px letter spacing.
- Green on light surfaces and white on green surfaces.
- Preceded by a 25 × 2px Orange rule.

### Objective card

- White surface on Pale Section.
- 4px Green top border, 27-31px padding and maximum 4px radius.
- Rest shadow: `0 8px 24px rgba(34,60,27,.06)`.
- Hover: `translateY(-5px)` and `0 16px 30px rgba(34,60,27,.10)`.
- Bright Green number, Montserrat title, Open Sans copy and Orange arrow.

### Statistics strip

- Full-width Green surface with four equal desktop columns.
- White Montserrat 34/700 numeral and compact uppercase descriptor.
- Thin translucent-white separators.

### Architecture flow

- Full-width Green chapter with a white five-step panel.
- Panel radius 4px; steps separated by 1px Pale Line.
- Green status point on a Soft Green circular well.
- Orange connectors between steps.
- Becomes a vertical stack below 1020px.

### Technology list

- Flat rows rather than cards.
- Pale Green compact label and text column.
- Rows separated by `1px solid #E6E8E4`.

### Comparison visual

- Solid FSNT Green field.
- White circular nodes, quiet shadows, white 2px links and subtle rings.
- No gradients, glow, glass or neon effects.

### Timeline

- Thin gray track with Green milestone points.
- Six desktop columns, three tablet, one or two mobile.
- Bright Green number, Montserrat title and Open Sans copy.

### Result chapter

- Main column Green; quote column Dark Green.
- White headline, Soft Text on Green paragraph and Orange check circles.
- Orange quote mark is the singular emphasis.

### Footer

- Solid Green with brand, project description and institution/location.
- White brand treatment and pale-green supporting copy.
- Centered single-column layout on mobile.

## 5. Layout Principles

### Spacing scale

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4px | Tight detail |
| `space-2` | 8px | Micro gap |
| `space-3` | 12px | Inline controls |
| `space-4` | 16px | Compact padding |
| `space-5` | 20px | Component separation |
| `space-6` | 28px | Standard card padding |
| `space-7` | 36px | Content group separation |
| `space-8` | 50px | Major internal separation |
| `space-9` | 75px | Chapter rhythm |
| `space-10` | 112px | Desktop section padding |

### Grid and containers

- Desktop outer gutter: 8vw for sections and 6vw for navigation.
- Maximum paragraph width: approximately 650px.
- Hero split: 53% content / 47% visual.
- Major two-column sections use 42/58, 50/50 or 58/42 by priority.
- Card grids: four columns desktop, two tablet, one mobile.
- Align major content to shared vertical guides.

### Whitespace and radius

Use 78-112px vertical section padding, background changes and alignment instead of excessive dividers. Radius scale is intentionally small: 3px buttons/tags, 4px cards/panels and 50% only for nodes. Large consumer-app rounding is outside the system.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Navigation | `0 1px 0 #ECEEEB` | Sticky header separation |
| Card | `0 8px 24px rgba(34,60,27,.06)` | Objective cards |
| Card hover | `0 16px 30px rgba(34,60,27,.10)` | Interactive feedback |
| Architecture | `0 18px 35px rgba(17,67,7,.18)` | White flow panel on Green |
| Sensor/node | `0 7px 18px rgba(41,85,20,.18)` | Field illustration |

Prefer quiet broad shadows. Elevation belongs only to foregrounded objects. Color-block contrast supplies most depth. Backdrop blur, glass, internal glow and 3D bevels are prohibited.

## 7. Do's and Don'ts

### Do

- Use the exact FSNT-derived Green and Orange values.
- Keep the page bright, open and educational.
- Use Montserrat for hierarchy and Open Sans for reading.
- Alternate white, pale-gray and solid-green chapters.
- Use sensors, radio waves, crops, nodes and data-flow motifs.
- Preserve conventional headings such as “Sobre”, “Objetivos” and “Etapas”.
- Maintain focus states, contrast and touch accessibility.
- Keep Agri Mesh visually dominant.
- Treat this file as the source of truth before changing CSS.

### Don't

- Do not copy the FSNT logo or imply this is the FSNT corporate website.
- Do not introduce dark cinematic, neon or cyberpunk styling.
- Do not use gradients, glassmorphism or glow.
- Do not use large rounded cards or pill buttons.
- Do not turn the site into a dashboard without a new requirement.
- Do not use unrelated stock imagery.
- Do not include material lists, prices, purchase links or academic subject names.
- Do not make unsupported marketing claims.
- Do not allow Orange to compete with Green.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key changes |
|---|---:|---|
| Compact | `<430px` | 40px hero title, one-column statistics and timeline |
| Mobile | `430-699px` | Stacked hero, two-column statistics, one-column cards |
| Tablet | `700-1019px` | Hidden nav, stacked hero, 2-up cards, 3-up timeline |
| Desktop | `1020px+` | Full nav, split hero, 4-up objectives, horizontal flow |

### Interaction and collapse

- Mobile targets should be at least 44px high.
- Hover effects cannot contain essential information.
- Disable smooth scrolling under `prefers-reduced-motion`.
- Hero visual moves below content.
- Two-column copy becomes one column.
- Architecture flow becomes a vertical ordered list.
- Result and footer stack vertically.
- Decorative nodes scale without overlapping text.
- The social card remains 1.91:1 and is not an in-page hero replacement.

## 9. Agent Prompt Guide

### Quick reference

- Primary identity: `#398414`
- Hover/dark hierarchy: `#286510`
- Activity signal: `#62CD2D`
- Primary CTA: `#FF9F10`
- Heading: `#2F3033`
- Body: `#707070`
- Pale section: `#F7F7F5`
- Soft green: `#EEF7E9`
- Heading font: Montserrat
- Body font: Open Sans
- Button radius: 3px
- Panel radius: 4px
- Desktop section padding: 112px / 8vw

### Example prompts

1. “Create an institutional Agri Mesh hero with a 53/47 split, `#FBFBFB` surface, Montserrat headline with ‘Agri Mesh’ in `#398414`, Open Sans lead copy, Orange square-soft CTA and a flat agricultural sensor illustration. No gradients.”
2. “Create a white objective card on `#F7F7F5` with a 4px Green top border, 31px padding, 4px maximum radius, quiet shadow, Bright Green number and Orange arrow.”
3. “Build a `#398414` chapter with white Montserrat heading, `#DEF1D7` copy and a white institutional panel. Orange is limited to rules and connectors.”
4. “Create five white architecture steps with Pale Line separators, Soft Green status wells and Orange circular chevrons. Stack vertically below 1020px.”
5. “Create a six-step timeline with pale-gray track, Green points, Bright Green numbers and compact Open Sans descriptions.”
6. “Create a solid `#2D7213` footer with white Agri Mesh brand, pale-green description and FATEC/FSNT metadata.”

### Iteration guide

1. Read this file completely before visual edits.
2. Identify the affected component or rule.
3. Reuse tokens instead of inventing near-duplicate values.
4. Verify that Orange remains limited and Green dominant.
5. Check desktop and mobile collapse behavior.
6. Preserve the content guardrails.
7. Run the production build.

### Known gaps

- FSNT public styles may change; these rules record the identity observed for this build.
- The Agri Mesh symbol is project-specific and not an official registered logo.
- No formal FSNT motion specification was available; accessible defaults are used.
- Future dashboards require an extension of this design system.
