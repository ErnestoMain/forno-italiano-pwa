
import Image from "next/image";
import Link from "next/link";
import { getProductos } from "./actions/productosActions";

export const metadata = {
  title: "Inicio",
  description: "Descubre el auténtico sabor de la pizza artesanal italiana.",
};

export default async function Home() {
  const productos = await getProductos();
  const destacados = productos.slice(0, 3);

  const publicBucketUrl =
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/productos/`;

  return (
    <div>

      {/* HERO PRINCIPAL */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">

        <div>

          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-secondary">
            LA VERA PIZZA ITALIANA
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.1] text-foreground sm:text-6xl lg:text-7xl">
            El auténtico sabor de{" "}
            <span className="text-primary">Italia.</span>
          </h1>

          <div className="my-7 h-0.5 w-20 bg-accent" />

          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Masa artesanal, ingredientes seleccionados y pasión
            por la tradición italiana. Descubre una experiencia
            que comienza con el primer bocado.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              href="/producto"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Descubre nuestro menú
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href="#nuestra-historia"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-secondary/30 px-6 py-4 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
            >
              Conócenos
            </a>

          </div>

        </div>

        {/* Fotografía principal */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">

          <Image
            src="/images/hero-pizza.webp"
            alt="Pizza artesanal italiana recién horneada"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />

        </div>

      </section>

      {/* VALORES DE LA MARCA */}
      <section className="bg-secondary text-surface">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-3 sm:px-8">

          {/* Masa artesanal */}
          <div className="flex flex-col items-center text-center">

            <svg
              viewBox="0 0 24 24"
              className="mb-4 h-10 w-10 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 22 16 8" />
              <path d="M9 15c-4 0-6-3-5-7 4 0 7 3 5 7Z" />
              <path d="M14 10c-4 0-6-3-5-7 4 0 7 3 5 7Z" />
              <path d="M9 15c0 4 3 6 7 5 0-4-3-7-7-5Z" />
              <path d="M14 10c0 4 3 6 7 5 0-4-3-7-7-5Z" />
              <path d="M16 8c0-4 2-6 6-6 0 4-2 6-6 6Z" />
            </svg>

            <h2 className="font-display text-2xl font-bold">
              Masa artesanal
            </h2>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-surface/75">
              Preparada con paciencia y dedicación,
              respetando la tradición italiana.
            </p>

          </div>

          {/* Ingredientes frescos */}
          <div className="flex flex-col items-center text-center">

            <svg
              viewBox="0 0 24 24"
              className="mb-4 h-10 w-10 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 3c-9 0-16 4-16 11a6 6 0 0 0 6 6c7 0 11-7 10-17Z" />
              <path d="M3 22 15 10" />
            </svg>

            <h2 className="font-display text-2xl font-bold">
              Ingredientes frescos
            </h2>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-surface/75">
              Sabores naturales e ingredientes seleccionados
              para cada una de nuestras pizzas.
            </p>

          </div>

          {/* Tradición italiana */}
          <div className="flex flex-col items-center text-center">

            <svg
              viewBox="0 0 24 24"
              className="mb-4 h-10 w-10 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22c-5 0-8-3-8-7 0-4 3-6 4-9 1 2 2 3 3 4 2-3 3-5 3-8 4 4 6 8 6 13 0 4-3 7-8 7Z" />
              <path d="M12 22c-2 0-4-2-4-4s2-4 4-6c2 2 4 4 4 6s-2 4-4 4Z" />
            </svg>

            <h2 className="font-display text-2xl font-bold">
              Tradición italiana
            </h2>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-surface/75">
              Inspirados en el auténtico arte de preparar
              pizza y compartir buenos momentos.
            </p>

          </div>

        </div>

      </section>

      {/* ESPECIALIDADES */}
      {destacados.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-secondary">
              LE NOSTRE SPECIALITÀ
            </p>

            <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
              Nuestras especialidades
            </h2>

            <div className="mx-auto my-5 h-0.5 w-16 bg-accent" />

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Descubre algunas de las pizzas que forman parte
              de nuestro catálogo artesanal.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

            {destacados.map((producto) => {
              const imagenUrl =
                producto.imagen?.startsWith(publicBucketUrl)
                  ? producto.imagen
                  : null;

              const precio = Number(producto.precio);

              const precioValido =
                producto.precio != null &&
                Number.isFinite(precio);

              return (
                <article
                  key={producto.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="relative aspect-square overflow-hidden bg-background">

                    {imagenUrl ? (
                      <Image
                        src={imagenUrl}
                        alt={producto.nombre || "Pizza artesanal"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-muted">
                        Imagen no disponible
                      </div>
                    )}

                  </div>

                  <div className="flex flex-1 flex-col p-6">

                    <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-secondary">
                      FORNO ITALIANO
                    </p>

                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {producto.nombre || "Producto sin nombre"}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {producto.descripcion || "Sin descripción"}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2">

                      <span className="font-display text-3xl font-bold text-primary">
                        {precioValido
                          ? `$${precio.toFixed(2)}`
                          : "Precio no disponible"}
                      </span>

                      {precioValido && (
                        <span className="text-xs font-medium text-muted">
                          MXN
                        </span>
                      )}

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

          <div className="mt-10 text-center">

            <Link
              href="/producto"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-primary px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Ver menú completo
              <span aria-hidden="true">→</span>
            </Link>

          </div>

        </section>
      )}

      {/* NUESTRA HISTORIA */}
      <section
        id="nuestra-historia"
        className="scroll-mt-8 border-y border-border bg-surface"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">

            <Image
              src="/images/nuestra-historia.webp"
              alt="Pizzero preparando masa artesanal a mano"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

          <div>

            <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-secondary">
              LA NOSTRA STORIA
            </p>

            <h2 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Una pasión que nace{" "}
              <span className="text-primary">del horno.</span>
            </h2>

            <div className="my-6 h-0.5 w-16 bg-accent" />

            <p className="text-base leading-relaxed text-muted">
              Forno Italiano nace de la inspiración por la
              gastronomía italiana y su manera de convertir
              ingredientes sencillos en experiencias memorables.
            </p>

            <p className="mt-5 text-base leading-relaxed text-muted">
              Creemos que una buena pizza comienza con una
              masa preparada con dedicación, continúa con
              ingredientes cuidadosamente seleccionados y
              termina compartiéndose alrededor de una mesa.
            </p>

            <p className="mt-7 font-display text-2xl italic text-secondary">
              Il vero sapore italiano.
            </p>

          </div>

        </div>

      </section>

      {/* LLAMADA A LA ACCIÓN */}
      <section className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:py-24">

        <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-secondary">
          BUON APPETITO
        </p>

        <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          ¿Listo para disfrutar de Italia?
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">
          Encuentra tu pizza favorita y descubre todo lo
          que Forno Italiano tiene para ofrecerte.
        </p>

        <Link
          href="/producto"
          className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Explorar nuestro menú
          <span aria-hidden="true">→</span>
        </Link>

      </section>

    </div>
  );
}
