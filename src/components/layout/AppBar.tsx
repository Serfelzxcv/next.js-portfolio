"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Inicio", href: "/home" },
  { label: "Proyectos", href: "/projects" },
  { label: "Sobre mí", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Contacto", href: "/contact" },
];

export default function AppBar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-black">
      <nav className="max-w-6xl mx-auto px-8 py-4 flex justify-center gap-8">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                text-xs uppercase tracking-[0.25em]
                transition-colors
                ${
                  isActive
                    ? "text-[#FFD400]"
                    : "text-white/80 hover:text-white"
                }
              `}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* LÍNEA INFERIOR */}
      <div className="h-[1px] bg-white/20" />
    </header>
  );
}
