import assert from "node:assert/strict";
import {
  DEFAULT_HERO_VARIANT,
  HERO_VARIANTS,
  resolveHeroVariant,
} from "@/features/landing/hero-variants";

for (const variant of HERO_VARIANTS) {
  assert.equal(resolveHeroVariant(variant), variant);
}

assert.equal(resolveHeroVariant("  CENTERED  "), "centered");
assert.equal(resolveHeroVariant("minimal"), "minimal");
assert.equal(resolveHeroVariant("split-photo"), "split-photo");
assert.equal(resolveHeroVariant(""), DEFAULT_HERO_VARIANT);
assert.equal(resolveHeroVariant("unknown-variant"), DEFAULT_HERO_VARIANT);

console.info("hero-variants: all assertions passed");
