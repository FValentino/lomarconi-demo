# Brand Foundation Specification

## Purpose

Visual identity system for Abrazo de Oso: Tailwind v4 design tokens, typography, shared UI primitives, and the centralized image registry that makes placeholder→real-photo swaps a single edit. Landing, catalogo, and whatsapp-cta build on this foundation.

## Requirements

### Requirement: Design Tokens

The system MUST define brand tokens via Tailwind v4 `@theme` in the global stylesheet: primary `#C8A58A`, secondary `#E9D7CF`, background `#FAF7F4`, text `#4A3A33`, accent `#D98E8E`, organic radii in the 16–24px range, and soft shadow tokens. Body text `#4A3A33` on background `#FAF7F4` MUST meet ≥4.5:1 contrast. Accent `#D98E8E` MUST NOT be used as a text foreground (2.4:1 fails AA). White text on primary `#C8A58A` (2.27:1) MUST NOT be used at normal text sizes; primary-background surfaces MUST use a darker foreground such as `#4A3A33` or large-text sizing (≥3:1).

#### Scenario: Token resolution

- GIVEN the global stylesheet with `@theme` tokens
- WHEN a page renders using token utility classes
- THEN computed colors equal the registered hex values AND radii fall within 16–24px

#### Scenario: Body contrast

- GIVEN body text on the background surface
- WHEN rendered
- THEN contrast is ≥4.5:1

#### Scenario: Low-contrast surfaces

- GIVEN the accent or primary color used as a background
- WHEN text is placed on it
- THEN foreground contrast is ≥4.5:1 (≥3:1 for large text) OR a darker foreground (e.g. `#4A3A33`) is used

### Requirement: Typography & Document Language

The root layout MUST load Cormorant Garamond for headings and Inter for body text via `next/font/google`, MUST set `<html lang="es">`, and MUST expose both families as theme utilities. Font loading MUST use Next font self-hosting behavior (no layout shift, no external runtime requests).

#### Scenario: Root layout

- GIVEN the rendered site
- WHEN inspecting the root `<html>` element
- THEN `lang="es"` is set AND both fonts load without layout shift

#### Scenario: Family application

- GIVEN a heading and body text pair
- WHEN rendered
- THEN the heading uses Cormorant Garamond and the body uses Inter

### Requirement: Shared UI Primitives

The system MUST provide PrimaryButton (primary background, high-contrast foreground, radius 16–24px), SecondaryButton (thin border, transparent background), and a section shell. Interactive primitives MUST render as anchors when an `href` is provided and as buttons otherwise, MUST show a visible `focus-visible` indicator, and MUST be operable by keyboard alone. Implementation files MUST stay within 300 lines (repo rule); complex modules MUST get a companion `.md` in their folder.

#### Scenario: Link vs button

- GIVEN a CTA with an `href`
- WHEN rendered
- THEN it produces an anchor styled as a button

#### Scenario: Keyboard focus

- GIVEN a keyboard user tabbing through the page
- WHEN focus lands on a primitive
- THEN a visible focus indicator is shown

### Requirement: Image Registry

The system MUST centralize image references in per-feature typed registries (landing, catalogo) exposing stable keys, aspect ratio, and alt text. Replacing a placeholder with a real photo MUST require exactly one edit in the registry entry, with no component changes.

#### Scenario: Photo swap

- GIVEN a catalog product using a placeholder image
- WHEN its registry entry is updated to the real photo
- THEN all usages render the new photo without component edits

#### Scenario: Alt text

- GIVEN any registry entry consumed by an image element
- WHEN it renders
- THEN descriptive alt text is always present