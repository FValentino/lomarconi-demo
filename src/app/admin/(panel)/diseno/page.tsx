import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { StoreDesignForm } from "@/features/admin/StoreDesignForm";
import { requireAdmin } from "@/lib/admin-auth";
import { resolveStoreDesign } from "@/lib/store-design";

export default async function AdminDesignPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [settings, query] = await Promise.all([
    withTenant(admin.tenant_id, () => BusinessSettingsService.get(admin.tenant_id)),
    searchParams,
  ]);

  return (
    <StoreDesignForm
      design={resolveStoreDesign(settings.design_config)}
      businessName={settings.business_name}
      tenantId={settings.id}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}
