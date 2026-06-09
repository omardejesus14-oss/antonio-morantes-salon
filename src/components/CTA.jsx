import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      {/* Tarjeta interna en tono claro y elegante con un toque rosado en la sombra */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2.5rem] border border-pink-100 bg-[#fafafc] p-10 shadow-xl shadow-pink-100/20 lg:flex-row lg:gap-12 lg:p-16">
        <div className="max-w-3xl text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            Reserva tu Experiencia
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            ¿Lista para lucir tu mejor versión? Agenda tu cita hoy mismo.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600">
            En Antonio Morantes cuidamos cada detalle para ofrecerte un servicio exclusivo y personalizado. Separa tu espacio de forma rápida por WhatsApp.
          </p>
        </div>
        
        <div className="flex w-full max-w-sm flex-col gap-4 sm:flex-row lg:w-auto lg:flex-row">
          <Link
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full bg-pink-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-600/20 transition duration-300 hover:bg-pink-700"
          >
            Agendar una Cita
          </Link>
          <Link
            href="#servicios"
            className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-800 transition duration-300 hover:border-pink-500 hover:text-pink-600"
          >
            Ver Servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
