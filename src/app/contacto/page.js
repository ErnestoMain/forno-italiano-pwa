
"use client";

import Image from "next/image";
import { useState } from "react";

export default function ContactoPage() {
  const [aviso, setAviso] = useState("");

  function manejarEnvio(event) {
    event.preventDefault();

    setAviso(
      "Formulario validado correctamente. El envío de mensajes no está habilitado en esta versión."
    );
  }

  const inputStyles =
    "mt-2 w-full rounded-xl border border-border bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted/60 focus:border-secondary focus:ring-2 focus:ring-secondary/10";

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:py-20">

      {/* ENCABEZADO */}
      <section className="mb-12 text-center">

        <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-secondary">
          PARLIAMO INSIEME
        </p>

        <h1 className="font-display text-5xl font-bold text-foreground sm:text-6xl">
          Contáctanos
        </h1>

        <div className="mx-auto my-6 h-0.5 w-16 bg-accent" />

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Nos encantará saber de ti. Comparte tus dudas,
          comentarios y sugerencias con nosotros.
        </p>

      </section>

      {/* CONTENEDOR PRINCIPAL */}
      <section className="grid overflow-hidden rounded-3xl border border-border bg-surface shadow-lg lg:grid-cols-2">

        {/* PANEL INFORMATIVO */}
        <div className="flex flex-col bg-secondary text-surface">

          {/* Fotografía */}
          <div className="relative aspect-[4/3] w-full overflow-hidden">

            <Image
              src="/images/restaurante.webp"
              alt="Interior de una pizzería artesanal italiana"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

          <div className="flex flex-1 flex-col justify-center p-8 sm:p-10">

            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-accent">
              TI ASPETTIAMO
            </p>

            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              Hablemos de buenos momentos.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-surface/80 sm:text-base">
              Cada conversación comienza con una buena pizza.
              Estamos aquí para escucharte.
            </p>

            <div className="my-8 border-t border-white/15" />

            {/* Ubicación */}
            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">

                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

              </div>

              <div>
                <h3 className="font-semibold">Ubicación</h3>
                <p className="mt-1 text-sm text-surface/75">
                  Villahermosa, Tabasco, México
                </p>
              </div>

            </div>

            {/* Horarios */}
            <div className="mt-6 flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">

                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>

              </div>

              <div>
                <h3 className="font-semibold">
                  Horario de atención
                </h3>
                <p className="mt-1 text-sm text-surface/75">
                  Martes a domingo
                </p>
                <p className="mt-1 text-sm text-surface/75">
                  13:00 – 22:00 h
                </p>
              </div>

            </div>

            <p className="mt-8 text-xs text-surface/70">
              Datos ilustrativos para un proyecto académico.
            </p>

          </div>

        </div>

        {/* PANEL DEL FORMULARIO */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">

          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-secondary">
            ESCRÍBENOS
          </p>

          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Envíanos un mensaje
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            Completa los siguientes campos para compartir
            tus comentarios con nosotros.
          </p>

          <form
            onSubmit={manejarEnvio}
            onChange={() => setAviso("")}
            className="mt-8 flex flex-col gap-6"
          >

            {/* Correo electrónico */}
            <div>

              <label
                htmlFor="correo"
                className="block text-sm font-medium text-foreground"
              >
                Correo electrónico
              </label>

              <input
                type="email"
                id="correo"
                name="correo"
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                required
                maxLength={254}
                className={inputStyles}
              />

            </div>

            {/* Motivo */}
            <div>

              <label
                htmlFor="motivo"
                className="block text-sm font-medium text-foreground"
              >
                Motivo
              </label>

              <input
                type="text"
                id="motivo"
                name="motivo"
                placeholder="Asunto de tu mensaje"
                required
                maxLength={120}
                className={inputStyles}
              />

            </div>

            {/* Comentario */}
            <div>

              <label
                htmlFor="comentario"
                className="block text-sm font-medium text-foreground"
              >
                Comentario
              </label>

              <textarea
                id="comentario"
                name="comentario"
                placeholder="Cuéntanos cómo podemos ayudarte..."
                rows={6}
                required
                maxLength={2000}
                className={`${inputStyles} resize-y`}
              />

            </div>

            {/* Aviso del formulario */}
            {aviso && (
              <div
                role="status"
                className="rounded-xl border border-secondary/20 bg-secondary/5 p-4 text-sm leading-relaxed text-secondary"
              >
                {aviso}
              </div>
            )}

            {/* Botón de envío */}
            <button
              type="submit"
              className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-hover active:scale-[0.98]"
            >

              Enviar mensaje

              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                <path d="M22 2 11 13" />
              </svg>

            </button>

          </form>

          <div className="mt-8 border-t border-border pt-6">

            <p className="text-center text-xs leading-relaxed text-muted">
              Formulario de demostración académica.
              No se almacenan ni se envían los datos introducidos.
            </p>

          </div>

        </div>

      </section>

      {/* MENSAJE FINAL */}
      <section className="py-14 text-center">

        <p className="font-display text-3xl italic text-secondary">
          Grazie mille!
        </p>

        <p className="mt-3 text-sm text-muted">
          Gracias por formar parte de nuestra historia.
        </p>

      </section>

    </main>
  );
}
