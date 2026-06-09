import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Camila Restrepo",
    role: "Cliente desde hace 1 año",
    text: "¡El mejor salón de Valledupar! El combo de spa y color superó mis expectativas, el cabello me quedó espectacular y la atención de Antonio y su equipo es súper profesional.",
    rating: 5,
    initials: "CR",
  },
  {
    name: "Carlos Mendoza",
    role: "Cliente frecuente",
    text: "Llevo meses haciéndome el corte y perfilado de barba aquí. El ritual de toalla caliente es a otro nivel. Recomiendo agendar por WhatsApp porque el salón mantiene lleno.",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Mariana Vega",
    role: "Nueva cliente",
    text: "Fui por recomendación para un tratamiento de hidratación profunda y me encantó. Te asesoran según tu tipo de cabello y el espacio es súper limpio y relajante.",
    rating: 5,
    initials: "MV",
  },
];

export default function Reviews() {
  return (
    <section id="opiniones" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        
        {/* ENCABEZADO */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            Opiniones Reales
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Lo que dicen nuestros clientes.
          </h2>
          <div className="mt-4 flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-sm font-medium text-zinc-600">
              4.9/5 estrellas en Google Business
            </span>
          </div>
        </div>

        {/* REJILLA DE TESTIMONIOS */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review, index) => (
            <article
              key={index}
              className="flex flex-col justify-between rounded-[2rem] border border-zinc-100 bg-[#fafafc] p-8 shadow-sm transition-all duration-300 hover:border-pink-200 hover:shadow-md hover:shadow-pink-100/20"
            >
              <div className="space-y-4">
                {/* ESTRELLAS DE LA TARJETA */}
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <FiStar key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                {/* TEXTO */}
                <p className="text-sm leading-6 text-zinc-700 italic">
                  "{review.text}"
                </p>
              </div>

              {/* PERFIL DEL CLIENTE */}
              <div className="mt-8 flex items-center gap-3 border-t border-zinc-200/60 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-100 text-xs font-bold text-pink-700">
                  {review.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-900">{review.name}</h3>
                  <p className="text-xs text-zinc-500">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}