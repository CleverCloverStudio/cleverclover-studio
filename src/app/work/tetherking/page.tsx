import type { Metadata } from "next";
import Image from "next/image";
import AnimatedReveal from "@/components/AnimatedReveal";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import CTASection from "@/components/CTASection";
import { tetherkingInterview, tetherkingPullQuote } from "@/data/testimonials";

const TITLE = "TetherKing";
const DESCRIPTION =
  "He built a better batting trainer. I gave it something to beat. A backyard training aid, a crowned rival with the voice of a snotty hall monitor, and a brand that picks a fight on purpose.";
const OG_IMAGE = "https://www.cleverclover.studio/images/work/tetherking/og-tetherking.jpg";

export const metadata: Metadata = {
  title: "TetherKing — Case Study",
  description: DESCRIPTION,
  alternates: { canonical: "/work/tetherking" },
  openGraph: {
    title: "TetherKing — Case Study | Clever Clover Studio",
    description: DESCRIPTION,
    url: "/work/tetherking",
    siteName: "Clever Clover Studio",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "The King — TetherKing's crowned baseball rival" }],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "TetherKing — Case Study | Clever Clover Studio",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const COMMERCIAL_ID = "8oE0hWh1SVI";

const SHIPPED: Array<{ text: string; link?: { label: string; href: string } }> = [
  { text: "The King: character design, attitude and voice" },
  { text: "The TetherKing commercial, plus an ongoing run of videos with the King voiced throughout" },
  { text: "Domain recovery and a full site rebuild at thetetherking.com" },
  { text: "Sales copy, the 184-hit milestone ladder and the #BeatTheKing challenge" },
  {
    text: "TetherKing's Instagram, built from zero →",
    link: { label: "@thetetherking", href: "https://www.instagram.com/thetetherking/" },
  },
  { text: "An ongoing retainer for voice, video, marketing and web" },
];

/* Shared editorial building blocks ------------------------------------------ */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-bold text-cream md:text-4xl">
      {children}
    </h2>
  );
}

function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display text-xl italic leading-snug text-gold-light md:text-2xl">
      {children}
    </p>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-light md:text-lg">
      {children}
    </div>
  );
}

