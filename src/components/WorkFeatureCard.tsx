import Image from "next/image";
import Link from "next/link";
import YouTubeEmbed from "./YouTubeEmbed";
import TestimonialQuote from "./TestimonialQuote";
import type { WorkFeature } from "@/lib/data";

/** Full-width client card for /work: copy on one side, a vertical video or
 *  still on the other (stacked on mobile), then the client's quote. All copy
 *  comes from data. */
export default function WorkFeatureCard({ feature }: { feature: WorkFeature }) {
  const hasStory = Boolean(feature.storyHeading);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-dark-200 transition-all duration-300 hover:border-gold/20">
      <div className="grid grid-cols-1 gap-10 p-6 md:p-10 lg:grid-cols-[1fr_340px] lg:items-center lg:gap-16 lg:p-14">
        <div>
          <p className="text-xs font-semibold uppercase leading-relaxed tracking-widest text-gold">
            {feature.eyebrow}
          </p>
          <h3 className="mt-4 text-balance font-display text-3xl font-bold italic leading-tight text-cream md:text-4xl lg:text-5xl">
            {feature.headline}
          </h3>
          <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-muted-light">
            {feature.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {hasStory && (
            <>
              <h4 className="mt-12 font-display text-2xl italic leading-snug text-cream md:text-3xl">
                {feature.storyHeading}
              </h4>
              <p className="mt-4 text-base leading-relaxed text-muted-light">
                {feature.storyLead}{" "}
                <em className="font-display text-lg text-cream">{feature.storyLine}</em>
              </p>
              <p className="mt-6 font-display text-2xl font-bold leading-snug text-cream md:text-3xl">
                {feature.storyPayoff}
              </p>
            </>
          )}

          {feature.links && feature.links.length > 0 && (
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              {feature.links.map((link, i) => {
                const className =
                  i === 0
                    ? "rounded-full bg-gold px-8 py-3.5 text-center font-semibold text-dark transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_24px_rgba(201,168,76,0.35)]"
                    : "rounded-full border border-white/15 px-8 py-3.5 text-center text-sm font-semibold text-cream transition-all duration-300 hover:border-white/30 hover:bg-white/5";
                return link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.href} href={link.href} className={className}>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {feature.videoId ? (
          <YouTubeEmbed
            videoId={feature.videoId}
            title={feature.videoTitle ?? feature.headline}
            ariaLabel={`Play the video: ${feature.storyHeading ?? feature.headline}`}
            vertical
          />
        ) : feature.image ? (
          <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-gold/15 bg-dark-200 shadow-[0_0_80px_rgba(0,0,0,0.6)]">
            <Image
              src={feature.image.src}
              alt={feature.image.alt}
              width={feature.image.width}
              height={feature.image.height}
              sizes="(min-width: 1024px) 340px, (min-width: 400px) 360px, 90vw"
              className="h-auto w-full"
            />
          </div>
        ) : null}
      </div>

      <div className="border-t border-white/8 px-6 py-12 md:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <TestimonialQuote testimonial={feature.quote} align="center" size="lg" />
        </div>
      </div>
    </div>
  );
}
