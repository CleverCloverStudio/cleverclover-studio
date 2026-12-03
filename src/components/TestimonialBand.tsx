import AnimatedReveal from "./AnimatedReveal";
import TestimonialQuote from "./TestimonialQuote";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialBandProps {
  eyebrow: string;
  testimonials: Testimonial[];
}

/** "In their words" band. One testimonial renders as a single centered feature
 *  card; two or more become an even row of cards. Driven entirely by data. */
export default function TestimonialBand({ eyebrow, testimonials }: TestimonialBandProps) {
  if (testimonials.length === 0) return null;
  const single = testimonials.length === 1;

  return (
    <section aria-labelledby="testimonial-band-heading" className="bg-dark py-24">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedReveal className="flex items-center justify-center gap-5">
          <div className="gold-divider w-10 sm:w-16" />
          <h2
            id="testimonial-band-heading"
            className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-gold"
          >
            {eyebrow}
          </h2>
          <div className="gold-divider w-10 sm:w-16" />
        </AnimatedReveal>

        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            single ? "mx-auto max-w-3xl" : "md:grid-cols-2"
          }`}
        >
          {testimonials.map((t, i) => (
            <AnimatedReveal key={t.id} delay={i * 0.1}>
              <div
                className={`h-full rounded-2xl border border-white/8 bg-dark-200 transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_40px_rgba(201,168,76,0.08)] ${
                  single ? "px-7 py-10 md:px-14 md:py-14" : "p-8 md:p-10"
                }`}
              >
                <TestimonialQuote
                  testimonial={t}
                  align={single ? "center" : "left"}
                  size={single ? "lg" : "md"}
                />
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
