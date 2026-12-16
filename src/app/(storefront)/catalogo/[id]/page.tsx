import { redirect } from "next/navigation";

interface CatalogoWorkRedirectProps {
  params: Promise<{ id: string }>;
}

export default async function CatalogoWorkRedirect({ params }: CatalogoWorkRedirectProps) {
  const { id } = await params;
  redirect(`/trabajo/${id}`);
}
