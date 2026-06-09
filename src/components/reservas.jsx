

"use client"
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    servicio: "Corte & Estilo",
    fecha: "",
    hora: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    // Reemplaza esto con el número real de WhatsApp del salón (con código de país sin el +)
    const numeroTelefono = "573217294845"; 

    // Estructuramos el mensaje con saltos de línea elegantes
    const mensaje = `¡Hola Antonio Morantes Salón! ✨%0A` +
      `Me gustaría solicitar una cita desde la web.%0A%0A` +
      `*Mis Datos:*%0A` +
      `• *Nombre:* ${formData.nombre}%0A` +
      `• *Servicio:* ${formData.servicio}%0A` +
      `• *Fecha:* ${formData.fecha}%0A` +
      `• *Hora:* ${formData.hora}%0A%0A` +
      `¿Tienen disponibilidad en ese espacio? Gracias.`;

    // Abrimos la URL de WhatsApp directamente
    const urlWhatsApp = `https://wa.me/${numeroTelefono}?text=${mensaje}`;
    window.open(urlWhatsApp, "_blank");
  };

  return (
    <section id="contacto" className="bg-[#fafafc] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        
        {/* ENCABEZADO */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
            Agenda tu cita
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Reserva tu espacio en un clic
          </h2>
          <p className="mt-4 text-base text-zinc-600">
            Completa tus datos y enviaremos la solicitud directamente a nuestro WhatsApp para confirmar tu espacio.
          </p>
        </div>

        {/* FORMULARIO */}
        <form 
          onSubmit={handleWhatsAppSubmit} 
          className="mt-12 rounded-[2.5rem] border border-zinc-100 bg-white p-8 shadow-xl shadow-pink-100/30 sm:p-10"
        >
          <div className="space-y-6">
            
            {/* Campo Nombre */}
            <div>
              <label htmlFor="nombre" className="block text-sm font-semibold text-zinc-800">
                Nombre Completo
              </label>
              <input
                type="text"
                name="nombre"
                id="nombre"
                required
                value={formData.nombre}
                onChange={handleInputChange}
                placeholder="Ej. María Pérez"
                className="mt-2 block w-full rounded-2xl border border-zinc-200 px-4 py-3 text-zinc-900 placeholder-zinc-400 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 text-sm transition"
              />
            </div>

            {/* Selector de Servicio */}
            <div>
              <label htmlFor="servicio" className="block text-sm font-semibold text-zinc-800">
                Selecciona el Servicio
              </label>
              <select
                name="servicio"
                id="servicio"
                value={formData.servicio}
                onChange={handleInputChange}
                className="mt-2 block w-full rounded-2xl border border-zinc-200 px-4 py-3 text-zinc-900 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 text-sm transition bg-white"
              >
                <option value="Corte & Estilo">Corte & Estilo — COP 35.000</option>
                <option value="Combo Real (Barba + Corte)">Combo Real (Barba + Corte) — COP 65.000</option>
                <option value="Spa & Color">Spa & Color — COP 120.000</option>
              </select>
            </div>

            {/* Contenedor Fecha y Hora */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fecha" className="block text-sm font-semibold text-zinc-800">
                  Fecha Tentativa
                </label>
                <input
                  type="date"
                  name="fecha"
                  id="fecha"
                  required
                  value={formData.fecha}
                  onChange={handleInputChange}
                  className="mt-2 block w-full rounded-2xl border border-zinc-200 px-4 py-3 text-zinc-900 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 text-sm transition"
                />
              </div>

              <div>
                <label htmlFor="hora" className="block text-sm font-semibold text-zinc-800">
                  Hora Deseada
                </label>
                <input
                  type="time"
                  name="hora"
                  id="hora"
                  required
                  value={formData.hora}
                  onChange={handleInputChange}
                  className="mt-2 block w-full rounded-2xl border border-zinc-200 px-4 py-3 text-zinc-900 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 text-sm transition"
                />
              </div>
            </div>

          </div>

          {/* Botón de Enviar */}
          <div className="mt-8">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-pink-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-pink-600/20 transition duration-300 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
            >
              Solicitar Reserva por WhatsApp
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}