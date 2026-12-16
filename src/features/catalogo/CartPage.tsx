"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buildWaLink } from "@/shared/whatsapp";
import { useCart } from "@/features/catalogo/CartProvider";

export function CartPage() {
  const { items, removeItem, whatsappNumber } = useCart();
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const orderMessage = [
    `¡Hola Lorena!${name.trim() ? ` Soy ${name.trim()}.` : ""}`,
    eventType ? `Quiero consultarte por un vestido para ${eventType.toLowerCase()}.` : "Quiero consultarte por un vestido a medida.",
    `Fecha del evento: ${eventDate || "A confirmar"}`,
    "",
    "Estos son los diseños que me inspiraron:",
    ...items.map(({ product }) => `- ${product.name} (${product.category})`),
    "",
    `Comentarios: ${comments.trim() || "Sin comentarios por ahora."}`,
    "",
    "Me gustaría coordinar una entrevista. ¡Gracias!",
  ].join("\n");
  const waHref = buildWaLink(orderMessage, whatsappNumber);

  return (
    <main id="contenido" tabIndex={-1}>
      <section aria-labelledby="cart-heading" className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <p className="text-sm font-medium text-accent">Diseños guardados</p>
          <h1 id="cart-heading" className="mt-2 font-display text-5xl font-medium text-ink sm:text-6xl">
            Mi consulta
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">
            Guardá los diseños que te inspiran y contame sobre tu evento. Esto no es una compra. Lorena te responde por WhatsApp para coordinar tu entrevista.
          </p>

          {items.length === 0 ? (
            <div className="mt-10 border-y border-ink/15 py-12">
              <p className="font-display text-3xl text-ink">Todavía no guardaste ningún diseño.</p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/70">
                Mirá los trabajos y guardá los que te gustaría conversar en la entrevista.
              </p>
              <Link href="/trabajos" className="mt-6 inline-flex min-h-11 items-center border-b border-ink text-sm font-medium text-ink">
                Ver trabajos
              </Link>
            </div>
          ) : (
            <>
              <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
                {items.map(({ product }) => (
                  <li key={product.id} className="flex items-center gap-4 py-5">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      width={96}
                      height={120}
                      className="size-20 object-cover sm:size-24"
                      unoptimized={typeof product.image === "string"}
                    />
                    <div className="min-w-0 flex-1">
                      <Link href={`/trabajo/${product.id}`} className="font-display text-2xl font-medium text-ink hover:underline">
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm text-ink/70">{product.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="min-h-11 px-2 text-sm text-ink/70 underline underline-offset-4 hover:text-ink"
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-ink/15 pt-8">
                <h2 className="font-display text-3xl font-medium text-ink">Contame sobre tu evento</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-ink">Tu nombre <span className="font-normal text-ink/60">(opcional)</span></span>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      className="min-h-12 w-full border border-ink/25 bg-surface px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-ink">Tipo de evento <span className="font-normal text-ink/60">(opcional)</span></span>
                    <select
                      value={eventType}
                      onChange={(event) => setEventType(event.target.value)}
                      className="min-h-12 w-full border border-ink/25 bg-surface px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <option value="">Elegí una opción</option>
                      <option value="Novia">Novia</option>
                      <option value="Quinceañera">Quinceañera</option>
                      <option value="Egresada">Egresada</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-ink">Fecha del evento <span className="font-normal text-ink/60">(opcional)</span></span>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(event) => setEventDate(event.target.value)}
                      className="min-h-12 w-full border border-ink/25 bg-surface px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-ink">Comentario <span className="font-normal text-ink/60">(opcional)</span></span>
                    <textarea
                      rows={4}
                      value={comments}
                      onChange={(event) => setComments(event.target.value)}
                      className="w-full border border-ink/25 bg-surface px-3 py-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      placeholder="Contame qué te gustó de estos diseños o qué estás imaginando."
                    />
                  </label>
                </div>
              </div>

              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink/75">
                Esto no es una compra. Lorena te responde por WhatsApp para coordinar tu entrevista.
              </p>

              <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                <Link href="/trabajos" className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-ink underline underline-offset-4">
                  Seguir viendo trabajos
                </Link>
                {waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSubmitted(true)}
                    className="inline-flex min-h-12 items-center justify-center bg-primary px-6 py-3 font-medium text-on-primary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    Enviar mi consulta por WhatsApp
                  </a>
                ) : (
                  <p className="max-w-md text-sm leading-relaxed text-ink/70">
                    WhatsApp todavía no está configurado. Podés guardar tu selección y completar este paso cuando el número esté disponible.
                  </p>
                )}
              </div>

              {submitted ? (
                <p className="mt-6 border-l-2 border-accent bg-secondary/40 px-4 py-3 text-sm leading-relaxed text-ink/80" role="status">
                  Se abrió WhatsApp con tu mensaje. Cuando lo envíes, Lorena te va a responder para coordinar la entrevista.
                </p>
              ) : null}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
