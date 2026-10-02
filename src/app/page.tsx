import { Hero } from "@/features/landing/Hero";
import { Promociones } from "@/features/landing/Promociones";
import { BrandStory } from "@/features/landing/BrandStory";
import { FeaturedProducts } from "@/features/landing/FeaturedProducts";
import { Process } from "@/features/landing/Process";
import { Gallery } from "@/features/landing/Gallery";
import { Testimonials } from "@/features/landing/Testimonials";
import { FinalCta } from "@/features/landing/FinalCta";

// Section order fixed by the landing-page spec (hero → ... → CTA final); Hero owns the only h1
export default function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <Hero />
      <Promociones />
      <BrandStory />
      <FeaturedProducts />
      <Process />
      <Gallery />
      <Testimonials />
      <FinalCta />
    </main>
  );
}
