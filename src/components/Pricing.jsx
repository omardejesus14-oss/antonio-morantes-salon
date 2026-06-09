const services = [
  {
    title: "Corte & Estilo",
    price: "COP 35.000",
    description:
      "Ideal para mantener tu look fresco o un cambio de estilo completo con asesoría personalizada.",
    features: [
      "Lavado premium incluido",
      "Corte según tu tipo de rostro",
      "Peinado y finalizado con cera/óleo",
    ],
    accent: "bg-pink-50 text-pink-700 ring-1 ring-pink-100",
  },
  {
    title: "Combo Real (Barba + Corte)",
    price: "COP 65.000",
    description:
      "El servicio más solicitado para el cuidado completo de tu cabello y barba con ritual de toalla caliente.",
    features: [
      "Corte de cabello premium",
      "Perfilado de barba con navaja",
      "Exfoliación e hidratación facial",
    ],
    accent: "bg-zinc-900 text-white",
    popular: true,
  },
  {
    title: "Spa & Color",
    price: "COP 120.000",
    description:
      "Para quienes buscan una renovación profunda, hidratación capilar avanzada o servicios de color.",
    features: [
      "Tinte o iluminación premium",
      "Tratamiento de hidratación profunda",
      "Masaje capilar relajante",
    ],
    accent: "bg-pink-50 text-pink-700 ring-1 ring-pink-100",
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="bg-[#fafafc] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            Nuestros Servicios
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Encuentra el servicio perfecto para tu estilo.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg">
            Disfruta de una experiencia premium con profesionales listos para resaltar tu mejor versión.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-center">
          {services.map((service) => (
            <article
              key={service.title}
              className={`relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-xl shadow-pink-100/30 transition-transform duration-300 hover:scale-[1.02] ${
                service.popular ? "ring-2 ring-pink-600 lg:py-10" : ""
              }`}
            >
              {service.popular && (
                <div className="absolute top-4 right-4 inline-flex rounded-full bg-pink-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Más solicitado
                </div>
              )}
              <div className="space-y-6">
                <div>
                  <span
                    className={`inline-flex rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${service.accent}`}
                  >
                    {service.title}
                  </span>
                  <div className="mt-4 flex items-baseline text-zinc-900">
                    <span className="text-4xl font-bold tracking-tight">{service.price}</span>
                  </div>
                </div>

                <p className="text-sm leading-6 text-zinc-600">
                  {service.description}
                </p>

                <ul className="space-y-3 border-t border-zinc-100 pt-6 text-sm text-zinc-600">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-pink-50 text-xs text-pink-600">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="#contacto"
                  className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                    service.popular
                      ? "bg-pink-600 text-white hover:bg-pink-700 shadow-lg shadow-pink-600/20"
                      : "border border-zinc-200 bg-white text-zinc-700 hover:border-pink-500 hover:text-pink-600"
                  }`}
                >
                  Agendar cita
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}