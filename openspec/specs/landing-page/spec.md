# Landing Page Specification

## Purpose

The public home page: 7 sections with the approved Rioplatense (voseo) copy conveying artisanal warmth, with restrained motion, mobile-first layout, and WhatsApp-based conversion.

## Requirements

### Requirement: Home Sections

The home page MUST render, in order: hero, sobre la marca, productos destacados, proceso de creación, galería, testimonios, and CTA final. The document MUST contain exactly one `h1` (hero). Copy MUST match the approved Spanish text verbatim:

- Hero heading: "Amigurumis tejidos a mano que cuentan historias"
- Hero subcopy: "Creaciones únicas realizadas con dedicación, paciencia y amor para acompañar momentos especiales."
- Hero CTAs: "Ver catálogo" → `/catalogo`; "Consultar por WhatsApp" → wa.me via whatsapp-cta
- Featured products: Amigurumis, Sonajeros, Regalos personalizados, Productos para bebés
- Process steps with artisan iconography: "Elegís tu diseño" → "Se confecciona a mano" → "Se entrega o envía"
- Final CTA: "¿Buscás un regalo único?" + "Consultar por WhatsApp"

Section copy SHOULD be data-driven (arrays) to ease a future CMS migration.

#### Scenario: Section order

- GIVEN the home page
- WHEN it renders
- THEN all 7 sections appear in the specified order with the approved copy verbatim

#### Scenario: Hero heading & CTAs

- GIVEN the rendered page
- WHEN scanning headings and hero actions
- THEN exactly one `h1` exists AND "Ver catálogo" navigates to `/catalogo` while the WhatsApp CTA opens wa.me with a pre-composed message

### Requirement: Motion

Animations MUST be limited to fade-in and scroll-reveal. Parallax, marquees, auto-play, and flashy effects MUST NOT be used. A reveal MUST trigger once when the element enters the viewport and never leave content permanently hidden. All animation MUST respect `prefers-reduced-motion` by showing content fully visible without transitions.

#### Scenario: Reduced motion

- GIVEN `prefers-reduced-motion: reduce`
- WHEN the page loads
- THEN all content is fully visible and no animation plays

#### Scenario: Scroll reveal

- GIVEN default motion preferences
- WHEN an element enters the viewport
- THEN a fade/reveal plays once and the element stays visible

### Requirement: Responsive & Mobile-First

Layout MUST be mobile-first (base styles target small viewports, enhanced at tablet/desktop breakpoints) and MUST NOT produce horizontal scrolling at any viewport ≥320px. The gallery MUST render as a masonry arrangement at all breakpoints without overflow. Interactive targets MUST be at least 44×44px.

#### Scenario: Mobile viewport

- GIVEN a 320–639px viewport
- WHEN the page renders
- THEN layout is single-column with no horizontal scrollbar

#### Scenario: Desktop viewport

- GIVEN a ≥1024px viewport
- WHEN the page renders
- THEN sections expand to multi-column layouts and the masonry gallery, with no overflow

### Requirement: Accessibility

The page MUST be navigable by assistive technology: semantic heading hierarchy, alt text for every image (via the image registry), and meaningful link text. All CTAs MUST inherit focus-visible and keyboard behavior from brand-foundation primitives. Text contrast MUST follow brand-foundation token requirements.

#### Scenario: Screen reader

- GIVEN a screen reader user
- WHEN navigating the home page
- THEN sections are announced via headings and every image carries alt text

#### Scenario: Keyboard navigation

- GIVEN a keyboard-only user
- WHEN tabbing through the page
- THEN every CTA is reachable and shows a visible focus state