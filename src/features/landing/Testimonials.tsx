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
      className="flex gap-1 font-display text-lg leading-none"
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
      <ul className="mx-auto grid w-full max-w-md grid-cols-1 gap-6 md:max-w-none md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Reveal as="li" key={testimonial.id}>
            <figure className="flex h-full flex-col border-t border-ink/15 bg-surface px-5 py-7 text-left sm:px-6 sm:py-8">
              <div className="flex items-center gap-4">
                {testimonial.image ? (
                  <LandingImage
                    src={testimonial.image}
                    alt={testimonial.name}
                    aspect="1/1"
                    className="size-12 object-cover sm:size-14"
                    sizes="56px"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-14 items-center justify-center bg-secondary/60 font-display text-xl text-ink"
                  >
                    {testimonial.initials}
                  </span>
                )}
                <figcaption className="text-sm font-medium tracking-[0.02em] text-ink">
                  {testimonial.name}
                </figcaption>
              </div>
              {showRatings && testimonial.rating !== null ? <div className="mt-4">{<TestimonialRating rating={testimonial.rating} />}</div> : null}
              <blockquote className="mt-5 text-base leading-relaxed text-ink/80">
                “{testimonial.quote}”
              </blockquote>
              <TestimonialPhotoStrip name={testimonial.name} photos={testimonial.images} />
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
