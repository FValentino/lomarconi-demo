import { redirect } from "next/navigation";
import { categorySlug } from "@/features/catalogo/categories";

interface CatalogoRedirectProps {
  searchParams: Promise<{ categoria?: string | string[] }>;
}

export default async function CatalogoRedirect({ searchParams }: CatalogoRedirectProps) {
  const params = await searchParams;
  const categoria = Array.isArray(params.categoria) ? params.categoria[0] : params.categoria;
  redirect(categoria ? `/trabajos/${categorySlug(categoria)}` : "/trabajos");
}
