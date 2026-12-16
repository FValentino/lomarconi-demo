# WhatsApp CTA Specification

## Purpose

Single source for WhatsApp deep links: a centralized business number, pre-composed Spanish messages, and accessible anchor rendering. No forms.

## Requirements

### Requirement: Centralized Number Configuration

The system MUST resolve the WhatsApp business number from a single configuration point (environment-backed, with a documented default placeholder). All CTAs across landing, catalogo, and elsewhere MUST use this config — per-component hard-coded numbers MUST NOT appear.

#### Scenario: Number configured

- GIVEN the environment provides the business number
- WHEN any CTA renders
- THEN the generated link contains that exact number

#### Scenario: Number unset

- GIVEN no environment number
- WHEN a CTA renders
- THEN the documented default placeholder is used and the page renders without error

### Requirement: Deep-Link Builder

The system MUST provide a helper that builds `https://wa.me/{number}?text={message}` with proper URL encoding of Spanish text (accents, spaces, punctuation). It MUST support message templates: general CTA, custom-order, and per-product. The custom-order message MUST be pre-composed (e.g. "¡Hola Lorena! Me gustaría conversar sobre un vestido a medida.") requiring no form input.

#### Scenario: Encoding

- GIVEN the message "¿Buscás un regalo único?"
- WHEN the helper builds the link
- THEN the `text` parameter is URL-encoded and accents are preserved in the decoded message

#### Scenario: Per-product message

- GIVEN a product name
- WHEN its WhatsApp message is generated
- THEN the link names the product and encodes correctly

#### Scenario: Custom order

- GIVEN the custom-order CTA
- WHEN activated
- THEN a wa.me link opens with the pre-composed custom-order message and no form is required

### Requirement: Accessible Rendering

WhatsApp CTAs MUST render as anchors with `target="_blank"`, `rel="noopener noreferrer"`, a descriptive `aria-label`, visible focus state, and native keyboard activation (Enter works on links). Contrast and focus styles MUST follow brand-foundation tokens and primitives.

#### Scenario: Anchor attributes

- GIVEN a rendered WhatsApp CTA
- WHEN inspecting the anchor
- THEN `rel="noopener noreferrer"` and a descriptive `aria-label` are present

#### Scenario: Keyboard open

- GIVEN a keyboard-only user
- WHEN activating the CTA with Enter
- THEN wa.me opens in a new tab, matching pointer-click behavior