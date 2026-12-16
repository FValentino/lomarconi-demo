import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/admin-auth";
import { getCurrentTenant } from "@/lib/current-tenant";
import { PanelNavigation } from "@/features/admin/PanelNavigation";
import { AdminContent } from "@/features/admin/AdminContent";

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  const tenant = await getCurrentTenant();

  return (
    <div className="min-h-screen bg-background lg:grid lg:h-screen lg:grid-cols-[18rem_minmax(0,1fr)] lg:overflow-hidden">
      <PanelNavigation
        brandName={tenant?.business_name.trim() || "Panel"}
        name={user.name ?? user.email}
      />
      <AdminContent>{children}</AdminContent>
    </div>
  );
}