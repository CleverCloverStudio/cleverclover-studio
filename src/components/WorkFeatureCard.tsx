import YouTubeEmbed from "./YouTubeEmbed";
import TestimonialQuote from "./TestimonialQuote";
import type { WorkFeature } from "@/lib/data";

/** Full-width client card for /work: story and vertical video side by side,
 *  then the client's quote with its closing line. All copy comes from data. */
export default function WorkFeatureCard({ feature }: { feature: WorkFeature }) {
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
        </div>

        <YouTubeEmbed
          videoId={feature.videoId}
          title={feature.videoTitle}
          ariaLabel={`Play the video: ${feature.storyHeading}`}
          vertical
        />
      </div>

      <div className="border-t border-white/8 px-6 py-12 md:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <TestimonialQuote testimonial={feature.quote} align="center" size="lg" />
        </div>
      </div>
    </div>
  );
}
