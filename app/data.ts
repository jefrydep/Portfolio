export interface Project {
  title: string;
  description: string;
  tech: string;
  link: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const theme = {
  primary: "#6366f1",
  primaryHover: "#4f46e5",
  accent: "#818cf8",
  gradient: "from-indigo-500 to-purple-500"
};

export const skills: string[] = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python",
  "SQL", "Git", "Tailwind CSS", "Docker"
];

export const projects: Project[] = [
  {
    title: "E-commerce Platform",
    description: "Plataforma de ventas en línea con carrito de compras, pasarela de pagos y panel de administración.",
    tech: "Next.js, TypeScript, PostgreSQL",
    link: "#"
  },
  {
    title: "Task Management App",
    description: "Aplicación de gestión de tareas con colaboración en tiempo real y notificaciones.",
    tech: "React, Node.js, MongoDB",
    link: "#"
  },
  {
    title: "Portfolio Generator",
    description: "Herramienta para crear portafolios web personalizados desde plantillas.",
    tech: "Next.js, Tailwind CSS, Vercel",
    link: "#"
  }
];

export const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" }
];

export const personalInfo = {
  name: "Godofre Palomino Mayta",
  title: "Desarrollador de Software",
  experience: "2 años de experiencia",
  description: "Desarrollador de Software con 2 años de experiencia. Me especializo en crear soluciones web modernas y eficientes.",
  about: "Soy egresado de Ingeniería de Software. Me apasiona desarrollar aplicaciones que resuelvan problemas reales y brinden buenas experiencias de usuario. Siempre estoy aprendiendo nuevas tecnologías y mejorando mis habilidades.",
  email: "godofre@email.com",
  github: "#",
  linkedin: "#"
};