# Project Bible — cleverclover.studio

The permanent source of truth for this project. If it isn't written here, it
isn't decided. Claude Code reads this before changing anything; a new developer
or the owner reads this to understand the whole system without starting from
zero.

**Last updated:** December 2026

**Detailed source material:** the original build brief, addenda, and
page-specific redesign instructions that shaped this site are archived in
`docs/reference/`. They are historical specs (some already superseded by how
the site actually shipped) — this document is the canonical, current-state
description. When the two disagree, this file wins.

---

## 1. Purpose & goals

`cleverclover.studio` is the storefront and portfolio for Clever Clover Studio —
a multidisciplinary creative production studio in Phoenix, Arizona. It sells
video, audio, custom music, website design, AI-assisted workflows, and digital
products, and it houses a licensable music library.

The throughline for everything on the site: *everything we create makes people
feel something.* Positioning is premium but reachable — more agile than an
agency, better value than an agency, never cheap. Dopamine by elegance, not by
noise.

**Goal of the site:** convert visitors into booked projects and product buyers,
and serve as living proof of the studio's range and taste.

---

## 2. Technology stack

- **Framework:** Next.js 16.2.4 (App Router, Turbopack)
- **Language:** TypeScript, strict
- **Styling:** Tailwind CSS + custom theme
- **Animation:** Framer Motion
- **Fonts:** self-hosted via `next/font/local` (files in `src/app/fonts/`) —
  Playfair Display (serif display, normal + italic) + DM Sans (sans body);
  JetBrains Mono is also loaded site-wide for accent/mono use (blog prompt blocks)
- **Hosting:** Vercel (Hobby) — auto-deploy on push to `main`
- **Repo:** GitHub — `CleverCloverStudio/cleverclover-studio`, branch `main`
- **Forms:** Formspree · **Payments:** Stripe Payment Links · **Products:** Gumroad

---

## 3. Architecture

A fully static Next.js App Router site. Pages read shared content from
`src/lib/data.ts` at build time. There is no CMS and no database. The only
server code is a single contact API route. Content and copy change by editing
data/MDX and pushing; the design system is centralized so the site stays
visually consistent as it grows.

---

## 4. File & folder map

```
cleverclover-studio/
├── public/                 images, audio samples, robots.txt, og-image
├── src/
│   ├── app/                App Router pages
│   │   ├── layout.tsx      global layout (fonts, film-grain, nav/footer)
│   │   ├── page.tsx        homepage
│   │   ├── globals.css
│   │   ├── services/       video / audio / music / web
│   │   ├── packages/       bundled offers
│   │   ├── products/       digital products (Suno prompt packs)
│   │   ├── library/        licensable music library
│   │   ├── work/           portfolio
│   │   ├── about/  book/    company + booking form
│   │   ├── blog/           MDX blog (index + [slug])
│   │   ├── thank-you/      per-purchase upsell pages
│   │   └── api/contact/    Formspree-backed contact route
│   ├── components/         ServiceCard, PricingCard, ProjectCard, PackageCard,
│   │                       Navbar, Footer, HeroSection, NeedsSection, etc.
│   ├── content/blog/       MDX posts (one file per post)
│   └── lib/                data.ts (shared content) + blog helpers
├── CLAUDE.md   AGENTS.md   assistant operating instructions
├── docs/                   PROJECT_BIBLE, CHANGELOG, RECOVERY, HANDOFF
└── config: package.json, tailwind.config.ts, tsconfig.json, next.config.ts
```

---

## 5. Design & brand rules

- **Background:** `#0A0A0A`–`#111111` · **Gold accent:** `#C9A84C` (sparing)
- **Text:** warm cream `#F5F0E8` (never pure white)
- **Type:** Playfair Display for serif display headlines, DM Sans for body,
  uppercase letter-spaced labels
- **Motion:** staggered fade-in, scroll fade-up, warm hover glow; cinematic easing
- **Voice:** editorial, confident, honest over hyped. "Direction is the cure."

Note: the **digital-product PDFs** use a related but distinct palette
(`#0e0e10`, gold `#b8a26a`, bright gold `#d4b870`, rust `#6b3a3a`, copper
`#c2853a`; fonts Cormorant Garamond / Inter / JetBrains Mono). The website and
the PDF product line are intentionally separate design systems — do not merge them.

---

## 6. Technical decisions

- **Static, no CMS.** Content lives in the repo and ships on push — zero monthly
  cost, maximum speed, no backend to maintain.
- **Centralized data in `src/lib/data.ts`.** One place to change copy, pricing,
  and links so the site can't drift out of sync.
- **MDX blog, no database.** Posts are files; SEO (metadata + JSON-LD + sitemap)
  is generated at build.
- **Filename guard before every build.** `npm run build` first runs
  `scripts/check-filenames.js` (`prebuild`): image extensions in `public/` must
  be lowercase, and every asset path in `src/` must match a git-tracked file
  exactly, including case. Windows ignores case; Vercel's Linux build doesn't.
