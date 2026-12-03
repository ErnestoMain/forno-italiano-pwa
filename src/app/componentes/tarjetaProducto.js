
import Image from "next/image";
import BotonEliminarProducto from "./botonEliminarProducto";

export default function TarjetaProducto({ producto }) {

  const publicBucketUrl =
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/productos/`;

  const imagenUrl = producto.imagen?.startsWith(publicBucketUrl)
    ? producto.imagen
    : null;

  const precio = Number(producto.precio);

  const precioTexto =
    producto.precio == null || !Number.isFinite(precio)
      ? "Precio no disponible"
      : `$${precio.toFixed(2)}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Fotografía del producto */}
      <div className="relative aspect-square overflow-hidden bg-background">

        {imagenUrl ? (
          <Image
            src={imagenUrl}
            alt={producto.nombre || "Imagen del producto"}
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

      {/* Información del producto */}
      <div className="flex flex-1 flex-col p-6">

        <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-secondary">
          FORNO ITALIANO
        </p>

        <h2 className="font-display text-2xl font-bold text-foreground">
          {producto.nombre || "Producto sin nombre"}
        </h2>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {producto.descripcion || "Sin descripción"}
        </p>

        {/* Precio */}
        <div className="mt-6 flex flex-wrap items-baseline gap-2">

          <span className="font-display text-3xl font-bold text-primary">
            {precioTexto}
          </span>

          {producto.precio != null && Number.isFinite(precio) && (
            <span className="text-xs font-medium text-muted">
              MXN
            </span>
          )}

        </div>

        {/* Acciones de administración */}
        <div className="mt-5 border-t border-border pt-4">

          <BotonEliminarProducto
            id={producto.id}
            nombre={producto.nombre || "este producto"}
          />

        </div>

      </div>

    </article>
  );
}
