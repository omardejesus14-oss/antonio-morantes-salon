import {
  FiScissors,
  FiSmile,
  FiActivity,
  FiHeart,
  FiLayers,
} from "react-icons/fi";

const services = [
  {
    title: "Estilismo & Peluquería",
    icon: FiScissors,
    description:
      "Cortes modernos, colormetría experta, peinados para eventos y tratamientos capilares avanzados.",
  },
  {
    title: "Spa & Relajación",
    icon: FiSmile,
    description:
      "Masajes relajantes, descontracturantes y terapias corporales en un ambiente de absoluta paz.",
  },
  {
    title: "Centros de Estética",
    icon: FiLayers, // Aplicado aquí
    description:
      "Tratamientos faciales profundos, hidratación, rejuvenecimiento y cuidado integral de la piel.",
  },
  {
    title: "Manicure & Pedicure",
    icon: FiHeart,
    description:
      "Cuidado detallado de manos y pies, uñas en gel, acrílicas y diseños personalizados a la moda.",
  },
  {
    title: "Bienestar Corporal",
    icon: FiActivity,
    description:
      "Procedimientos estéticos no invasivos para moldear, tonificar y revitalizar cada parte de tu cuerpo.",
  },
];

export default function Services() {
  return (
    <section id="servicios-menu" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* ENCABEZADO */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            Nuestros Servicios
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Consentimos tu cuerpo, mente y estilo.
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg">
            Descubre nuestra gama completa de servicios premium creados para
            resaltar tu belleza natural y brindarte el descanso que mereces.
          </p>
        </div>

        {/* RECORRIDO DE SERVICIOS REALES */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 justify-center">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-[2rem] border border-zinc-100 bg-white p-6 shadow-lg shadow-pink-100/20 transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-pink-200/30"
              >
                {/* ICONO CON BASE ROSA */}
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-pink-600 text-white shadow-md shadow-pink-200/50">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-zinc-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
