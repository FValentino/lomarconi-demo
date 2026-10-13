// Warm, non-ecommerce opener for /catalogo — owns the page's only h1
// (page metadata title is "Catálogo", so heading text stays in sync).
export function CatalogHero() {
  return (
    <section aria-labelledby="catalogo-heading" className="texture-linen">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink/80">
          Nuestros tejidos
        </p>
        <h1
          id="catalogo-heading"
          className="mt-2 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl"
        >
          Catálogo
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
          Cada pieza se teje a mano, una por una. Elegí tu favorita y consultanos por
          WhatsApp: la hacemos realidad para vos.
        </p>
      </div>
    </section>
  );
}