- **Self-hosted fonts, no build-time network.** `next/font/google` fetches from
  Google during every build and intermittently failed ("next/font/google
  queries have exactly one entry"), the likely cause of the failed deploy at
  f8fea71. Fonts now load via `next/font/local` in `src/app/layout.tsx` from
  four files in `src/app/fonts/`: the Latin-subset **variable** woff2 files
  Google served (byte-identical), one per family/style, so each covers its
  whole weight range (Playfair 400–900 normal + italic, DM Sans 300–700,
  JetBrains Mono 400–700). DM Sans italic stays browser-synthesised, as before.
  CSS variables are unchanged (`--font-playfair`, `--font-dm-sans`,
  `--font-mono`). Fallback faces ("Playfair Display Fallback" etc.) are
  declared at the top of `globals.css` with Google's exact metrics, so swap
  and glyphs outside the subset (→ ↗ ✦) render as before. Site text uses no
  characters outside the Latin subset; if a page ever needs accented
  Latin-extended or Cyrillic text, add that subset's file as a second
  `localFont` source with a `unicode-range` declaration. To refresh a font,
  download with next/font's old request (Chrome 104 UA) or accept a re-render
  check: Google serves slightly different builds per browser.
- **Two separate sites, one brand.** Voiceover work lives on the Wix-hosted
  clovervoiceover.com; everything else lives here. They cross-link in footers.

---

## 7. Current features

Homepage with animated "Need…" rotator; service pages (video, audio, music,
web); packages; products (live Suno prompt packs + God-Mode Guide, sold on
Gumroad); a filterable 29-track music library with instant Stripe licensing; a
filterable Work portfolio; About and a Formspree booking form; per-purchase
thank-you/upsell pages; and an MDX blog with product-style prompt components.

### Work (portfolio)

- **`/work`** renders `workProjects` from `src/lib/data.ts` through
  `WorkGrid`. One filter bar (All / Video / Audio / Music / Web, matched
  against `tags`) drives two labeled groups: **Client work** (`group:
  "client"`, anchor `#client-work`) on top, **Studio releases** (default,
  anchor `#studio-releases`) below. A group hides when the filter empties it.
- Studio cards open the in-page modal (YouTube / Spotify / gradient). A card
  with `href` links to a dedicated case-study page instead; `image` gives it
  a local thumbnail.
- **`/work/tetherking`** — first client case study (MantisPro LLC, Michael
  Pfeiffer). Copy is client-reviewed and must stay verbatim. Assets in
  `public/images/work/tetherking/`. The commercial is a YouTube Short
  played via `YouTubeEmbed` with `vertical` (9:16, native `oar2.jpg` poster).
  OG image: `og-tetherking.jpg` (1200×630, king-2 centred on `#0A0A0A`),
  generated with `node scripts/make-og.js <input> <output> [background]`.
- **Client feature cards.** Both Client work entries render as equal
  full-width cards (`WorkFeatureCard`) because their `workProjects` entries
  carry a `feature` (`WorkFeature` in `src/lib/data.ts`). Layout: copy on the
  left, media on the right in a 340px column (vertical Short or framed still),
  stacking on mobile; then the client quote, centred, below a divider.
  Optional parts: a short story block, link buttons (first one gold), and a
  quote `closingLine`. Feature cards fade in without scaling so `/work#<anchor>`
  lands below the fixed header.
  - **TetherKing** (`tetherkingFeature`, anchor `#tetherking`): case-study
    eyebrow, the hero line "He built a better batting trainer. I gave it
    something to beat." and subhead, buttons "View case study" →
    `/work/tetherking` and "Visit thetetherking.com ↗", the king-2 pose, and
    Pfeiffer's pull quote. All copy reused from the case study; none new.
  - **Chabad Center Natick–MetroWest** (`chabadNatickFeature`, anchor
    `#chabad-natick`, no case-study page): eyebrow, italic headline, body, the
    "Two seats left on the bus." story, the vertical Short `ysJp2WUFPis`
    (NYC trip reel), then Chanie Fogelman's full quote with "10 out of 10!" as
    its `closingLine`. Copy verbatim from Section 3 of the client-proof doc.
    Chanie approved the quotes; the pre-Chanukah reel is excluded because it
    shows children. Tagged Video / Social / Web, so Audio and Music hide it.
- **Testimonials** live in `src/data/testimonials.ts`: TetherKing pull quote,
  "Refreshing" quote and full interview; Chanie's full quote (with
  `closingLine`) and short homepage quote. Import from there; never retype a
  client quote in a component. Every quote renders through
  `TestimonialQuote` (quote, optional oversized closing line, attribution,
  optional `linkLabel` link).
- **Homepage client proof:** the proof strip reads `proofItems` in
  `src/lib/data.ts` (static line, stacked on phones). The "In their words"
  `TestimonialBand` above the final CTA reads `homepageTestimonialBand.items`
  — currently Pfeiffer ("Refreshing") and Chanie (short version), an even
  two-up row from md, stacked on phones. One item would render as a centered
  feature card; layout follows the data.
- **`/services/web`:** TetherKing proof block (desktop screenshot + "Refreshing"
  quote + "See the work →") sits directly under the pricing grid, as evidence
  for the prices.
- **`/services/video`:** Chabad proof block under the pricing grid: the same
  Short in the 9:16 player, labeled "Chabad Center Natick–MetroWest", with the
  story headline and "See the work →" to `/work#chabad-natick`. Reads
  `chabadNatickFeature`.
- **Not built yet:** the TetherKing commercial as proof on `/services/video`
  (the doc's Section 1 lists it). Any further Chabad videos still need the
  adults-only check in Section 5 of the client-proof doc before they go up.

---

## 8. Known issues / watch list

No open issues at this time. (Vol. 03's Gumroad URL is live in the product
map; 2 "Coming Soon" product cards remain as placeholders to activate as
future volumes ship — see §11 Roadmap.)

---

## 9. Change log

See `docs/CHANGELOG.md`.

---

## 10. Recovery

See `docs/RECOVERY.md`.

---

## 11. Roadmap

- Publish the first blog post and build out value-first Suno content.
- Add a custom-song + photo-video **tribute** product line with an intake flow.
- Continue activating prompt-pack volumes as they ship.
- Keep the portfolio current as real client work lands.
