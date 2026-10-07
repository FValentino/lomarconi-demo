Respuestas a los bloques:

BLOQUE 1:

 git status --short
echo "--- lineas de los archivos tocados ---"
wc -l src/lib/business-info.ts src/features/landing/BusinessInfo.tsx \
 src/features/catalogo/ProductGrid.tsx src/shared/whatsapp.ts
echo "--- diff stat ---"
git- diff --sta
 M .env.example
 M package-lock.json
 M package.json
 M src/app/(storefront)/catalogo/[id]/page.tsx
 M src/app/(storefront)/catalogo/page.tsx
 M src/app/(storefront)/layout.tsx
 M src/app/(storefront)/page.tsx
 M src/app/admin/actions.ts
 M src/backend/services/promotion.service.ts
 M src/features/admin/ProductForm.tsx
 M src/features/admin/PromotionForm.tsx
 M src/features/catalogo/CartDrawer.tsx
 M src/features/catalogo/CartPage.tsx
 M src/features/catalogo/CustomOrderCta.tsx
 M src/features/catalogo/ProductCard.tsx
 M src/features/catalogo/ProductGrid.tsx
 M src/features/landing/FeaturedProducts.tsx
 M src/features/landing/FinalCta.tsx
 M src/features/landing/Hero.tsx
 D src/features/landing/data/contact.ts
 M src/features/landing/data/copy.ts
 M src/lib/current-tenant.ts
 M src/shared/FloatingWhatsApp.tsx
 M src/shared/whatsapp.md
 M src/shared/whatsapp.ts
?? scripts/migrations/20261006_row_level_security.sql
?? src/app/admin/upload-actions.ts
?? src/backend/services/imageUpload.service.ts
?? src/backend/storage/
?? src/backend/types/image-upload.type.ts
?? src/features/admin/image-upload/
?? src/features/landing/BusinessInfo.tsx
?? src/lib/business-info.md
?? src/lib/business-info.ts
--- lineas de los archivos tocados ---
   88 src/lib/business-info.ts
   46 src/features/landing/BusinessInfo.tsx
  375 src/features/catalogo/ProductGrid.tsx
   21 src/shared/whatsapp.ts
  530 total
--- diff stat ---
bash: git-: instrucción no encontrada...
Una instrucción similar es: 'git'

BLOQUE 2:

echo "=== business-info.ts ==="
cat src/lib/business-info.ts
echo "=== contact.ts en HEAD (antes) ==="
git show HEAD:src/features/landing/data/contact.ts
echo "=== FinalCta.tsx en HEAD ==="
git show HEAD:src/features/landing/FinalCta.tsx | grep -n "instagram\|Instagram\|socialLinks"
=== business-info.ts ===
import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";
import { resolveWaNumber } from "@/shared/whatsapp";
import { lookupCurrentTenant } from "@/lib/current-tenant";

export interface SocialLink {
  label: string;
  href: string;
}

export interface PublicBusinessInfo {
  whatsappNumber: string;
  socialLinks: SocialLink[];
  businessHours: string | null;
  address: string | null;
}

// Instagram keeps the homepage link it always shipped; Facebook has no historical default, so a
// store with no configured page produces no link at all rather than an anchor that goes nowhere.
const INSTAGRAM_HOME_URL = "https://www.instagram.com/";

const firstNonBlank = (
  ...candidates: (string | null | undefined)[]
): string | undefined => {
  for (const candidate of candidates) {
    const trimmed = candidate?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
};

function resolveSocialLinks(settings: BusinessSettingsDTO | null): SocialLink[] {
  const links = [
    {
      label: "Instagram",
      href: firstNonBlank(
        settings?.instagram_url,
        process.env.NEXT_PUBLIC_INSTAGRAM_URL,
        INSTAGRAM_HOME_URL,
      ),
    },
    {
      label: "Facebook",
      href: firstNonBlank(
        settings?.facebook_url,
        process.env.NEXT_PUBLIC_FACEBOOK_URL,
      ),
    },
  ];
  return links.filter((link): link is SocialLink => Boolean(link.href));
}

const envFallback: PublicBusinessInfo = {
  whatsappNumber: resolveWaNumber(null),
  socialLinks: resolveSocialLinks(null),
  businessHours: null,
  address: null,
};

// Deliberately zero-argument: the storefront layout and each page both need this config, and a
// keyed signature would miss the cache because callers hold different tenant ids. React.cache
// keeps it to one settings query per request.
export const getPublicBusinessInfo = cache(async (): Promise<PublicBusinessInfo> => {
  await connection();
  if (!process.env.DATABASE_URL) return envFallback;

  try {
    const { tenant, reachable } = await lookupCurrentTenant();
    // An unreachable database or a host with no store serves the env/hardcoded fallback, the same
    // way the catalog and promotions readers degrade.
    if (!reachable || !tenant) return envFallback;

    const settings = await BusinessSettingsService.get(tenant.id);
    return {
      whatsappNumber: resolveWaNumber(settings.whatsapp_number),
      socialLinks: resolveSocialLinks(settings),
      businessHours: settings.business_hours?.trim() || null,
      address: settings.address?.trim() || null,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[business-info] settings query failed, serving env fallback: ${message}`, error);
    return envFallback;
  }
=== contact.ts en HEAD (antes) ===
export const socialLinks = [
  { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/" },
  { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "" },
].filter((link) => link.href);
=== FinalCta.tsx en HEAD ===
4:import { socialLinks } from "@/features/landing/data/contact";
31:              href={socialLinks.find((link) => link.label === "Instagram")?.href ?? "https://www.instagram.com/"}
32:              aria-label="Visitar Instagram"
39:              Instagram



BLOQUE 3:

valentinofarias@fedora:~/Escritorio/proyectos/abrazoDeOso/abrazo-de-oso$ npx tsc --noEmit; echo "tsc exit=$?"

tsc exit=0
valentinofarias@fedora:~/Escritorio/proyectos/abrazoDeOso/abrazo-de-oso$ npm run lint; echo "lint exit=$?"

> abrazo-de-oso@0.1.0 lint
> eslint

lint exit=0
valentinofarias@fedora:~/Escritorio/proyectos/abrazoDeOso/abrazo-de-oso$ npm run build 2>&1 | tail -20 buil
tail: no se puede abrir 'buil' para lectura: No existe el fichero o el directorio
valentinofarias@fedora:~/Escritorio/proyectos/abrazoDeOso/abrazo-de-oso$ ^[[200~npm run test:slug^[[D^[[D^[[C^Z^C^C   
valentinofarias@fedora:~/Escritorio/proyectos/abrazoDeOso/abrazo-de-oso$ npm run test:slug

> abrazo-de-oso@0.1.0 test:slug
> tsx -r tsconfig-paths/register scripts/test-slug.ts

Slug checks passed.
valentinofarias@fedora:~/Escritorio/proyectos/abrazoDeOso/abrazo-de-oso$ npm run test:errors

> abrazo-de-oso@0.1.0 test:errors
> tsx -r tsconfig-paths/register scripts/test-error-mapping.ts

Error mapping checks passed.

