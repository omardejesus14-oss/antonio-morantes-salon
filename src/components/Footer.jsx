const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Precios", href: "#precios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-12 md:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-base font-semibold text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-600 font-bold text-white shadow-lg shadow-pink-600/25">
              AM
            </div>
            Antonio Morantes
          </div>
          <p className="max-w-xs text-sm leading-7 text-zinc-400">
            Experiencia premium en peluquería, spa y bienestar integral. Resaltamos tu verdadera belleza con atención profesional y personalizada.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 min-w-[300px]">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-pink-400">
              Navegación
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-pink-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-pink-400">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="transition hover:text-white">contacto@antoniomorantes.com</li>
              <li className="transition hover:text-white">+57 300 123 4567</li>
              <li className="text-zinc-500">Valledupar, Colombia</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-900 px-5 py-6 text-center text-sm text-zinc-500 md:px-8">
        © {new Date().getFullYear()} Antonio Morantes. Todos los derechos reservados.
      </div>
    </footer>
  );
}
