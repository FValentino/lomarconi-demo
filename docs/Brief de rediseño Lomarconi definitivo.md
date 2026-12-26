# Brief de rediseño Lomarconi

23 dic 2026 · @Valu

Especificación en texto para dejar el repo `FValentino/lomarconi-demo` como la última propuesta. No requiere ver imágenes.

## Atajo recomendado

Si tenés el último `rediseno-rosa-bordo.patch`, no hace falta reimplementar nada. Sobre una copia limpia de `main`:

```bash
git checkout -b rediseno
git apply ruta/al/rediseno-rosa-bordo.patch
npm ci
npm run dev
```

Incluye la opción A y las fotos ya recortadas. Lo que sigue sirve si el parche no está o no aplica.

## Reglas

- Next.js App Router, TypeScript y Tailwind. Modo demo: sin `DATABASE_URL`.
- Hacer una sección por vez y correr `npx tsc --noEmit` y `npx eslint src` al terminar cada una.
- No tocar `/admin`, la base de datos ni `main`.
- Usar colores del tema (`primary`, `secondary`, `accent`, `surface`, `background`, `ink`), nunca hexadecimales en componentes.
- Celular: hasta 639 px. Menú lateral: desde 1024 px (`lg`).

## 1. Colores y datos demo

Archivo: `src/storefront/demo.ts`.

- `background` #E9E8E8, `secondary` #DFC2B4, `accent` #FEE6C4, `surface` #FFFFFF, `foreground`, `ink` y `primary` #000000, `onPrimary` #FFFFFF.
- Opción B (con bordó): cambiar solo `primary` a #6B1E33.
- En `design.layout`: `sectionOrder: ["proceso","historia","destacados","promociones","testimonios","galeria","negocio","contacto"]`.
- `isFeatured: true` solo en Bruma, Cielo, Noche y Olivia.
- En los componentes de `src/features/landing/`, reemplazar colores hexadecimales fijos por los del tema.

## 2. Recorte de fotos

Las originales tienen flechas y puntos de Instagram. Ejecutar este script desde la raíz (requiere Pillow) y apuntar `demo.ts` a `/images/recortes/<nombre>.jpg`:

```python
from PIL import Image
import os
os.makedirs("public/images/recortes", exist_ok=True)
base = "public/images/WhatsApp Image 2026-12-16 at 11.05.07 AM%s.jpeg"
for name, suf in [("bruma",""),("cielo","(1)"),("luz","(2)"),("olivia","(3)"),("alba","(4)"),("noche","(5)")]:
    im = Image.open(base % suf).convert("RGB")
    w, h = im.size
    f = (.10,.235,.90,.765) if name == "luz" else (.09,.015,.91,.915)
    im.crop((int(w*f[0]), int(h*f[1]), int(w*f[2]), int(h*f[3]))).save(f"public/images/recortes/{name}.jpg", quality=92)
```

## 3. Menú

- Enlaces, en orden: Inicio `/`, Proceso `/#proceso`, Lorena `/#historia`, Trabajos `/#trabajos`, La noche `/la-noche`, Preguntas frecuentes `/preguntas-frecuentes`, Mi reunión `/#contacto`.
- Escritorio: nuevo `src/shared/Navbar/SideRail.tsx`, columna fija izquierda de 128 px, fondo `surface`, borde derecho `secondary`. Arriba "LM" en tipografía display, al medio los enlaces numerados 01 a 07, abajo "ALTA COSTURA" chico y espaciado.
- La sección activa lleva borde izquierdo y texto `primary`. Incluir "Saltar al contenido".
- Desde 1024 px ocultar la barra superior, dar `padding-left` de 128 px al contenido y `scroll-padding-top: 0`.
- Celular: barra superior actual con fondo `surface`.
- Si `sections.galeria` es falso, ocultar "La noche" en todos los menús.

## 4. Inicio

Archivo: `src/app/(storefront)/page.tsx`. Orden: portada, proceso, quién está detrás, trabajos seleccionados, contacto. Quitar las categorías (`DressCategories`) y la galería del inicio. Respetar las opciones `sections` de la tienda.

## 5. Portada

Archivo: `Hero.tsx`, variante `split-photo`; `page.tsx` le pasa `brandName`.

