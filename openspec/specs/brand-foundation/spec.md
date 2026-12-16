# Brand Foundation Specification

## Purpose

Visual identity system for the store template: Tailwind v4 design tokens, typography, shared UI primitives, and the per-store font/texture registries. Landing, catalogo and whatsapp-cta build on this foundation.

## Requirements

### Requirement: Design Tokens

The system MUST define neutral template tokens via Tailwind v4 `@theme` in the global stylesheet: primary `#111827`, secondary `#f3f4f6`, background `#ffffff`, text `#111827`, accent `#6b7280`, surface `#ffffff`, a `1rem` card radius, a `0.75rem` button radius and a soft shadow token. Body text `#111827` on background `#ffffff` MUST meet ≥4.5:1 contrast. Per-store overrides are validated by `storeDesignConfigSchema`; any store-defined palette MUST keep foreground/background contrast at ≥4.5:1 (≥3:1 for large text).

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
- THEN foreground contrast is ≥4.5:1 (≥3:1 for large text) OR a darker foreground is used

### Requirement: Typography & Document Language

The root layout MUST load Inter and Cormorant Garamond via `next/font/google`, MUST set `<html lang="es">`, and MUST expose both families as theme utilities. The body defaults to Inter; the display font is resolved per store from the font registry (Inter by default). Font loading MUST use Next font self-hosting behavior (no layout shift, no external runtime requests).

#### Scenario: Root layout

- GIVEN the rendered site
- WHEN inspecting the root `<html>` element
- THEN `lang="es"` is set AND both fonts load without layout shift

#### Scenario: Family application

- GIVEN a heading and body text pair
- WHEN rendered
- THEN the body uses Inter and the heading uses the store display font (Inter when unset)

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