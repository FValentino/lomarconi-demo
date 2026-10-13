import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { testimonialsSection } from "@/features/landing/data/copy";
import type { PublicTestimonial } from "@/features/landing/public-home-content";

interface TestimonialsProps {
  testimonials: PublicTestimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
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
            <figure className="flex h-full flex-col rounded-radius-card bg-secondary/30 p-6">
              <blockquote className="leading-relaxed text-ink/80">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-full bg-primary/30 font-display text-base font-semibold text-ink"
                >
                  {testimonial.initials}
                </span>
                <span className="text-sm font-medium text-ink">
                  {testimonial.name}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
