import assert from "node:assert/strict";

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`ok - ${name}`);
  } catch (error) {
    console.error(`not ok - ${name}`);
    throw error;
  }
}

async function main() {
  const { resolveWaNumber, buildWaLink, waMessages } = await import("../src/shared/whatsapp");
  const { getConfirmedBusinessHours } = await import("../src/lib/public-business-details");
  const { imageMedia } = await import("../src/storefront/media");

  test("resolveWaNumber returns null for missing values", () => {
    assert.equal(resolveWaNumber(null), null);
    assert.equal(resolveWaNumber(undefined), null);
    assert.equal(resolveWaNumber(""), null);
    assert.equal(resolveWaNumber("   "), null);
  });

  test("resolveWaNumber trims a configured value", () => {
    assert.equal(resolveWaNumber(" 5491112345678 "), "5491112345678");
  });

  test("buildWaLink returns null when WhatsApp is unconfigured", () => {
    assert.equal(buildWaLink(waMessages.general, null), null);
    assert.equal(buildWaLink(waMessages.general, undefined), null);
    assert.equal(buildWaLink(waMessages.general, ""), null);
    assert.equal(buildWaLink(waMessages.general, "   "), null);
    assert.equal(buildWaLink(waMessages.general, "abc"), null);
  });

  test("buildWaLink strips formatting and encodes the message", () => {
    const href = buildWaLink("¡Hola! Quiero consultar por: oso ñandú", "+54 9 11 0000-0000");
    assert.equal(
      href,
      "https://wa.me/5491100000000?text=%C2%A1Hola!%20Quiero%20consultar%20por%3A%20oso%20%C3%B1and%C3%BA",
    );
  });

  test("interview links use the requested prefilled message", () => {
    assert.equal(
      buildWaLink(waMessages.interview, "+54 9 11 1234-5678"),
      "https://wa.me/5491112345678?text=Hola%20Lorena%2C%20quer%C3%ADa%20coordinar%20una%20entrevista",
    );
  });

  test("unconfirmed business hours stay private", () => {
    assert.equal(getConfirmedBusinessHours(null), null);
    assert.equal(getConfirmedBusinessHours(" Horario a confirmar "), null);
    assert.equal(getConfirmedBusinessHours("Lunes a viernes de 10 a 18 h"), "Lunes a viernes de 10 a 18 h");
  });

  test("imageMedia maps a string image source", () => {
    assert.deepEqual(imageMedia({ src: "/hero.jpg", alt: "Hero", aspect: "4/5" }), {
      type: "image",
      src: "/hero.jpg",
      alt: "Hero",
      aspect: "4/5",
    });
  });

  test("imageMedia maps a StaticImageData-like source object", () => {
    assert.deepEqual(
      imageMedia({
        src: { src: "/_next/static/media/hero.abc123.jpg", width: 1200, height: 1500 },
        alt: "Hero",
        aspect: "4/5",
      }),
      {
        type: "image",
        src: "/_next/static/media/hero.abc123.jpg",
        alt: "Hero",
        aspect: "4/5",
      },
    );
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
