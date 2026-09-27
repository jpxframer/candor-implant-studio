# Candor Implant Studio — Project Memory

> Living handoff doc. **Update the Progress table and Decisions log every time a section lands**, so any future session can resume cold without re-deriving context.

Last updated: 2026-09-27 — hero load-in animation (content rises in a cascade,
header drops in), and the "How it works" arrows switch between the green and
light Figma styles by position.

---

## 1. What this is

A Next.js implementation of the Candor Implant Studio homepage, built **section by section** from Figma.

**Repo:** [jpxframer/candor-implant-studio](https://github.com/jpxframer/candor-implant-studio) (private) — `origin/main`.

**Figma file:** `zEHncAe8dPZs05KrI5fCVR`
[Teraleads Assessment — Candor Homepage (Promise James Personal Copy)](https://www.figma.com/design/zEHncAe8dPZs05KrI5fCVR/Teraleads-Assessment--Candor-Homepage--Promise-James-Personal-COpy-)

| Frame | Node ID | Size |
| --- | --- | --- |
| Desktop page | `22805:230` | 1440 wide |
| Mobile page | `22805:588` | 390 wide |
| Hero (desktop) | `22805:231` | 1440 × 1313 |
| Hero (mobile) | `22805:589` | 390 × 1026 |
| Sticky "Call Us" CTA | `22822:715` | 136 × 53 |
| Surgeon eyebrow (mobile, respaced) | `22805:772` | — |

Pull a node with the Figma MCP: `get_design_context` with the file key + node ID. **Load the `figma-design-to-code` guidance first** (`skill://figma/figma-design-to-code/SKILL.md` via the MCP resource) — the tool requires it.

---

## 2. Stack

| Thing | Choice |
| --- | --- |
| Framework | Next.js 16.3.6, App Router, Turbopack |
| React | 19.2.8 |
| Language | TypeScript, `@/*` → `src/*` |
| Styling | Tailwind v4 (CSS-first `@theme`, no `tailwind.config`) |
| Fonts | `next/font/google` — Manrope (400/500/600), Instrument Serif (400 italic), Inter (600, `font-tag`, Before/After chips only) |
| Class helper | local `cn()` in `src/lib/utils.ts` (no clsx dependency) |

```
src/
  app/
    layout.tsx        # fonts + metadata
    globals.css       # ALL design tokens live here
    page.tsx          # section composition
  components/
    site-header.tsx
    hero.tsx
    straight-answers.tsx
    testimonials.tsx
    how-it-works.tsx     # step carousel (client)
    pricing.tsx          # included-items accordion (client)
    surgeon.tsx
    candidate-quiz.tsx   # 3-question quiz → result form (client)
    faq.tsx              # question accordion (client)
    site-footer.tsx
    sticky-call.tsx      # floating tel: CTA, mobile + tablet only
    ui/button.tsx        # primary | secondary; renders <a> when given href
    ui/before-after.tsx  # draggable comparison slider (client)
  lib/utils.ts        # cn()
public/
  images/  hero.png (1024²), avatar-1..3.png
  images/testimonials/  {robert,linda,denise}-{before,after}.png,
                        {robert,denise}-video.png, linda-avatar.png  (all 1024²)
  images/how/  step-1..4.png  (all 1024²)
  images/pricing/  included-1.png (1024², from Figma), aftercare.jpg (stock)
  images/surgeon/  dr-elena-marsh.png (1024²)
  icons/   logo-mark.svg, menu.svg, close.svg, rating-star.svg,
           drag-handle.svg, play-circle.svg, arrow-left.svg, arrow-right.svg,
           arrow-left-inverse.svg, arrow-right-muted.svg (recolours),
           chevron-down.svg, phone.svg
```

**Third-party image.** `images/pricing/aftercare.jpg` is the only asset not from
Figma or the client: Pexels photo **5335300** by **Moe Magners**, used under the
[Pexels licence](https://www.pexels.com/license/) (free for commercial use,
attribution not required). Everything else came from the Figma file.

`close.svg` is the one asset **not** exported from Figma — the file exposes no
close icon, so it was drawn to match `menu.svg` exactly (white, 1.5 stroke,
round caps, 24px box). Swap it if a real one turns up in the design system.

---

## 3. Design tokens — `src/app/globals.css`

Everything lives in one `@theme` block. **Never hardcode a hex or a font size in a component** — add the token here instead.

**Colors**

| Token | Hex | Figma name |
| --- | --- | --- |
| `forest-900` | `#16291F` | primitives/forest-900 (button fill) |
| `forest-800` / `accent` | `#1F3A2E` | semantic/text/accent |
| `forest-700` | `#2A4A3B` | "Implant Studio" wordmark |
| `ink-900` | `#151816` | display headline |
| `stone-500` / `secondary` | `#6B6F6C` | semantic/text/secondary |
| `stone-300` | `#DEE1DA` | video-card durations on dark |
| `bone-100` | `#EFEEE9` | pricing accordion divider (desktop) |
| `bone-50` / `page` / `on-primary` | `#FAF9F6` | semantic/background/page |
| `line` | `#E4E4E0` | semantic/border/default |

**Type scale** — for breakpoint pairs, the bare name is Mobile and `-lg` is Desktop, applied as `text-display lg:text-display-lg`. See the naming rule below the table.

| Token | Size / line-height / tracking |
| --- | --- |
| `display` → `display-lg` | 48/52/−1.68px → 96/100/−4.32px |
| `display-italic` → `-lg` | 53/52/−0.53px → 106/100/−1.06px |
| `numeral` → `numeral-lg` | 64/64/−2.56px → 120/120/−6px (the 01/04 counter) |
| `heading` → `heading-lg` | 34/40/−0.85px → 56/60/−1.96px |
| `statement` → `statement-lg` | 26/34/−0.39px → 40/52/−1px |
| `signature` → `signature-lg` | 26/26/−0.26px → 40/40/−0.4px (Instrument Serif italic) |
| `title` → `title-lg` | 18/26/−0.18px → 20/28/−0.3px |
| `body` → `body-lg` | 17/27 → 18/29 |
| `body-sm` → `body-sm-lg` | 15/24 → 16/26 |
| `label` → `label-lg` | 13/18 → 14/20 |
| `lead` | 20/32 — Figma "Body Large", standalone |
| `button` / `caption` / `tag` | 16/20 · 14/20 · 12 — standalone |

> **Careful:** the hero paragraph and "640 Google Reviews" use `text-body-lg` (18/29) at *both* breakpoints — the hero's mobile frame specifies Desktop/Body, not Mobile/Body. Don't "fix" that to `text-body`.

> **Naming rule:** `-lg` *always* means "the Desktop half of a breakpoint pair", used as `text-foo lg:text-foo-lg` — no exceptions. A style that isn't half of a pair gets a name that can't be mistaken for one, which is why Figma's "Body Large" is **`lead`**. Naming it `body-lg` would have collided with the Desktop/Body token, and `body-large` sat too close to both.

> **Figma letter-spacing is a percentage of font size**, not px. Figma shows `-4.5` for Desktop/Display; that means −4.5% of 96px = **−4.32px**. Always resolve the percentage before putting it in a token.

---

## 4. Layout system

- Page container: `mx-auto w-full max-w-[1440px] px-5 lg:px-[72px]` (mobile gutter 20, desktop 72 — straight from the frames).
- **The header is `fixed`** and content scrolls under it. Its height is a token — `--spacing-header: 75px` / `--spacing-header-lg: 83px` — so `<main>` offsets itself with `pt-header lg:pt-header-lg` and the mobile overlay anchors with `top-header`. Change the header's padding and you **must** change these tokens. Verified: header measures exactly 75 / 83, putting the `h1` at y=123 (mobile) and y=155 (desktop), matching the frames.
- The header carries `bg-page`; it must stay opaque or content shows through while scrolling under it.

**Mobile nav** (`site-header.tsx`, a client component). The hamburger toggles a
`fixed top-header bottom-0` overlay filled with `bg-page`, so it covers the page
rather than pushing it down. While open it swaps the icon to `close.svg`, locks
`document.body.style.overflow`, closes on Escape, on link click, and on resize
past `lg` (otherwise it would be stuck open on desktop). It is conditionally
rendered rather than toggled with `[hidden]` — see gotcha #1 about display
conflicts.
- Breakpoints: **`lg` (1024px)** is the frame boundary — below it = mobile frame,
  at/above = desktop frame. **`md` (768px)** is a *tablet* refinement only: there
  is no tablet frame, so it never introduces new design, it just lets a tablet
  take the desktop treatment early where the mobile one wastes the width. What
  moves to `md`, and nothing else:
  - hero CTA row and the pricing CTA size to their content instead of filling
  - hero pills flatten to the single desktop row (`md:flex`, 19px gap, 48px inset)
  - straight-answers stat cards go 3-up, footer contact columns go 3-up
  - quiz option cards go 2-up (4-up still waits for `lg`), and the booking form
    puts its two fields and the submit button on one row
  **The nav deliberately stays mobile until `lg`** — the hamburger and overlay
  are the one thing that is consistent across phone and tablet. The sticky
  "Call Us" CTA stays through tablet too.
- Vertical rhythm uses `mt-*` rather than parent `gap-*`, because the gaps differ per breakpoint (e.g. rating sits 24px below buttons on mobile but 50px on desktop).

**Hero spacing (measured from the frames)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding top | 48 | 72 |
| Headline ↔ subhead | 16 | 24 |
| Subhead ↔ buttons | 24 | 24 |
| Buttons ↔ rating | 24 | 50 |
| Rating ↔ image card | 24 | 50 |
| Section padding bottom | 56 | 48 |

**Hero image card.** Aspect ratio `350/309` → `lg:1296/620`. The source is a square 1024×1024 PNG and each breakpoint crops it differently, so the `<img>` is absolutely positioned with the exact Figma percentages rather than a plain `object-cover`:

```
top-[-54.88%] left-[-55.61%] h-[230.95%] w-[201.26%]   /* mobile: ~2× zoom onto the face */
lg:top-[-42.64%] lg:left-0 lg:h-[209.03%] lg:w-full    /* desktop: wider room shot */
```

**Hero load-in animation.** On load the header drops in (`animate-drop`, 700ms)
while the hero content rises into place (`animate-rise`, 900ms, fade + 24px
lift) in a top-to-bottom cascade, 100ms apart: headline line 1 → line 2 →
subhead → CTA row → social proof → image card (500ms, 48px lift) → the three
pills (800 / 880 / 960ms, 16px lift). Both are `@utility` classes in
`globals.css` with `--ease-smooth` (ease-out-quint), and are CSS-only, so they
play from the server-rendered HTML with no JS or hydration wait.
- Stagger with the `--rise-delay` / `--rise-distance` variables, **not**
  `[animation-delay:…]`: a longhand utility can lose a source-order fight
  with the `animation` shorthand (same trap as gotchas #1 and #12).
- Fill mode is **`backwards`, never `both`**. A lasting `transform` on
  `<header>` would make it the containing block for the `fixed` mobile nav
  overlay inside it. Verified: after load the header's transform is `none`
  and the overlay still sits at y=75 filling the viewport.
- **It plays on every device, including ones set to reduced motion** —
  Promise's call on 2026-09-27. It was first gated behind `motion-safe:`, but
  many devices report reduced motion without the owner knowing (Windows
  "Animation effects" off, iOS Reduce Motion, Android battery saver), so the
  animation simply didn't appear for a lot of visitors. Don't re-add
  `motion-safe:`. (Smooth anchor scrolling is still reduced-motion gated.)

Pills use `grid grid-cols-2 … lg:flex` — grid gives the mobile 2-then-1 layout with the third pill hugging via `justify-self-start`, and `lg:flex` flattens it to a single row.

**Straight answers spacing (§`straight-answers.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding (top = bottom) | 25 | 75 |
| Eyebrow ↔ statement | 24 (stacked) | 228 (side by side) |
| Statement ↔ stat cards | 26 | 75 |
| Between stat cards | 16 | 24 |
| Card padding | 16 | 16 |

**Testimonials spacing (§`testimonials.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding (top = bottom) | 25 | 75 |
| Eyebrow ↔ heading | 24 | 24 |
| Heading ↔ intro copy | 16 (stacked) | 43 (side by side) |
| Heading block ↔ comparisons | 34 | 50 |
| Comparisons ↔ video row | 24 | 50 |
| Comparison image ↔ caption | 8 | 16 |

- **Mobile shows only the first comparison** (Robert). That is what the mobile frame contains; the other two carry `hidden lg:block`. Flip by deleting that class.
- Both rows are **CSS Grid**, so the video cards land on the same 416px columns as the comparisons above — see gotcha #9 for why flex was wrong here.
- The comparison images are drawn at 416px inside the 350px mobile box, i.e. a 1.1886× crop. `before-after.tsx` reproduces it with `scale-[1.1886] lg:scale-100`, which means the crop **snaps** at the `lg` breakpoint. If that jump is unwanted, delete `MOBILE_ZOOM` and the images become a plain `object-cover` at every width.

**How it works spacing (§`how-it-works.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding (top = bottom) | 25 | 75 |
| Copy block ↔ arrows | 16 | 24 |
| Heading block ↔ numeral block | 50 | 100 |
| Eyebrow ↔ heading, numeral ↔ step title | 16 | 24 |
| Step title ↔ step body | 8 | 8 |
| Left column ↔ image track | 24 | 24 |

- Left column is `lg:w-[526px] lg:shrink-0`; the heading alone is capped at `lg:w-[384px]` so it wraps to two lines as in the frame. The track is `lg:flex-1` with `overflow-hidden`, giving 746px at 1440 — exactly the frame's clip, so slide 2 peeks in by 274px.
- Slides are `w-full` (mobile) / `lg:w-[448px]`, aspect `1/1` → `lg:448/630`. Step distance is **measured at runtime** (slide width + computed `column-gap`) via a `ResizeObserver`, because it differs per breakpoint: 366 mobile, 472 desktop.
- Controls: arrows plus a 40px pointer-swipe threshold on the track. **Arrow
  state is expressed by style, not opacity:** a button that can move is the
  green `22805:404` style (forest-900, white/40 border, light glyph — its drop
  shadow was removed in Figma on 2026-09-27);
  one at the end of the track is disabled and takes the light `22805:402` style
  (page fill, `border-line`, stone-500 glyph). So 01/04 is light ← / green →,
  02–03 are both green, 04/04 is green ← / light →. Each direction keeps its own
  Figma glyph (left "sharp", right "round"); `arrow-left-inverse.svg` and
  `arrow-right-muted.svg` are stroke-only recolours of the exported pair, since
  the file only exports each glyph in one colour. `go()` takes a **delta and uses a functional `setIndex`** — taking an absolute value read from `index` meant several clicks in one tick all read the same stale index.
- **Only step 1's copy is in the Figma frame.** Steps 2–4 ("Your treatment plan", "Surgery day", "Your final teeth") were supplied by Promise and live in the `STEPS` array.

**Pricing spacing (§`pricing.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding | 25 top / 20 bottom | 75 top = bottom |
| Heading block ↔ price block | 50 | 100 |
| Price ↔ financing line, item ↔ item | 16 | 16 / 24 |
| Accordion header ↔ body | 8 | 16 |
| Body ↔ image | 16 | 16 |

- Left column `lg:w-[526px]`, list `lg:w-[746px]`, both `shrink-0`. Open item is 454 (desktop) / 423 (mobile) tall; collapsed rows 73 / 74.
- **The item chrome flips at the breakpoint:** mobile items are bordered, rounded cards (`border-line`); desktop items drop the outline for a single bottom rule in `bone-100`. Written as `rounded-lg border border-line … lg:rounded-none lg:border-0 lg:border-b lg:border-bone-100`.
- One item open at a time; clicking the open one closes it (`setOpenIndex(-1)`). Panels are **conditionally rendered**, not hidden, so collapsed content is never focusable and its image is never fetched.

**Where the pricing images came from.** The frame ships only item 1's photo. Rather than fill items 2–5 with stock, items 2–4 **reuse the "How it works" photography** — the two sections describe the same journey, so the same stage genuinely wants the same picture, and it keeps the warm, consistent grading. Clinical dental stock (teal scrubs, gloved hands in open mouths) was tried first and looked badly wrong beside the brand's calm, patient-facing imagery. Only *aftercare* needed something new. If you ever want items 2–4 to be distinct photos, they're one-line swaps in the `INCLUDED` array.

**Surgeon spacing (§`surgeon.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding (top = bottom) | 25 | 75 |
| Between the three blocks | 24 | — |
| Portrait ↔ copy column | — | 32 |
| Copy ↔ credentials | 24 | 50 |
| Eyebrow ↔ name, name ↔ quote | 16 | 24 |
| Between credential rows | 16 | 16 |

- **The photo changes position in the reading order**: mobile runs copy → portrait → credentials, desktop puts the portrait in its own left column beside both. Done with **one grid and `order-*` / explicit placement**, not duplicated markup: the portrait is `order-2 … lg:col-start-1 lg:row-span-2`, copy `order-1 … lg:col-start-2 lg:row-start-1`, credentials `order-3 … lg:col-start-2 lg:row-start-2`. Track: `lg:grid-cols-[520px_1fr]`.
- Portrait is `aspect-square` on mobile, `lg:aspect-[520/587]` on desktop.
- **Exception worth knowing:** this section's eyebrow uses the *desktop* title
  size at **both** breakpoints (`text-title-lg`), unlike sections 01–04 which
  step down to `text-title` on mobile. That is still what the mobile frame
  specifies — don't "normalise" it. The **gap**, however, was respaced by Promise
  on 2026-09-27 (`22805:772`) to match the rest: it is now `gap-[2px] lg:gap-2`
  like every other eyebrow. Only the type size remains exceptional.

**Candidate quiz spacing (§`candidate-quiz.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding (top = bottom) | 25 | 75 |
| Header block ↔ question block | 24 | 50 |
| Eyebrow row ↔ progress bar | 16 | 24 |
| Eyebrow ↔ "Question N of 3" | 16 (stacked) | — (row, space-between) |
| Prompt ↔ option cards | 24 | 50 |
| Between option cards | 16 | 24 |

- **Only question 1 was designed**, for both breakpoints. Questions 2–3, the result, the form and the confirmation were built from Promise's copy in the same system. Progress line, header row and card styling all come from the frame.
- **Option cards use `justify-between` + `min-h`,** not the frame's literal `gap-100` / `gap-50`. With `min-h-[128px] lg:min-h-[182px]` and 16px padding the computed gap works out to exactly 50 / 100, so question 1 is pixel-identical, and every card holds the same height regardless of caption length.
- All twelve options carry a caption (Promise supplied the copy for questions 2–3). **Question 1's captions are capitalised** — "Full or partial" — whereas the frame renders them lowercase. Promise's copy was followed so all twelve read alike; revert the four in question 1 if the frame's lowercase was deliberate.
- **The submit button sits inline with the two fields on desktop** (`lg:grid-cols-[1fr_1fr_auto]`). A `lg`-only `&nbsp;` spacer above it mirrors a field's label + gap so the button aligns with the *inputs* rather than their labels, and `lg:flex-1` then matches their height exactly — all three measure 55px with a shared top and bottom edge. Nothing is hardcoded, so it survives a type-scale change.
- **The form row spans the full 1296 container** (no `max-w`), so the two fields stretch to 535px each while the `auto` track keeps the CTA at its natural width. The result heading and body above it **keep `lg:max-w-[746px]`** — body copy set across the full 1296 would be an unreadable measure. This full-width treatment is deliberate for this section only.
- Selecting an option auto-advances after 280ms so the selected state is visible. A **Back** link (questions 2+ and the form) and **Start over** (confirmation) are additions — the frame has no back affordance, but a quiz with no way back is a trap.
- **Progress fill is computed** as `N / 3`. The frame's own fills don't map to a clean fraction and disagree with each other (383/1296 = 29.6% desktop vs 127/350 = 36.3% mobile for the same question 1), so they look hand-placed.
- In the frame, question 1's *first card* is drawn selected — that is the design showing the selected state, not a default. Nothing is selected on load.
- **Open question:** the written direction asks for "a full width container with a thin border and generous inner padding", but neither delivered frame has that container — content sits directly on the page. The frames were followed. Add the border if that direction was the intent.

**Sticky "Call Us" CTA (§`sticky-call.tsx`)** — `22822:715`. A `fixed`
bottom-right button, 136 × 53, parked against the 20px page gutter, mounted from
`page.tsx` after the footer. **Mobile and tablet only** (`lg:hidden`): booking is
overwhelmingly a phone action, and on desktop the header CTA never leaves the
viewport. It is `z-40` against the header's `z-50`, so the mobile nav overlay
covers it while the menu is open, and its bottom offset adds
`env(safe-area-inset-bottom)` so it clears an iPhone home indicator (the value is
0 everywhere else). It is the one button in the design set in **Mobile/Body
(17/27 regular)** rather than the button type — see gotcha #12 for why that has
to be passed as `typeClassName` and not `className`.

**FAQ (§`faq.tsx`)** — left column `lg:w-[384px]` + list `lg:flex-1`, gap 32; items gap 16. Same accordion behaviour as Pricing (one open at a time, clicking the open one closes it, panels conditionally rendered) but the item chrome is a **full rounded border at both breakpoints**, where Pricing switches to a bottom rule on desktop. Reuses `chevron-down.svg`. Marked up as a `<dl>`: `<dt>` holds the toggle, `<dd>` the answer. **The frame shows five questions; Promise's copy has six** — all six ship, which is why the section measures 742 rather than the frame's 652 (exactly one 74px row + 16px gap).

**Footer spacing (§`site-footer.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding | 25 | 75 |
| Brand block ↔ contact columns | 24 (stacked) | 16 (row) |
| Between contact columns | 16 | 100 |
| Label ↔ its lines | 4 | 4 |
| Top row ↔ oversized lockup | 24 | 50 |

- The contact block is `lg:w-[818px] lg:shrink-0`; the brand column takes the rest (462 at 1440).
- **The oversized wordmark uses container query units, not two hardcoded scales.** Its proportions are identical in both frames — the mark is 23.87% of the row, "CANDOR" 15.91%, "Implant Studio" 7.96% — so `@container` plus `w-[23.8704cqw]` / `text-[15.9136cqw]` / `text-[7.9568cqw]` reproduces both exactly from one set of values. Verified: mark 309.4 / 83.5 and "CANDOR" 206.24px / 55.6976px against Figma's 309.36 / 83.546 and 206.24 / 55.698. It also scales cleanly at every width in between, which two fixed scales would not.
- The big mark reuses `icons/logo-mark.svg` — it is the same vector, and SVG scales losslessly, so no second asset was needed.
- The giant "Implant Studio" carries the **same leading `&nbsp;`** as the header wordmark (gotcha #7); at 103px that space is a visible indent, and it is deliberate.
- The iPhone home indicator in the mobile frame is device chrome and is **not** implemented, same as the status bar.

> When a flex container **changes direction** at a breakpoint, cross-axis alignment must be scoped to that breakpoint too. Here the eyebrow has to be top-aligned beside the statement on desktop, but `items-start` on the mobile *column* would collapse the statement to its content width — so it is written `lg:items-start`, never bare `items-start`.

---

## 5. Gotchas already hit (don't re-litigate)

1. **Tailwind display conflicts.** `Button` sets `inline-flex` in its own base classes. Passing `className="hidden lg:inline-flex"` does **not** hide it — Tailwind sorts `inline-flex` after `hidden` in the output CSS, so the base wins regardless of attribute order. Toggle visibility on a **wrapper element** instead. See `site-header.tsx`.
2. **Headless Chrome minimum window width (Windows).** `--window-size=390` does *not* give a 390px viewport; Chrome enforces a wider minimum and the screenshot captures only the left 390px, which *looks* exactly like a horizontal-overflow bug. To screenshot mobile truthfully, render the page in a fixed 390px `<iframe>` and capture that. Always confirm real overflow with `documentElement.scrollWidth` before "fixing" layout.
3. **`next start` snapshots `public/` at build time.** Files added to `public/` after a build 404 until you rebuild. Use `next dev` for throwaway/debug static files.
4. **Reserved paths.** A file at `public/__something.html` collides with Next's `_`-prefixed internal routes and 404s. Don't prefix with underscores.
5. **The iOS status bar in the mobile frame is device chrome, not UI.** `22805:590` (time / signal / battery, 53px tall) is deliberately **not** implemented. All mobile Y-offsets in Figma are therefore 53px larger than the real page.
6. **Bare `tsc --noEmit` fails on `LayoutProps`.** That type is generated by `next build` into `.next/types`. Trust `npm run build`, which runs its own typecheck.
7. **The leading space in "Implant Studio" is intentional — do not remove it.** It optically aligns "Implant" with the "C" of CANDOR in the wordmark. It must be a **non-breaking space** (`&nbsp;`), because a plain leading space is collapsed away by the browser — meaning Figma's own exported code does *not* reproduce it. Confirmed correct by Promise.
8. **`flex-1` does NOT produce equal columns when the items have different padding.** `flex: 1 1 0%` distributes the *free* space equally *on top of* each item's padding + border, so a card with 48px of horizontal padding ends up wider than one with 34px. `min-w-0` does not help — it is not a min-width floor. This is exactly why the Figma video row measures 415.33 / 409.33 / 423.33 rather than three equal 416s. **Use `grid-cols-N` whenever columns must actually be equal.**
9. **Headless Chrome's virtual time freezes CSS transitions.** A transformed element reports its *start* value from `getComputedStyle`, so an animated carousel looks like it never moved even when the inline style is correct. Check the inline style, or inject `*{transition:none!important}` into the page before measuring. Don't "fix" a transform that is already right.
10. **Figma icon exports can contain the whole page.** `download_assets` on the arrow instances returned a 24×24 SVG whose contents were the entire 1440×780 section plus a `#262628` background rect, clipped to the icon box — it renders as a dark square. The `svgAssets` entries were no better: they're the *un-rotated* primitive (a vertical arrow that Figma rotates −90° via wrapper transforms). The correctly-oriented 24×24 geometry sits in the export's own `<g id="arrow-left-02-sharp">`, which is what `arrow-left.svg` / `arrow-right.svg` now contain. **Always open an exported SVG before shipping it.**
11. **`<legend>` does not participate in a `<fieldset>`'s flex layout.** Browsers render the legend outside the fieldset's flow, so `display:flex` + `gap` on the fieldset never applies to it and it shrinks to fit instead of filling the width. The symptom is a section exactly one gap too short (546 → 496 here) with the legend at the wrong width. Use a plain element with `role="radiogroup"` + `aria-labelledby` — same grouped, named semantics, normal layout.
12. **`Button`'s own type styles beat anything passed via `className`.** `cn()`
   is a plain joiner, so conflicts fall back to CSS source order, and Tailwind
   emits `text-button`/`font-medium` *after* `text-body`/`font-normal` whatever
   order the attribute is written in. Same trap as gotcha #1, different property.
   That is why `Button` takes a `typeClassName` prop that **replaces** the
   default rather than competing with it.
13. **A same-page `#fragment` must be a plain `<a>`, never `next/link`.** The
   router intercepts the click, does a `pushState` and scrolls by hand, which
   skips the browser's "scroll to the fragment **and focus it**" step — so the
   page moves but keyboard focus is left at the top. Verified: with `Link` the
   scroll lands correctly and `document.activeElement` is still `<body>`; with a
   plain `<a>` it is the target section. A real anchor also gets smooth
   scrolling and `scroll-margin-top` for free. `Button` now routes only `/…`
   hrefs through `Link`; fragments and `tel:` render as `<a>`.
   - The target still needs `tabIndex={-1}` to be focusable at all — a bare
     `<section id>` is not, so `.focus()` on it is a silent no-op.
14. **`scroll-behavior: smooth` needs `data-scroll-behavior="smooth"` on `<html>`.**
   That attribute is how Next knows it may temporarily disable smooth scrolling
   during a real route transition; without it Next warns in dev and cannot
   suppress it. Ours is set in `layout.tsx`, and the CSS is wrapped in
   `@media (prefers-reduced-motion: no-preference)`.
15. **A long-running `next dev` can serve stale Tailwind CSS for newly added
   class names.** Freshly introduced utilities (here, the `md:` variants) were
   simply absent from the dev chunk while older ones worked, so the quiz stayed
   one column and `flex-1` silently did nothing — which reads exactly like a
   broken layout. `npm run build` output had all of them. **Confirm a utility is
   actually in the generated CSS before debugging the markup**, and verify
   layout work against `next start`, not a dev server that has been up for hours:
   ```bash
   grep -c -F 'md:grid-cols-2' .next/static/chunks/*.css
   ```
16. **Killing a dev server kills the npm wrapper, not `next`.** The `next` process survives and keeps holding the port, and the next `next dev` refuses to start with "Another next dev server is already running." Free the port properly:
   ```powershell
   Get-NetTCPConnection -State Listen -LocalPort 3000 |
     ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
   ```

---

## 6. Verifying a section

```bash
npm run build                      # authoritative typecheck + build
npm run dev -- -p 3113             # then screenshot
```

Desktop capture is straightforward; for mobile use the iframe harness described
in gotcha #2, **or** drive Chrome over CDP and set the viewport with
`Emulation.setDeviceMetricsOverride`, which gives a true 390px viewport and
sidesteps the Windows minimum-window-width problem entirely. Compare against the
`get_design_context` screenshot for the node — that render is the visual target.

**Verify layout work against `next start`, not a long-lived `next dev`** (gotcha
#15). Two more things that bite when driving a dev server over CDP:
`document.readyState` never reaches `complete` because the HMR socket stays open,
so wait on rendered markup instead; and re-navigating to the URL already loaded
hangs the renderer, so change the viewport and let the media queries re-evaluate
rather than calling `Page.navigate` again.

---

## 7. Progress

| # | Section | Desktop | Mobile | Notes |
| --- | --- | --- | --- | --- |
| 1 | Header / nav | ✅ | ✅ | Fixed; mobile overlay nav working (no Figma reference — designed to match) |
| 2 | Hero | ✅ | ✅ | `22805:231` / `22805:589` |
| 3 | 01. Straight answers | ✅ | ✅ | `22805:284` / `22805:631` — no assets, pure type |
| 4 | 02. Real patients (`#results`) | ✅ | ✅ | `22805:306` / `22805:652` — draggable before/after |
| 5 | 03. How it works (`#how-it-works`) | ✅ | ✅ | `22805:387` / `22805:701` — 4-step carousel |
| 6 | 04. Pricing (`#pricing`) | ✅ | ✅ | `22805:411` / `22805:722` — accordion |
| 7 | 05. Your surgeon (`#surgeon`) | ✅ | ✅ | `22805:458` / `22805:768` |
| 8 | 06. Candidate quiz (`#candidate`) | ✅ | ✅ | `22805:488` / `22805:797` — only Q1 designed |
| 9 | 07. Questions / FAQ (`#faq`) | ✅ | ✅ | `22805:521` / `22805:830` — 6 Qs, frame shows 5 |
| 10 | Footer | ✅ | ✅ | `22805:558` / `22805:867` |
| 11 | Sticky "Call Us" CTA | n/a | ✅ | `22822:715` — mobile + tablet only, by design |

**The homepage is complete** — every section from the desktop (`22805:230`) and
mobile (`22805:588`) page frames is implemented, plus the sticky CTA and a
tablet pass that has no frame of its own.

**Frame stacking.** Desktop frames butt directly together down the page —
Hero is `y=0 h=1313`, Straight answers is `y=1313 h=527` — so a section's own
top/bottom padding *is* the gap to its neighbours. Mobile frames do the same
(Hero `h=1026`, Straight answers `y=1025`), remembering the 53px status-bar
offset. Verified in-browser: the implemented sections measure 527 / 734 tall
and land at the same document offsets as the frames.

**Known open items**
- The mobile nav overlay has **no Figma reference** — its layout (stacked links with dividers, full-width CTA) was designed to fit the system. Replace if a real frame exists.
- **CTAs are wired.** All four "Am I a candidate?" CTAs (hero, pricing, header,
  mobile overlay) and the footer's text link point at `#candidate`; the hero's
  "See Results" points at `#results`. The quiz section carries `tabIndex={-1}` so
  the jump lands keyboard focus inside it. The footer phone number and the
  sticky CTA dial `tel:+14805550142`.
- The two video-card play buttons are still inert — there is no video source in
  the design.
- The quiz form has **no backend**: submitting just swaps to the confirmation state. Nothing is sent or stored.
- **The header logo scrolls back to the hero** (`#hero`, `tabIndex={-1}`,
  header scroll margin, so it lands at scrollY 0 with focus in the hero; it
  also closes the mobile menu). It was a `next/link` to `/`, which is a no-op
  on the page you're already on. Now a plain `<a>` per gotcha #13.
- Nav links point at `#results` / `#pricing` / `#surgeon` / `#faq` — **all four now resolve**. Sections with an id carry `scroll-mt-header lg:scroll-mt-header-lg` so anchor jumps clear the fixed header.

---

## 8. Working agreements

- **Git history is Promise's alone.** Commits carry **no `Co-Authored-By` trailer** and no AI attribution in commit bodies or PR descriptions. Do not add one.
- Build **section by section**; don't run ahead to unrequested sections.
- Reuse `Button`, the tokens, and the container pattern before writing new markup or raw hex values.
- Assets: download from Figma into `public/`, never leave a `figma.com/api/mcp/asset/...` URL in code (they expire in 7 days).
