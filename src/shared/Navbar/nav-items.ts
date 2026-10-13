export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
];

// Same-page section anchors (stable h2 ids owned by landing sections):
// reachable from /catalogo too because the href is absolute (# stays on /).
const sectionItems: NavItem[] = [
  { label: "Historia", href: "/#brand-story-heading" },
  { label: "Proceso", href: "/#process-heading" },
];

// Rendering order; aria-current="page" only ever applies to navItems (route links).
export const allNavItems: NavItem[] = [...navItems, ...sectionItems];
