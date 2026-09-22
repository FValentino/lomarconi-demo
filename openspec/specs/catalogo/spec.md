# Catalogo Specification

## Purpose

The `/catalogo` route: a product listing driven by typed local data (no CMS or database) with indicative prices ("desde $X") and per-product WhatsApp contact.

## Requirements

### Requirement: Catalog Route & Typed Data

The system MUST render `/catalogo` (page metadata in Spanish, e.g. "Catálogo") from strongly typed local data in `src/features/catalogo`. The product model MUST be an explicit interface (id, name, description, price from, image reference, alt text, WhatsApp message) with no `any`. Adding or removing a product MUST require editing only the typed data module. Implementation files MUST stay within 300 lines; product data MUST live in its own module.

#### Scenario: Listing renders

- GIVEN the typed product array
- WHEN visiting `/catalogo`
- THEN every product renders as a card

#### Scenario: Accented copy

- GIVEN a product description containing Spanish accents
- WHEN it renders
- THEN text displays correctly (UTF-8, no encoding artifacts)

### Requirement: Indicative Prices

Each card with a known minimum price MUST display it as "desde $X" formatted per es-AR locale (e.g. "desde $12.000"). A product without a set price MUST NOT show "desde"; it MUST display "Precio a consultar" linking to WhatsApp instead.

#### Scenario: Price present

- GIVEN a product with a minimum price of 12000
- WHEN the card renders
- THEN it shows "desde $12.000"

#### Scenario: Price absent

- GIVEN a product without a price
- WHEN the card renders
- THEN "Precio a consultar" is shown and no misleading "desde" appears

### Requirement: Per-Product WhatsApp CTA

Every card MUST include a WhatsApp action that generates a wa.me deep link pre-composed with that product's name via the whatsapp-cta helper. The action MUST be an accessible anchor: descriptive `aria-label`, `target="_blank"`, `rel="noopener noreferrer"`, visible focus state, and keyboard activation.

#### Scenario: Message composition

- GIVEN a product card
- WHEN its WhatsApp action is activated
- THEN a wa.me link opens with the URL-encoded message naming the product

#### Scenario: Keyboard activation

- GIVEN a keyboard user focusing a card's WhatsApp action
- WHEN pressing Enter
- THEN the deep link opens, matching pointer behavior

### Requirement: Card Layout & Responsiveness

Cards MUST form a responsive grid: 1 column on mobile, 2 on tablet, 3 on desktop, with no horizontal scroll. Each card image MUST use registry-provided alt text, and every interactive element inside a card MUST be individually focusable.

#### Scenario: Mobile grid

- GIVEN a 320px viewport
- WHEN `/catalogo` renders
- THEN cards stack in one column with no horizontal scroll

#### Scenario: Desktop grid

- GIVEN a ≥1024px viewport
- WHEN `/catalogo` renders
- THEN cards arrange in a 3-column grid without overflow