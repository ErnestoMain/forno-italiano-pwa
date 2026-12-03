
import TarjetaProducto from "../componentes/tarjetaProducto";
import BotonLogout from "../componentes/botonLogout";
import { getProductos } from "../actions/productosActions";

export const metadata = {
  title: "Nuestras pizzas",
};

export default async function ProductoPage() {
  const productos = await getProductos();

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:py-16">

      {/* Encabezado del catálogo */}
      <div className="mb-12 text-center">

        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-secondary">
          IL NOSTRO MENÙ
        </p>

        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Nuestras pizzas
        </h1>

        <div className="mx-auto my-5 h-0.5 w-16 bg-accent" />

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Masa artesanal, ingredientes seleccionados y auténtica
          pasión italiana. Descubre tu próxima pizza favorita.
        </p>

      </div>

      {/* Barra de administración */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">

        <div>
          <p className="text-sm font-semibold text-secondary">
            Catálogo de productos
          </p>

          <p className="mt-1 text-xs text-muted">
            {productos.length} productos disponibles
          </p>
        </div>

        <BotonLogout />

      </div>

      {/* Cuadrícula de productos */}
      {productos.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {productos.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
            />
          ))}

        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">

          <h2 className="text-2xl font-bold">
            No hay productos disponibles
          </h2>

          <p className="mt-3 text-sm text-muted">
            El catálogo se encuentra vacío por el momento.
          </p>

        </div>
      )}

    </section>
  );
}
