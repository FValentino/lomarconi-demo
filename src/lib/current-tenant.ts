import "server-only";

import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

export async function getCurrentTenant(): Promise<BusinessSettingsDTO | null> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  return BusinessSettingsService.resolveByHost(host);
}

export async function requireCurrentTenant(): Promise<BusinessSettingsDTO> {
  const tenant = await getCurrentTenant();
  if (!tenant) throw new Error("No hay una tienda activa configurada para este dominio.");
  return tenant;
}

export async function requirePublicTenant(): Promise<BusinessSettingsDTO | null> {
  if (!process.env.DATABASE_URL) return null;

  const tenant = await getCurrentTenant();
  if (!tenant) notFound();
  return tenant;
}