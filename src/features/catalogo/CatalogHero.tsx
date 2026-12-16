export function CatalogHero() {
  return (
    <section aria-labelledby="catalogo-heading" className="bg-secondary">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="text-sm font-medium text-ink">Diseños de referencia</p>
        <h1
          id="catalogo-heading"
          className="mt-2 font-display text-5xl font-medium leading-tight text-ink sm:text-6xl"
        >
          Vestidos para imaginar tu próximo momento.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
          Cada modelo es un punto de partida. El diseño final se conversa y se adapta a vos.
        </p>
      </div>
    </section>
  );
}