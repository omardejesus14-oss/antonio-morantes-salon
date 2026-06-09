import Link from "next/link";
import { FiMenu } from "react-icons/fi";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        {/* LOGO PERSONALIZADO */}
        <Link
          href="#inicio"
          className="flex items-center gap-3 text-base font-semibold text-zinc-900 tracking-tight"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-600 to-rose-400 font-bold text-white shadow-lg shadow-pink-500/20">
            A
          </div>
          <span className="font-bold tracking-wide text-zinc-800">
            Antonio<span className="text-pink-600 font-medium">Morantes</span>
          </span>
        </Link>

        {/* MENÚ DE NAVEGACIÓN */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition hover:text-pink-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* BOTÓN DE ACCIÓN PRINCIPAL */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="#contacto"
            className="rounded-full bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-600/10 transition duration-300 hover:bg-pink-700 hover:shadow-lg hover:shadow-pink-700/20"
          >
            Agendar Cita
          </Link>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-800 shadow-sm transition hover:border-pink-500 hover:text-pink-600 md:hidden">
          <FiMenu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
