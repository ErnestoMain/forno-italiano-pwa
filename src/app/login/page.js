import Image from "next/image";

import FormularioLogin from "../componentes/formularioLogin";

export const metadata = {
  title: "Iniciar sesión",
};

export default function LoginPage() {
  return (
    <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8 lg:py-20">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-xl md:grid-cols-2">

        {/* Presentación de la marca */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-secondary px-8 py-12 text-center text-surface md:px-12 md:py-20">

          {/* Elementos decorativos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full border border-white/10"
          />

          <Image
            src="/images/logo.svg"
            alt=""
            width={96}
            height={96}
            className="relative mb-6 shrink-0 rounded-full bg-surface p-2"
          />

          <p className="mb-4 text-[10px] font-medium tracking-[0.3em] text-accent">
            PIZZERIA ARTIGIANALE
          </p>

          <p className="font-display text-4xl font-bold leading-tight lg:text-5xl">
            Forno Italiano
          </p>

          <div className="my-6 h-px w-16 bg-accent" />

          <p className="font-display text-xl italic">
            Il vero sapore italiano.
          </p>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-surface/75">
            Tradición, calidad y pasión en cada porción.
            El auténtico espíritu de la pizza artesanal.
          </p>

        </div>

        {/* Formulario de acceso */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-12 md:py-16">
          <FormularioLogin />
        </div>

      </div>

    </section>
  );
}
