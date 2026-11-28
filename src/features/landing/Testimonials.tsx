import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { testimonialsSection } from "@/features/landing/data/copy";
import { LandingImage } from "@/features/landing/LandingImage";
import { TestimonialPhotoStrip } from "@/features/landing/TestimonialPhotoStrip";
import type { PublicTestimonial } from "@/features/landing/public-home-content";

interface TestimonialsProps {
  testimonials: PublicTestimonial[];
  showRatings: boolean;
}

function TestimonialRating({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      aria-label={`${rating} de 5 estrellas`}
      className="mt-2 flex justify-center gap-1 font-display text-lg leading-none"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={index < rating ? "text-ink" : "text-ink/25"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export function Testimonials({ testimonials, showRatings }: TestimonialsProps) {
  return (
    <Section
      headingId="testimonials-heading"
      eyebrow={testimonialsSection.eyebrow}
      title={testimonialsSection.title}
      align="center"
    >
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Reveal as="li" key={testimonial.id}>
            <figure className="flex h-full flex-col items-center rounded-lg bg-secondary/30 p-4 text-center">
              {testimonial.image ? (
                <LandingImage
                  src={testimonial.image}
                  alt={testimonial.name}
                  aspect="1/1"
                  className="size-16 rounded-full bg-primary/30 object-cover"
                  sizes="64px"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-16 items-center justify-center rounded-full bg-primary/30 font-display text-lg font-semibold text-ink"
                >
                  {testimonial.initials}
                </span>
              )}
              <figcaption className="mt-3 text-sm font-medium text-ink">
                {testimonial.name}
              </figcaption>
              {showRatings && testimonial.rating !== null && <TestimonialRating rating={testimonial.rating} />}
              <blockquote className="mt-4 leading-relaxed text-ink/80">
                {testimonial.quote}
              </blockquote>
              <TestimonialPhotoStrip name={testimonial.name} photos={testimonial.images} />
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
