import Link from "next/link";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicBrandStory } from "@/features/landing/public-home-content";

export function BrandStory({ story }: { story: PublicBrandStory }) {
  return (
    <section id="historia" aria-labelledby="brand-story-heading" className="bg-background">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-7 px-4 py-12 sm:flex-row sm:gap-12 sm:px-6 sm:py-16">
        <div className="w-52 shrink-0 bg-surface p-2 sm:w-64">
          <LandingImage
            src={story.image.src}
            alt={story.image.alt}
            aspect={story.image.aspect}
            className="aspect-[4/5] w-full object-cover"
            sizes="256px"
          />
        </div>
        <div className="text-center sm:text-left">
          <h2 id="brand-story-heading" className="font-display text-4xl font-normal leading-none text-ink sm:text-5xl">
            {story.titulo}
          </h2>
          <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 bg-secondary sm:mx-0" />
          <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">{story.contenido}</p>
          <Link
            href="/lorena"
            className="mt-6 inline-flex min-h-11 items-center rounded-radius-button border border-ink/35 px-5 text-sm font-medium text-ink hover:bg-surface"
          >
            Conocé mi historia →
          </Link>
        </div>
      </div>
    </section>
  );
}
