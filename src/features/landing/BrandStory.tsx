import Link from "next/link";
import { Reveal } from "@/shared/use-reveal";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicBrandStory } from "@/features/landing/public-home-content";

interface BrandStoryProps {
  story: PublicBrandStory;
}

const HIGHLIGHT_SENTENCE =
  "Desde 2013 acompaño a novias, quinceañeras y egresadas, y trabajo con pocas clientas a la vez para dedicarle a cada vestido el tiempo que merece.";

function splitStory(content: string): { body: string; highlight: string | null } {
  const normalized = content.replace(/\s+/g, " ").trim();
  if (!normalized) return { body: "", highlight: null };
  if (normalized.includes(HIGHLIGHT_SENTENCE)) {
    const body = normalized.replace(HIGHLIGHT_SENTENCE, "").replace(/\s+/g, " ").trim();
    return { body, highlight: HIGHLIGHT_SENTENCE };
  }
  const parts = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((part) => part.trim()).filter(Boolean) ?? [normalized];
  if (parts.length <= 1) return { body: normalized, highlight: null };
  return { body: parts.slice(0, -1).join(" "), highlight: parts[parts.length - 1] };
}

export function BrandStory({ story }: BrandStoryProps) {
  const { body, highlight } = splitStory(story.contenido);

  return (
    <section id="historia" aria-labelledby="brand-story-heading" className="overflow-hidden bg-[#F7F3EE] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.82fr)] lg:gap-10">
          <div className="order-2 lg:order-1">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-ink/60 sm:text-xs">
              Mi historia · Diseñadora de vestidos
            </p>
            <p className="mt-3 font-accent text-5xl leading-none text-ink/80 sm:text-6xl">Lorena</p>
            <h2
              id="brand-story-heading"
              className="mt-4 max-w-xl font-display text-3xl font-normal leading-[0.98] tracking-[-0.02em] text-ink sm:text-4xl"
            >
              {story.titulo}
            </h2>
            <div className="mt-4 flex items-center gap-4" aria-hidden="true">
              <span className="h-px w-12 bg-accent" />
              <span className="h-1.5 w-1.5 rotate-45 border border-accent/80" />
              <span className="h-px w-12 bg-accent/60" />
            </div>

            <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-ink/78 sm:text-base">
              <p>{body}</p>
              {highlight ? (
                <p className="border-l border-accent/80 pl-4 font-display text-xl leading-snug tracking-[-0.01em] text-ink/90 sm:text-2xl">
                  {highlight}
                </p>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-6 sm:gap-10">
              <div>
                <p className="font-display text-3xl leading-none text-ink sm:text-4xl">2013</p>
                <p className="mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-ink/60">
                  Acompañando novias
                </p>
              </div>
              <div className="hidden h-10 w-px bg-ink/15 sm:block" aria-hidden="true" />
              <div>
                <p className="font-display text-3xl leading-none text-ink sm:text-4xl">100%</p>
                <p className="mt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-ink/60">
                  Hecho a medida
                </p>
              </div>
            </div>

            <Link
              href="/lorena"
              className="group mt-6 inline-flex min-h-11 items-center gap-3 border border-ink/35 px-5 py-2.5 text-sm font-medium tracking-[0.04em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Conocé mi historia completa
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="order-1 mx-auto w-full max-w-[15rem] sm:max-w-[18rem] lg:order-2 lg:mx-0 lg:ml-auto lg:max-w-[21rem]">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-x-3 -top-3 bottom-8 border border-accent/70 sm:-inset-x-4 sm:-top-4 sm:bottom-10"
              />
              <div aria-hidden="true" className="absolute -right-3 top-8 h-20 w-px bg-ink/20 sm:-right-4 sm:h-28" />
              <div className="relative overflow-hidden bg-secondary/30">
                <LandingImage
                  src={story.image.src}
                  alt={story.image.alt}
                  aspect={story.image.aspect}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 36vw, 64vw"
                />
              </div>
              <figure className="absolute -bottom-5 -left-3 w-20 bg-surface p-1 shadow-[0_10px_24px_rgb(0_0_0/0.10)] sm:-bottom-6 sm:-left-6 sm:w-24">
                <LandingImage
                  src="/images/WhatsApp Image 2026-12-16 at 11.05.07 AM(3).jpeg"
                  alt="Detalle de bordado artesanal"
                  aspect="4/5"
                  className="aspect-[4/5] w-full object-cover"
                  sizes="96px"
                />
                <figcaption className="pt-1 text-center font-accent text-base leading-none text-ink/65">
                  hecho a mano
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
