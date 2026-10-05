import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/admin-auth";
import { PanelNavigation } from "@/features/admin/PanelNavigation";

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-background">
      <PanelNavigation name={user.name ?? user.email} />
      {children}
    </div>
  );
}