export default function TetherKingCaseStudy() {
  const { items, person, intro } = tetherkingInterview;
  const closing = items[items.length - 1];
  const qa = items.slice(0, -1);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-dark pb-20 pt-28 md:pb-28 md:pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 78% 45%, rgba(201,168,76,0.10) 0%, transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-100 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
          <AnimatedReveal>
            <span className="mb-6 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Client · MantisPro LLC · Character, Voice, Video, Social, Web
            </span>
            {/* Fluid size: "TetherKing" is ~5.25em wide, so 14vw always fits with side
                margins (≈275px of 327px at 375px wide). Capped at 5.5rem so it fits the
                lg two-column hero; full 8xl from xl. Never breaks mid-word. */}
            <h1 className="whitespace-nowrap font-display text-[clamp(2.5rem,14vw,5.5rem)] font-bold leading-none text-cream [hyphens:none] xl:text-8xl">
              {TITLE}
            </h1>
            <p className="mt-8 font-display text-2xl italic leading-snug text-cream md:text-3xl">
              He built a better batting trainer. I gave it something to beat.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-light">
              A backyard training aid, a crowned rival with the voice of a snotty
              hall monitor, and a brand that picks a fight on purpose.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://thetetherking.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-8 py-3.5 text-center font-semibold text-dark transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_24px_rgba(201,168,76,0.35)]"
              >
                Visit thetetherking.com <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#commercial"
                className="rounded-full border border-white/15 px-8 py-3.5 text-center text-sm font-semibold text-cream transition-all duration-300 hover:border-white/30 hover:bg-white/5"
              >
                Watch the commercial
              </a>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15} className="mx-auto w-full max-w-md">
            <Image
              src="/images/work/tetherking/king-1.png"
              alt="The King — a one-eyed, crowned baseball, mouth open mid-taunt"
              width={1122}
              height={1402}
              priority
              sizes="(min-width: 1024px) 448px, 80vw"
              className="h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
            />
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Pull quote ───────────────────────────────────────────────────── */}
      <section className="bg-dark-100 py-20">
        <AnimatedReveal className="mx-auto max-w-3xl px-6 text-center">
          <div className="gold-divider mx-auto mb-10 w-16" />
          <blockquote>
            <p className="font-display text-3xl italic leading-snug text-cream md:text-4xl">
              "{tetherkingPullQuote.quote}"
            </p>
            <footer className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">
              — {tetherkingPullQuote.person.name}, {tetherkingPullQuote.person.role}
            </footer>
          </blockquote>
        </AnimatedReveal>
      </section>

      {/* ── The Brief / The Approach ─────────────────────────────────────── */}
      <section className="bg-dark-100 py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-24 px-6">
          <AnimatedReveal className="flex flex-col gap-6">
            <SectionTitle>The Brief</SectionTitle>
            <Body>
              <p>
                Michael Pfeiffer invented TetherKing from something simple: his
                dad pitching to him in the backyard. You hit the ball, it wraps
                around the pole, and it comes right back in about three seconds.
                There's no cage, no partner, and nothing to chase.
              </p>
              <p>
                The product already worked. But everything around it was
                scattered. Projects got started and lost, the old domain had
                lapsed, and there was no one to carry the brand from idea to
                finished thing. Michael wanted someone who could just deliver.
                All he had was my email address, and he tracked me down with it.
              </p>
            </Body>
          </AnimatedReveal>

          <AnimatedReveal className="flex flex-col gap-6">
            <SectionTitle>The Approach</SectionTitle>
            <Lead>Most of this work starts at Michael's house.</Lead>
            <Body>
              <p>
                He talks, and I listen: about the product, about his dad, about
                what he sees when a kid steps up to the pole. I don't take a lot
                of notes, because I don't need to. Then I go home and build what
                he described, sometimes before he's found the words for it.
              </p>
            </Body>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── The Idea ─────────────────────────────────────────────────────── */}
      <section className="bg-dark py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.2fr_1fr]">
          <AnimatedReveal className="flex flex-col gap-6">
            <SectionTitle>The Idea</SectionTitle>
            <Lead>Make the ball the opponent.</Lead>
            <Body>
              <p>
                A training aid is easy to admire and just as easy to forget. A
                rival is different. So I created the King, a one-eyed, crowned
                baseball with attitude and a little grit. I gave him the voice of
                a snotty hall monitor, and the very first line on the site:{" "}
                <em className="text-cream">You think you can hit me?</em>
              </p>
              <p>
                He isn't a logo that sits in the corner. He <em className="text-cream">is</em> the
                game. At 20 hits in a row he starts paying attention, and at 184,
                which is Michael's own record, the crown changes hands. Michael
                approved the King as the official face of the brand, right
                alongside the MantisPro mantis.
              </p>
            </Body>
          </AnimatedReveal>

          <AnimatedReveal delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-gold/15 shadow-[0_0_80px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/work/tetherking/king-3.jpg"
                alt="The King tethered to the TetherKing pole, wrapped in green rope"
                width={941}
                height={941}
                sizes="(min-width: 1024px) 460px, 100vw"
                className="h-auto w-full"
              />
            </div>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── The Build ────────────────────────────────────────────────────── */}
      <section className="bg-dark-100 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedReveal className="mx-auto flex max-w-3xl flex-col gap-6">
            <SectionTitle>The Build</SectionTitle>
            <Body>
              <p>
                I registered thetetherking.com and rebuilt the site from scratch.
                It's one page that does the whole sales job. It walks through the
                mechanism (Hit, Tether, Recoil, Return), compares all four models
                side by side, and has the King reacting the whole way down. The
                #BeatTheKing challenge turns every customer into content, because
                a kid filming an unbroken run is the best ad this product could
                ever have.
              </p>
            </Body>
          </AnimatedReveal>

          {/* Site screenshots */}
          <AnimatedReveal delay={0.1} className="mt-14 flex flex-col items-center gap-6 md:flex-row md:items-end">
            <div className="w-full flex-1 overflow-hidden rounded-xl border border-white/10 bg-dark-200 shadow-[0_0_60px_rgba(0,0,0,0.55)]">
              <div className="flex items-center gap-1.5 border-b border-white/8 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <Image
                src="/images/work/tetherking/site-desktop.png"
                alt="thetetherking.com on desktop — the King asks “You think you can hit me?” above the hero"
                width={1853}
                height={946}
                sizes="(min-width: 1152px) 820px, (min-width: 768px) 70vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="w-[200px] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-dark-200 p-1.5 shadow-[0_0_60px_rgba(0,0,0,0.55)] md:w-[210px]">
              <Image
                src="/images/work/tetherking/site-mobile.png"
                alt="thetetherking.com on mobile"
                width={1344}
                height={2670}
                sizes="210px"
                className="h-auto w-full rounded-[1.4rem]"
              />
            </div>
          </AnimatedReveal>

          {/* Commercial */}
          <div
            id="commercial"
            className="mx-auto mt-20 grid max-w-4xl scroll-mt-28 grid-cols-1 items-center gap-12 md:grid-cols-[1fr_360px]"
          >
            <AnimatedReveal>
              <Body>
                <p>
                  Then I made the commercial and the videos that keep coming
                  after it, with the King voiced in every one, so he sounds the
                  same on a screen as he does on the page.
                </p>
              </Body>
            </AnimatedReveal>
            <AnimatedReveal delay={0.15} className="w-full">
              <YouTubeEmbed
                videoId={COMMERCIAL_ID}
                title="TetherKing commercial"
                ariaLabel="Play the TetherKing commercial"
                vertical
              />
            </AnimatedReveal>
          </div>
        </div>
      </section>

      {/* ── The Instagram ────────────────────────────────────────────────── */}
      <section className="bg-dark py-24">
        <AnimatedReveal className="mx-auto flex max-w-3xl flex-col gap-6 px-6">
          <SectionTitle>The Instagram</SectionTitle>
          <Body>
            <p>
              I started TetherKing's Instagram from zero. The first reel put
              Michael himself on camera, explaining which way a batter should
              hit depending on whether they're left- or right-handed.
            </p>
            <p>
              A later reel reached just about the same number of people: a
              clean, satisfying swing with the bat crack turned all the way up.
              Same reach. But the reel where Michael explains his own invention
              held viewers nearly twice as long, and it earned almost every like
              the account has.
            </p>
            <p className="border-l-2 border-gold/40 pl-5">
              <em className="font-display text-xl text-cream md:text-2xl">
                The inventor explaining his invention is content no competitor
                can copy.
              </em>{" "}
              So that's what the account leans into.
            </p>
          </Body>
        </AnimatedReveal>
      </section>

      {/* ── What Shipped ─────────────────────────────────────────────────── */}
      <section className="bg-dark-100 py-24">
        <AnimatedReveal className="mx-auto flex max-w-3xl flex-col gap-8 px-6">
          <SectionTitle>What Shipped</SectionTitle>
          <ul className="flex flex-col divide-y divide-white/8 rounded-2xl border border-white/8 bg-dark-200">
            {SHIPPED.map((item) => (
              <li key={item.text} className="flex gap-4 px-6 py-4 text-base leading-relaxed text-muted-light">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold underline-offset-4 hover:underline"
                      >
                        {item.link.label}
                      </a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </AnimatedReveal>
      </section>

      {/* ── In His Words (Q&A) ───────────────────────────────────────────── */}
      <section className="bg-dark py-28">
        <div className="mx-auto max-w-3xl px-6">
          <AnimatedReveal className="flex flex-col gap-4">
            <SectionTitle>In His Words</SectionTitle>
            <p className="font-display text-xl italic text-muted-light">{intro}</p>
          </AnimatedReveal>

          <div className="mt-16 flex flex-col gap-16">
            {qa.map((item, i) => (
              <AnimatedReveal key={item.question} delay={i * 0.05}>
                <h3 className="text-xs font-semibold uppercase leading-relaxed tracking-[0.2em] text-gold">
                  {item.question}
                </h3>
                <p className="mt-5 font-display text-2xl leading-snug text-cream md:text-3xl">
                  "{item.answer}"
                </p>
              </AnimatedReveal>
            ))}

            {/* Closing beat */}
            <AnimatedReveal>
              <h3 className="text-xs font-semibold uppercase leading-relaxed tracking-[0.2em] text-gold">
                {closing.question}
              </h3>
            </AnimatedReveal>
          </div>
        </div>

        <AnimatedReveal delay={0.1} className="mx-auto mt-10 max-w-6xl px-6 text-center">
          <p className="font-display text-6xl font-bold italic leading-none text-cream sm:text-7xl md:text-8xl lg:text-9xl">
            "{closing.answer}"
          </p>
          <p className="mt-12 text-xs font-semibold uppercase tracking-widest text-gold">
            — {person.name}, {person.role}, {person.company}
          </p>
        </AnimatedReveal>
      </section>

      <CTASection
        heading="Got a product that works but doesn't have a personality yet?"
        buttonText="Book a Project"
        buttonHref="/book"
      />
    </>
  );
}
