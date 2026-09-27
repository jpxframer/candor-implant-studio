# Candor Implant Studio — Project Memory

> Living handoff doc. **Update the Progress table and Decisions log every time a section lands**, so any future session can resume cold without re-deriving context.

Last updated: 2026-09-27 — Section 01 "Straight answers" complete (desktop + mobile).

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

Pull a node with the Figma MCP: `get_design_context` with the file key + node ID. **Load the `figma-design-to-code` guidance first** (`skill://figma/figma-design-to-code/SKILL.md` via the MCP resource) — the tool requires it.

---

## 2. Stack

| Thing | Choice |
| --- | --- |
| Framework | Next.js 16.3.6, App Router, Turbopack |
| React | 19.2.8 |
| Language | TypeScript, `@/*` → `src/*` |
| Styling | Tailwind v4 (CSS-first `@theme`, no `tailwind.config`) |
| Fonts | `next/font/google` — Manrope (400/500/600), Instrument Serif (400 italic) |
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
    ui/button.tsx     # primary | secondary
  lib/utils.ts        # cn()
public/
  images/  hero.png (1024²), avatar-1..3.png
  icons/   logo-mark.svg, menu.svg, close.svg, rating-star.svg
```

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
| `bone-50` / `page` / `on-primary` | `#FAF9F6` | semantic/background/page |
| `line` | `#E4E4E0` | semantic/border/default |

**Type scale** — for breakpoint pairs, the bare name is Mobile and `-lg` is Desktop, applied as `text-display lg:text-display-lg`. See the naming rule below the table.

| Token | Size / line-height / tracking |
| --- | --- |
| `display` → `display-lg` | 48/52/−1.68px → 96/100/−4.32px |
| `display-italic` → `-lg` | 53/52/−0.53px → 106/100/−1.06px |
| `statement` → `statement-lg` | 26/34/−0.39px → 40/52/−1px |
| `title` → `title-lg` | 18/26/−0.18px → 20/28/−0.3px |
| `body-sm` → `body-sm-lg` | 15/24 → 16/26 |
| `body` | 18/29 — standalone, both breakpoints |
| `body-large` | 20/32 — standalone, both breakpoints |
| `button` / `caption` | 16/20 · 14/20 — standalone |

> **Naming rule:** `-lg` *always* means "the Desktop half of a breakpoint pair", used as `text-foo lg:text-foo-lg`. Styles that aren't breakpoint pairs get their full name — which is why Figma's "Body Large" is **`body-large`**, not `body-lg`. Without that, `body-lg` (a style) and `body-sm-lg` (a breakpoint variant) would mean two different things with the same suffix.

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
- Breakpoint: **`lg` (1024px)** is the only one used. Below it = mobile frame, at/above = desktop frame.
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

Pills use `grid grid-cols-2 … lg:flex` — grid gives the mobile 2-then-1 layout with the third pill hugging via `justify-self-start`, and `lg:flex` flattens it to a single row.

**Straight answers spacing (§`straight-answers.tsx`)**

| Gap | Mobile | Desktop |
| --- | --- | --- |
| Section padding (top = bottom) | 25 | 75 |
| Eyebrow ↔ statement | 24 (stacked) | 228 (side by side) |
| Statement ↔ stat cards | 26 | 75 |
| Between stat cards | 16 | 24 |
| Card padding | 16 | 16 |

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
8. **Killing a dev server kills the npm wrapper, not `next`.** The `next` process survives and keeps holding the port, and the next `next dev` refuses to start with "Another next dev server is already running." Free the port properly:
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

Desktop capture is straightforward; for mobile use the iframe harness described in gotcha #2. Compare against the `get_design_context` screenshot for the node — that render is the visual target.

---

## 7. Progress

| # | Section | Desktop | Mobile | Notes |
| --- | --- | --- | --- | --- |
| 1 | Header / nav | ✅ | ✅ | Fixed; mobile overlay nav working (no Figma reference — designed to match) |
| 2 | Hero | ✅ | ✅ | `22805:231` / `22805:589` |
| 3 | 01. Straight answers | ✅ | ✅ | `22805:284` / `22805:631` — no assets, pure type |
| 4 | — remaining sections TBD from `22805:230` / `22805:588` — | ⬜ | ⬜ | |

**Frame stacking.** Desktop frames butt directly together down the page —
Hero is `y=0 h=1313`, Straight answers is `y=1313 h=527` — so a section's own
top/bottom padding *is* the gap to its neighbours. Mobile frames do the same
(Hero `h=1026`, Straight answers `y=1025`), remembering the 53px status-bar
offset. Verified in-browser: the implemented sections measure 527 / 734 tall
and land at the same document offsets as the frames.

**Known open items**
- The mobile nav overlay has **no Figma reference** — its layout (stacked links with dividers, full-width CTA) was designed to fit the system. Replace if a real frame exists.
- All CTAs are inert `<button>`s; no links/anchors wired.
- Nav links point at `#results` / `#pricing` / `#surgeon` / `#faq`; those IDs don't exist until those sections are built.

---

## 8. Working agreements

- **Git history is Promise's alone.** Commits carry **no `Co-Authored-By` trailer** and no AI attribution in commit bodies or PR descriptions. Do not add one.
- Build **section by section**; don't run ahead to unrequested sections.
- Reuse `Button`, the tokens, and the container pattern before writing new markup or raw hex values.
- Assets: download from Figma into `public/`, never leave a `figma.com/api/mcp/asset/...` URL in code (they expire in 7 days).
