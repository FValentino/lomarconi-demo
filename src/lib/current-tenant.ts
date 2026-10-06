import "server-only";

import { cache } from "react";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

export interface TenantLookup {
  tenant: BusinessSettingsDTO | null;
  // "could not ask the database" is not "this host has no tenant": collapsing the two turns a
  // database outage into a false 404 and hides a real incident.
  reachable: boolean;
}

// React.cache scopes the memo to one request: the storefront layout and every page resolve the
// same tenant, and without this each of them would re-query the same row.
export const lookupCurrentTenant = cache(async (): Promise<TenantLookup> => {
  // `headers()` stays outside the try because it throws Next.js control-flow errors (dynamic
  // bailouts, cache-scope violations) that must reach the framework, not be read as an outage.
  const requestHeaders = await headers();
  const host = requestHeaders.get("host")?.trim() || requestHeaders.get("x-forwarded-host")?.trim() || null;

  try {
    return { tenant: await BusinessSettingsService.resolveByHost(host), reachable: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[current-tenant] tenant lookup failed for host "${host}": ${message}`, error);
    return { tenant: null, reachable: false };
  }
});

export async function getCurrentTenant(): Promise<BusinessSettingsDTO | null> {
  return (await lookupCurrentTenant()).tenant;
}

export async function requireCurrentTenant(): Promise<BusinessSettingsDTO> {
  const { tenant, reachable } = await lookupCurrentTenant();
  if (!reachable) throw new Error("No se pudo consultar la base de datos para resolver la tienda activa.");
  if (!tenant) throw new Error("No hay una tienda activa configurada para este dominio.");
  return tenant;
}

export async function requirePublicTenant(): Promise<BusinessSettingsDTO | null> {
  if (!process.env.DATABASE_URL) return null;

  const { tenant, reachable } = await lookupCurrentTenant();
  // A failed lookup degrades to fallback content; only a reachable database with no match is a 404.
  if (reachable && !tenant) notFound();
  return tenant;
}
