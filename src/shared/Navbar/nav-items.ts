export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Lorena", href: "/#historia" },
  { label: "Trabajos", href: "/#trabajos" },
  { label: "La noche", href: "/la-noche" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Mi reunión", href: "/#contacto" },
];

export const allNavItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Trabajos", href: "/trabajos" },
  { label: "La noche de las clientas", href: "/la-noche" },
  { label: "Novias", href: "/trabajos/novias" },
  { label: "Quinceañeras", href: "/trabajos/quinceaneras" },
  { label: "Egresadas", href: "/trabajos/egresadas" },
  { label: "Cómo trabajamos", href: "/como-trabajamos" },
  { label: "Lorena", href: "/lorena" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
  { label: "Mi consulta", href: "/mi-consulta" },
];
