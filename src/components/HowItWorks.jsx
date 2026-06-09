export default function HowItWorks() {
  const steps = [
    {
      title: "1. Explora los Servicios",
      description:
        "Revisa nuestra variedad de opciones en peluquería, masajes y estética premium aquí en la web.",
    },
    {
      title: "2. Elige tu Horario",
      description:
        "Define el día y la hora en la que deseas regalarte un espacio de bienestar y relajación.",
    },
    {
      title: "3. Reserva por WhatsApp",
      description:
        "Escríbenos con un solo clic. Nuestro equipo confirmará tu cita de inmediato de forma personalizada.",
    },
    {
      title: "4. Disfruta la Experiencia",
      description:
        "Visita nuestro local, relájate y déjate consentir por los mejores profesionales en estética.",
    },
  ];

  return (
    <section id="como-funciona" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        
        {/* ENCABEZADO */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            Agenda tu espacio
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            ¿Cómo asegurar tu cita en Antonio Morantes?
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg">
            Diseñamos un proceso rápido y sin complicaciones para que agendar tu momento de spa sea tan relajante como el servicio mismo.
          </p>
        </div>

        {/* PASOS DE LA EXPERIENCIA */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-[2rem] border border-zinc-100 bg-zinc-50 p-6 shadow-sm transition duration-300 hover:border-pink-200 hover:bg-pink-50/10"
            >
              {/* NÚMERO INDICADOR CON GRADIENTE ROSA */}
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-tr from-pink-600 to-rose-400 text-lg font-bold text-white shadow-lg shadow-pink-500/20">
                0{index + 1}
              </div>
              <h3 className="mt-6 text-xl font-bold text-zinc-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* INTEGRACIÓN DIRECTA DE WHATSAPP */}
        <div className="mt-16 text-center">
          <a
            href="https://wa.me/573217294845?text=Hola!%20Estuve%20viendo%20la%20p%C3%A1gina%20web%20del%20Spa%20Antonio%20Morantes%20y%20me%20gustar%C3%ADa%20agendar%20una%20cita.%20%C2%BFQu%C3%A9%20disponibilidad%20tienen?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-pink-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-pink-600/20 transition duration-300 hover:bg-pink-700 hover:scale-105"
          >
            Reservar mi cita por WhatsApp ahora
          </a>
          <p className="mt-3 text-xs text-zinc-500">
            Respuesta inmediata • Atención personalizada
          </p>
        </div>

      </div>
    </section>
  );
}