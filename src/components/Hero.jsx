import { FiArrowRight, FiCalendar, FiClock } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8 lg:flex-row lg:items-center lg:justify-between">
        
        {/* TEXTO E INTRODUCCIÓN */}
        <div className="max-w-2xl space-y-8">
          <span className="inline-flex rounded-full bg-pink-50 px-4 py-1 text-sm font-semibold text-pink-700 ring-1 ring-pink-100">
            Estilo, Relajación y Bienestar Integral
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl leading-none">
            Resalta tu verdadera belleza en manos de profesionales.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 sm:text-xl">
            En Antonio Morantes te ofrecemos una experiencia premium con servicios de peluquería, spa, tratamientos corporales y faciales diseñados exclusivamente para ti.
          </p>
          
          {/* BOTONES DE ACCIÓN */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full bg-pink-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-600/20 transition duration-300 hover:bg-pink-700"
            >
              Agendar una Cita
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-800 transition duration-300 hover:border-pink-500 hover:text-pink-600"
            >
              Ver Nuestros Servicios
            </a>
          </div>
          
          {/* CARACTERÍSTICAS DESTACADAS */}
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="flex items-center gap-3 rounded-3xl border border-pink-100 bg-pink-50/50 p-4 shadow-sm shadow-pink-200/20">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-pink-600 shadow-sm">
                <FiCalendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">
                  Reserva sin Complicaciones
                </p>
                <p className="text-sm text-zinc-600">
                  Elige tu servicio y agenda directamente por WhatsApp.
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 rounded-3xl border border-zinc-100 bg-zinc-50 p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-900 text-white">
                <FiClock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">
                  Atención Personalizada
                </p>
                <p className="text-sm text-zinc-600">
                  Horarios flexibles para adaptarnos a tu tiempo.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* COMPONENTE VISUAL - TARJETA DE ESTADO PREMIUM */}
        <div className="relative mx-auto w-full max-w-xl lg:mx-0">
          {/* Destello de fondo rosado elegante */}
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-pink-200/50 blur-3xl" />
          
          <div className="relative overflow-hidden rounded-[2rem] border border-zinc-900/5 bg-zinc-950 p-6 shadow-2xl shadow-pink-500/10">
            {/* Cabecera del Salón */}
            <div className="flex items-center justify-between rounded-3xl bg-gradient-to-r from-pink-600 to-rose-500 p-5 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] opacity-90">Spa & Peluquería</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  Antonio Morantes
                </h2>
              </div>
              <div className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                Premium
              </div>
            </div>
            
            {/* Indicadores de Éxito del Negocio */}
            <div className="mt-6 space-y-5">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm text-zinc-400 font-medium">Citas atendidas esta semana</p>
                <div className="mt-2 flex items-center justify-between text-white">
                  <div>
                    <p className="text-3xl font-bold tracking-tight">180+</p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Clientes satisfechos en el local
                    </p>
                  </div>
                  <div className="rounded-full bg-emerald-500/20 text-emerald-400 px-3 py-1 text-xs font-bold">
                    ★ 4.9 en Google
                  </div>
                </div>
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-zinc-900 p-4 text-white">
                  <p className="text-xs text-zinc-400 font-medium">Servicios Especiales</p>
                  <p className="mt-2 text-xl font-bold">Peluquería & Spa</p>
                </div>
                <div className="rounded-3xl bg-zinc-900 p-4 text-white">
                  <p className="text-xs text-zinc-400 font-medium">Ubicación</p>
                  <p className="mt-2 text-xl font-bold">Sede Principal</p>
                </div>
              </div>
            </div>
            
            {/* Llamado de Agenda */}
            <div className="mt-6 flex items-center justify-between rounded-3xl bg-white/5 p-4 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-pink-400 font-bold">
                  ¿Listo para consentirte?
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-200">
                  Reserva tu espacio hoy mismo
                </p>
              </div>
              <a 
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-zinc-100 hover:bg-white/20 transition"
              >
                Ver disponibilidad
                <FiArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-8 right-8 h-32 w-32 rounded-full bg-pink-200/40 blur-3xl" />
        </div>
        
      </div>
    </section>
  );
}
