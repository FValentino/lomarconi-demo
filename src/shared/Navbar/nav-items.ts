export interface NavItem {
  label: string;
  href: string;
  mobileOnly?: boolean;
}

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Sobre mí", href: "/#historia" },
  { label: "Trabajos", href: "/#trabajos" },
  { label: "La noche", href: "/la-noche" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Mi reunión", href: "/#contacto" },
];

export const allNavItems: NavItem[] = navItems;
