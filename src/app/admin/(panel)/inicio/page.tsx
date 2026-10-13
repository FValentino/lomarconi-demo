import { HomeContentService } from "@/backend/services/home-content.service";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import { withTenant } from "@/backend/db/tenant-scope";
import { HomeContentForm } from "@/features/admin/HomeContentForm";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminHomeContentPage({ searchParams }: {
  searchParams: Promise<{ notice?: string | string[]; error?: string | string[] }>;
}) {
  const admin = await requireAdmin();
  const [homeContent, settings, query] = await Promise.all([
    withTenant(admin.tenant_id, () => HomeContentService.get(admin.tenant_id)),
    withTenant(admin.tenant_id, () => BusinessSettingsService.get(admin.tenant_id)),
    searchParams,
  ]);
  return (
    <HomeContentForm
      content={homeContent.content}
      sections={settings}
      ownerId={admin.tenant_id}
      notice={Array.isArray(query.notice) ? query.notice[0] : query.notice}
      error={Array.isArray(query.error) ? query.error[0] : query.error}
    />
  );
}
