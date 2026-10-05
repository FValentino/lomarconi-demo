import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";
import { updateBusinessSettingsAction } from "@/app/admin/actions";
import { AdminField, AdminPanel, AdminPageHeader, AdminNotice, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";

export function BusinessSettingsForm({ settings, notice, error }: {
  settings: BusinessSettingsDTO;
  notice?: string;
  error?: string;
}) {
  return (
    <AdminPanel>
      <AdminPageHeader eyebrow="Datos públicos" title="Negocio" description="Estos datos se muestran en la tienda y se usan para facilitar el contacto." />
      <AdminNotice notice={notice} error={error} />
      <form action={updateBusinessSettingsAction} className="max-w-3xl space-y-5">
        <AdminField label="Dominio de la tienda" name="domain" defaultValue={settings.domain} placeholder="mi-tienda.com" required />
        <AdminField label="Nombre del negocio" name="business_name" defaultValue={settings.business_name} required />
        <div className="grid gap-5 sm:grid-cols-2">
          <AdminField label="WhatsApp (formato internacional)" name="whatsapp_number" defaultValue={settings.whatsapp_number} placeholder="54911…" />
          <AdminField label="Dirección o zona" name="address" defaultValue={settings.address} />
          <AdminField label="Instagram" name="instagram_url" type="url" defaultValue={settings.instagram_url} placeholder="https://instagram.com/…" />
          <AdminField label="Facebook" name="facebook_url" type="url" defaultValue={settings.facebook_url} placeholder="https://facebook.com/…" />
        </div>
        <AdminTextArea label="Horarios de atención" name="business_hours" defaultValue={settings.business_hours} rows={3} />
        <AdminTextArea label="Descripción del negocio" name="description" defaultValue={settings.description} rows={4} />
        <AdminSubmit label="Guardar configuración" />
      </form>
    </AdminPanel>
  );
}