- `h1`: "Lomarconi" en display grande color `primary`; debajo "ALTA COSTURA" en sans, mayúsculas, muy espaciado. Salen de separar el nombre en el primer espacio.
- Debajo: línea corta `primary`, la frase del título actual ("Tu mejor versión no se compra…") y botones "Ver trabajos" y "Cómo trabajo".
- Sin el párrafo descriptivo.
- Escritorio: alto mínimo 28rem; texto a la izquierda, foto actual de portada a la derecha (68% del ancho) con degradado hacia `background`.
- Celular: foto arriba (24% del alto, mínimo 10rem), después texto. Solo el botón "Ver trabajos".

## 6. Cómo trabajo

Archivo: `Process.tsx`. Fondo `accent`, todo centrado.

- Título: "Cómo trabajo, paso a paso".
- Seis pasos, cada uno con círculo `primary` numerado, ícono actual, título y detalle corto. Sin párrafos largos.
- Grilla: 2 columnas en celular, 3 desde 640 px, 6 desde 1024 px. Sin acordeón ni foto.
- Detalles: "1 hora, presencial", "2 a 3 encuentros", "Presupuesto a medida", "Con telas seleccionadas", "5 pruebas · cada 10 días", "Lista 15 días antes".
- Enlace al final: "Ver el proceso completo →" a `/como-trabajamos`.

## 7. Quién está detrás

Archivo: `BrandStory.tsx`, con `id="historia"`.

- Foto actual de Lorena (4:5, marco blanco) a la izquierda y texto a la derecha; en celular, apilado y centrado.
- Título "Quién está detrás" y línea corta `secondary`.
- Texto exacto, en `demo.ts`: "Soy Lorena. Desde 2013 diseño vestidos a medida para novias, quinceañeras y egresadas, bajo la filosofía de que cada mujer merece un vestido que la haga sentir tan única como su evento."
- Botón "Conocé mi historia →" a `/lorena`.

## 8. Trabajos seleccionados

Archivo: `FeaturedProducts.tsx`, con `id="trabajos"`, fondo `surface`.

- Máximo 4, sin filtros: foto 4:5, nombre y categoría centrados; enlazan a `/trabajo/<id>`.
- Grilla: 2 columnas en celular, 4 desde 1024 px.
- Botones: "Ver todos los trabajos" (`/trabajos`, relleno `primary`) y "La noche de las clientas" (`/la-noche`, con borde), solo si hay galería.

## 9. Página La noche de las clientas

- Nueva ruta `src/app/(storefront)/la-noche/page.tsx` y agregarla al `sitemap.ts`.
- `h1` "La noche de las clientas"; bajada "El vestido puesto, en el día para el que fue hecho."
- Fotos de la galería actual en grilla 4:5 con marco blanco: 2 columnas en celular, 3 en escritorio. Al tocar se amplían con `PhotoLightbox`.
- Devolver `notFound()` si la galería está apagada o vacía.

## 10. Contacto, botón y pie

- `ContactSection.tsx`: fondo `secondary`, centrado. Título y texto actuales, botones "Pedí tu entrevista" e "Instagram". Sin tarjetas de dirección ni respuesta.
- `FloatingWhatsApp.tsx`: botón redondo de 56 px, `primary`, abajo a la derecha, visible desde el inicio y oculto al llegar a contacto. En demo, usar `DEMO_WHATSAPP_NUMBER` si no hay número.
- `Footer.tsx`: mínimo y centrado sobre `surface`: nombre, enlaces a Trabajos, La noche, Cómo trabajamos, Lorena, Preguntas frecuentes, Mi consulta e Instagram, derechos y crédito actual.

## Verificación

- [ ] Pasan `tsc`, `eslint` y `npm run build`
- [ ] Pasan `test:storefront`, `test:hero-variants`, `test:store-design`, `test:section-visibility` y `test:home-content`
- [ ] Una persona revisa a 1440 px y 390 px, porque el modelo no puede ver el resultado

## Pendientes antes de publicar

- [ ] Elegir opción A o B
- [ ] Pedir más fotos: La noche y Trabajos hoy usan las mismas
- [ ] Cargar el número real de WhatsApp
