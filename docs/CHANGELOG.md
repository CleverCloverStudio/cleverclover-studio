# Changelog

Meaningful changes to cleverclover.studio, newest first. One entry per change
worth remembering. Keep it short — what changed and why, not every commit.

---

## December 2026

- **12/3/2026 — Self-hosted fonts; builds no longer call Google Fonts.**
  Playfair Display (normal + italic), DM Sans and JetBrains Mono now load via
  `next/font/local` from `src/app/fonts/`: four Latin-subset variable woff2
  files, byte-identical to what `next/font/google` downloaded (146 KB total,
  down from 16 files across unused subsets). Same CSS variables; fallback
  faces pinned to Google's metrics in `globals.css`. Verified identical before
  and after on the homepage and /work/tetherking at 375px and 1280px (every
  text box to 0.00px, key headings and body pixel-identical) and on the blog's
  mono blocks. Fixes the intermittent `next/font/google` build failure, the
  likely cause of the failed Vercel deploy at f8fea71.
- **12/2/2026 — TetherKing becomes a full-width client feature on /work.** The
  TetherKing grid card is now a full-width card matching Chabad Natick's: case
  study eyebrow, hero line and subhead on the left with "View case study" and
  "Visit thetetherking.com ↗", the king-2 pose on the right (stacked on
  mobile), and Pfeiffer's pull quote below. Copy reused from the case study
  only. `WorkFeature` now takes either a video or an image, plus optional
  story and links.
- **12/2/2026 — Chabad Center Natick–MetroWest client proof.** New full-width
  rich card on `/work` under Client work, after TetherKing (`#chabad-natick`):
  Section 3 copy verbatim, the "Two seats left on the bus." story, the vertical
  Short in the 9:16 click-to-play player, and Chanie Fogelman's quote closing
  on "10 out of 10!". Both versions of her quote are in
  `src/data/testimonials.ts`; the short one joins the homepage "In their
  words" band, which is now two cards. `/services/video` gets the same video
  as client proof under the pricing grid.
- **12/2/2026 — Client proof on the homepage and /services/web.** The
  homepage proof strip is now the Section 4 line verbatim ("Retained by
  MantisPro LLC & Chabad Center Natick · 8,000+ songs produced · Phoenix, AZ"),
  shown static instead of a marquee: stacked on phones, one row from md. New
  "In their words" `TestimonialBand` above the final CTA, driven by
  `homepageTestimonialBand` in `src/data/testimonials.ts`: one quote renders as
  a centered feature card, two become an even row (Chanie's card will drop in
  from data). `/services/web` gets a TetherKing proof block directly under the
  pricing grid: desktop screenshot + the "Refreshing" quote + "See the work →".
  Shared `TestimonialQuote` component renders every quote and attribution.
- **12/2/2026 — Build guard for asset filenames; mobile fixes on /work and
  /work/tetherking.** Renamed every uppercase image extension in `public/` to
  lowercase (`og-image.png`, `king-1.png`, `king-2.png`) and updated all
  references. New `scripts/check-filenames.js` runs as `prebuild` and fails the
  build on uppercase extensions in `public/` or any asset path in `src/` that
  doesn't match a git-tracked file exactly (case-sensitive), so Windows-only
  passes can't reach Vercel. The TetherKing title now sizes fluidly
  (`clamp(2.5rem, 14vw, 5.5rem)`, no wrapping) so it fits at 320px+ instead of
  clipping mid-"g". `/work` uses a new `compact` PageHero and tighter grid
  spacing: on a 375px phone the filter bar and first Client work card now sit
  above the fold.
- **12/2/2026 — Added `scripts/make-og.js`**, a reusable 1200×630 OG image generator (`node scripts/make-og.js <input> <output> [background]`; uses the sharp bundled with Next.js, no new dependency).
- **12/2/2026 — Added a 1200×630 OG image for `/work/tetherking`** (`og-tetherking.jpg`: king-2 centred on the brand background so link previews show the whole King); page metadata + sitemap updated.
- **12/2/2026 — Switched the `/work/tetherking` OG image to `king-2.PNG`** (page metadata + sitemap).
- **12/2/2026 — First client case study: TetherKing (MantisPro LLC).** New
  static route `/work/tetherking` with the approved copy verbatim, Michael
  Pfeiffer's four-question interview as a Q&A, and "Back off. He's mine." as
  the oversized closing beat. The commercial (a YouTube Short) plays in a new
  9:16 mode of `YouTubeEmbed` (`vertical` prop, ~360px wide). Quotes live in
  the new `src/data/testimonials.ts` so other pages can import them later.
  `/work` now has "Client work" and "Studio releases" groups under one shared
  filter bar; the TetherKing card links to the case study instead of opening
  the modal (`group`, `href`, `image` fields on `WorkProject`). Added to the
  sitemap with the King (`king-3.jpg`) as its OG image.

## September 2026

- **9/22/2026 — Added "Built to Be Maintained" workflow video to Work page
  slot 2.** New `workProjects` entry in `src/lib/data.ts` (id 15) covering the
  project's Claude Code / CLAUDE.md workflow, tagged Web + Video + AI so it
  surfaces under both filters. Reordered "The Resume That Sings" and "NBA
  Finals — Hiring Creatives" down one slot each; no other entries changed.

## July 2026

- **7/29/2026 — Consolidated project documentation and added "AI Development
  Systems" service.** Moved the scattered root-level briefs and redesign specs
  into `docs/reference/` as archived source material; merged `CLAUDE_PROPOSED.md`
  into `CLAUDE.md`. Added the "AI Development Systems" entry to `src/lib/data.ts`,
  rendered via the existing homepage `ServiceCard` grid, linking to `/book`.
- **Established the Command Center documentation set** — formalized `CLAUDE.md`
  and added `docs/PROJECT_BIBLE.md`, `docs/CHANGELOG.md`, `docs/RECOVERY.md`,
  and `docs/HANDOFF.md` so the project has a permanent, handoff-ready operating
  system instead of context scattered across chats.

## Earlier

- **Blog infrastructure shipped** — MDX posts under `src/content/blog/`, static
  generation, `BlogCard` / `BlogPostLayout` / `PromptBlock` / `ExcludeBlock` /
  `ProductCTA` components, per-post metadata, JSON-LD, and sitemap entries.
- **Work page portfolio entry added** — real project with click-to-play embed.
- **Products page + Gumroad listings rewritten** with "engineered, not
  collected" positioning and honest asset-count framing.
- **Music library** built as a filterable 29-track grid with instant Stripe
  licensing.
- **Site launched** on Vercel with GitHub auto-deploy from `main`.
