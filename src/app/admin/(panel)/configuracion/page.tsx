import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { BusinessSettingsForm } from "@/features/admin/BusinessSettingsForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminSettingsPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [settings, query] = await Promise.all([
    withTenant(admin.tenant_id, () => BusinessSettingsService.get(admin.tenant_id)),
    searchParams,
  ]);
  return (
    <BusinessSettingsForm
      settings={settings}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}