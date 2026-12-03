
"use client";

import { useActionState, useState } from "react";
import { login } from "../actions/authActions";

export default function FormularioLogin() {
  const [estado, accion, pendiente] = useActionState(login, null);
  const [mostrarPassword, setMostrarPassword] = useState(false);

  return (
    <form action={accion} className="w-full max-w-sm">

      {/* Encabezado */}
      <div className="mb-8">

        <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-secondary">
          ACCESO ADMINISTRATIVO
        </p>

        <h1 className="font-display text-4xl font-bold text-foreground">
          Bienvenido
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Inicia sesión para gestionar nuestro catálogo de productos.
        </p>

      </div>

      {/* Correo electrónico */}
      <div className="mb-5">

        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Correo electrónico
        </label>

        <div className="relative">

          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>

          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="correo@ejemplo.com"
            className="w-full rounded-xl border border-border bg-background/40 py-3.5 pl-12 pr-4 text-sm text-foreground outline-none placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />

        </div>

      </div>

      {/* Contraseña */}
      <div className="mb-6">

        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Contraseña
        </label>

        <div className="relative">

          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>

          <input
            id="password"
            name="password"
            type={mostrarPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Ingresa tu contraseña"
            className="w-full rounded-xl border border-border bg-background/40 py-3.5 pl-12 pr-12 text-sm text-foreground outline-none placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
          />

          {/* Mostrar u ocultar contraseña */}
          <button
            type="button"
            onClick={() => setMostrarPassword(!mostrarPassword)}
            aria-label={
              mostrarPassword
                ? "Ocultar contraseña"
                : "Mostrar contraseña"
            }
            className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:text-primary"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />

              {mostrarPassword && (
                <path d="M3 3l18 18" />
              )}
            </svg>
          </button>

        </div>

      </div>

      {/* Mensaje de error */}
      {estado?.error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-primary"
        >
          <svg
            className="mt-0.5 h-5 w-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>

          <p>{estado.error}</p>
        </div>
      )}

      {/* Botón de inicio de sesión */}
      <button
        type="submit"
        disabled={pendiente}
        className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pendiente ? (
          <>
            <svg
              className="h-5 w-5 animate-spin"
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

            Iniciando sesión...
          </>
        ) : (
          <>
            Iniciar sesión

            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </>
        )}
      </button>

      {/* Información inferior */}
      <div className="mt-8 flex items-center justify-center gap-2 border-t border-border pt-6 text-xs text-muted">

        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>

        Acceso exclusivo para personal autorizado

      </div>

    </form>
  );
}
