import Link from "next/link";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialQuoteProps {
  testimonial: Testimonial;
  align?: "left" | "center";
  /** "lg" for a lone featured quote, "md" for side-by-side cards. */
  size?: "md" | "lg";
}

/** A client quote with attribution and optional link. Renders no card chrome —
 *  wrap it in whatever container the page needs. */
export default function TestimonialQuote({
  testimonial,
  align = "left",
  size = "md",
}: TestimonialQuoteProps) {
  const { quote, person, href, linkLabel, closingLine } = testimonial;
  const attribution = [person.name, person.role, person.company]
    .filter(Boolean)
    .join(", ");
  const centered = align === "center";

  return (
    <figure className={`flex flex-col ${centered ? "items-center text-center" : ""}`}>
      <blockquote>
        <p
          className={`font-display italic leading-snug text-cream ${
            size === "lg" ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
          }`}
        >
          &quot;{quote}&quot;
        </p>
        {closingLine && (
          <p className="mt-10 font-display text-[clamp(2.25rem,10vw,6rem)] font-bold italic leading-none text-cream">
            &quot;{closingLine}&quot;
          </p>
        )}
      </blockquote>
      <figcaption
        className={`flex flex-col gap-3 ${closingLine ? "mt-10" : "mt-6"} ${centered ? "items-center" : ""}`}
      >
        <span className="text-xs font-semibold uppercase leading-relaxed tracking-widest text-gold">
          — {attribution}
        </span>
        {href && linkLabel && (
          <Link
            href={href}
            className="text-sm font-semibold text-cream transition-colors hover:text-gold"
          >
            {linkLabel}
          </Link>
        )}
      </figcaption>
    </figure>
  );
}
