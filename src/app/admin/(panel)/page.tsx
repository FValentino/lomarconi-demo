import Link from "next/link";
import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { AdminPageHeader, AdminPanel } from "@/features/admin/AdminComponents";
import { requireAdmin } from "@/lib/admin-auth";

const areas = [
  { href: "/admin/productos", title: "Productos", detail: "Precios, stock, fotos y disponibilidad." },
  { href: "/admin/categorias", title: "Categorías", detail: "Ordená el catálogo por familias." },
  { href: "/admin/promociones", title: "Promociones", detail: "Publicá novedades en la página de inicio." },
  { href: "/admin/configuracion", title: "Negocio", detail: "Contacto, redes, horarios y datos comerciales." },
];

export default async function AdminHome() {
  const admin = await requireAdmin();
  const [products, categories, promotions] = await Promise.all([
    ProductService.getAll(admin.tenant_id),
    CategoryService.getAll(admin.tenant_id),
    PromotionService.getAllForTenant(admin.tenant_id),
  ]);
  const stats = [
    { label: "Productos activos", value: products.filter((item) => item.is_active).length, total: products.length },
    { label: "Categorías", value: categories.filter((item) => item.is_active).length, total: categories.length },
    { label: "Promociones visibles", value: promotions.filter((item) => item.is_active).length, total: promotions.length },
  ];

  return (
    <AdminPanel>
      <AdminPageHeader eyebrow="Panel de administración" title="Resumen" description="Gestioná el catálogo y la información que ve cada cliente." />
      <section aria-label="Estado de la tienda" className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="border-l-2 border-primary py-2 pl-4">
            <p className="text-sm text-ink/65">{stat.label}</p>
            <p className="mt-1 text-3xl font-semibold text-ink">{stat.value}<span className="ml-1 text-base font-normal text-ink/50">/ {stat.total}</span></p>
          </div>
        ))}
      </section>
      <section aria-labelledby="management-heading" className="mt-12">
        <h2 id="management-heading" className="mb-4 text-lg font-semibold text-ink">Administrar</h2>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {areas.map((area) => (
            <Link key={area.href} href={area.href} className="flex flex-wrap items-center justify-between gap-3 py-5 hover:bg-secondary/15">
              <div>
                <h3 className="font-medium text-ink">{area.title}</h3>
                <p className="mt-1 text-sm text-ink/65">{area.detail}</p>
              </div>
              <span aria-hidden="true" className="text-xl text-ink/55">→</span>
            </Link>
          ))}
        </div>
      </section>
    </AdminPanel>
  );
}