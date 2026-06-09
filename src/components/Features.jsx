import {
  FiScissors,
  FiHeart,
  FiSmile,
  FiMessageCircle,
  FiStar,
  FiAward,
} from "react-icons/fi";

const features = [
  {
    title: "Estilismo Profesional",
    description:
      "Cortes, colormetría y peinados de vanguardia adaptados a tu estilo único.",
    icon: FiScissors,
  },
  {
    title: "Tratamientos Premium",
    description:
      "Cuidado capilar, facial y corporal utilizando productos de las mejores marcas.",
    icon: FiStar,
  },
  {
    title: "Espacio de Relajación",
    description:
      "Un ambiente diseñado exclusivamente para que te desconectes del estrés diario.",
    icon: FiSmile,
  },
  {
    title: "Cita Rápida por WhatsApp",
    description:
      "Agenda tu espacio en segundos chateando directamente con nuestro equipo.",
    icon: FiMessageCircle,
  },
  {
    title: "Atención con Amor",
    description:
      "Nos enfocamos en los detalles para que te sientas consentida de principio a fin.",
    icon: FiHeart,
  },
  {
    title: "Especialistas Certificados",
    description:
      "Todo nuestro personal cuenta con amplia experiencia en estética y bienestar.",
    icon: FiAward,
  },
];

export default function Features() {
  return (
    <section id="servicios" className="bg-[#fff5f7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* CABECERA DEL COMPONENTE */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            ¿Por qué elegirnos?
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Una experiencia de belleza y bienestar completa.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg">
            Combinamos talento, productos de alta gama y un ambiente acogedor en
            nuestro local para asegurar que cada visita sea inolvidable.
          </p>
        </div>

        {/* CUADRÍCULA DE BENEFICIOS */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="overflow-hidden rounded-[2rem] border border-pink-100/30 bg-white p-6 shadow-lg shadow-pink-100/40 transition duration-300 hover:-translate-y-1 hover:shadow-pink-200/50"
              >
                {/* ICONO CON TONOS ROSAS CONTRASTADOS */}
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-pink-600 text-white shadow-md shadow-pink-200/50">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-zinc-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
