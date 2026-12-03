
"use client";

import { useState, useTransition } from "react";
import { eliminarProducto } from "@/app/actions/productosActions";

export default function BotonEliminarProducto({ id, nombre }) {
  const [pendiente, iniciarTransicion] = useTransition();
  const [error, setError] = useState("");

  function confirmarEliminacion() {
    if (!window.confirm(`¿Eliminar ${nombre} de forma permanente?`)) {
      return;
    }

    setError("");

    iniciarTransicion(async () => {
      try {
        const resultado = await eliminarProducto(id);

        if (resultado.error) {
          setError(resultado.error);
        }
      } catch {
        setError("No se pudo eliminar el producto.");
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={confirmarEliminacion}
        disabled={pendiente}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-primary/30 px-4 py-3 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pendiente ? (
          <svg
            className="h-4 w-4 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              className="opacity-25"
            />
            <path
              d="M12 2a10 10 0 0 1 10 10"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
          </svg>
        )}

        {pendiente ? "Eliminando..." : "Eliminar producto"}
      </button>

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-lg bg-primary/10 p-3 text-xs leading-relaxed text-primary"
        >
          {error}
        </p>
      )}
    </div>
  );
}