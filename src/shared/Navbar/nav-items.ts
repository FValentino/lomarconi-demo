export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  {
    label: "Trabajos",
    href: "/trabajos",
  },
  { label: "Novias", href: "/trabajos/novias" },
  { label: "Quinceañeras", href: "/trabajos/quinceaneras" },
  { label: "Egresadas", href: "/trabajos/egresadas" },
  { label: "Cómo trabajamos", href: "/como-trabajamos" },
  { label: "Lorena", href: "/lorena" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Mi consulta", href: "/mi-consulta" },
];

export const allNavItems: NavItem[] = navItems;
