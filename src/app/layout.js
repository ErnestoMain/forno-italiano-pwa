
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import RegistrarSW from "./componentes/RegistrarSW";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Forno Italiano | Pizzería artesanal",
    template: "%s | Forno Italiano",
  },
  description:
    "Descubre el auténtico sabor italiano. Pizzas artesanales elaboradas con ingredientes seleccionados y pasión por la tradición.",
  applicationName: "Forno Italiano",
};

const navigation = [
  { name: "Inicio", href: "/" },
  { name: "Productos", href: "/producto" },
  { name: "Contacto", href: "/contacto" },
  { name: "Acceso", href: "/login" },
];

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col">

        {/* Barra superior */}
        <div className="bg-secondary px-4 py-2 text-center">
          <p className="text-[10px] font-medium tracking-[0.25em] text-surface sm:text-xs">
            TRADIZIONE · QUALITÀ · PASSIONE
          </p>
        </div>

        {/* Encabezado principal */}
        <header className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-6 md:flex-row">

            {/* Identidad de marca */}
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <Image
                src="/images/logo.svg"
                alt=""
                width={56}
                height={56}
                className="shrink-0"
              />
              <span className="flex flex-col items-start">
                <span className="font-display text-3xl font-bold tracking-tight text-primary">
                  Forno Italiano
                </span>

                <span className="mt-1 text-[10px] font-medium tracking-[0.3em] text-secondary">
                  PIZZERIA ARTIGIANALE
                </span>
              </span>
            </Link>

            {/* Navegación */}
            <nav
              aria-label="Navegación principal"
              className="flex flex-wrap items-center justify-center gap-5 sm:gap-8"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-foreground hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

          </div>
        </header>

        {/* Registro del Service Worker */}
        <RegistrarSW />

        {/* Contenido de cada página */}
        <main className="flex flex-1 flex-col">
          {children}
        </main>

        {/* Pie de página */}
        <footer className="bg-secondary text-surface">
          <div className="mx-auto max-w-7xl px-6 py-10">

            <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

              <div className="flex items-center gap-3 text-left">
                <Image
                  src="/images/logo.svg"
                  alt=""
                  width={56}
                  height={56}
                  className="shrink-0 rounded-full bg-surface p-1"
                />
                <div>
                  <p className="font-display text-2xl font-bold">
                    Forno Italiano
                  </p>

                  <p className="mt-2 text-sm italic opacity-80">
                    Il vero sapore italiano.
                  </p>
                </div>
              </div>

              <nav
                aria-label="Navegación secundaria"
                className="flex flex-wrap justify-center gap-6 text-sm"
              >
                <Link href="/" className="hover:text-accent">
                  Inicio
                </Link>

                <Link href="/producto" className="hover:text-accent">
                  Productos
                </Link>

                <Link href="/contacto" className="hover:text-accent">
                  Contacto
                </Link>
              </nav>

            </div>

            <div className="mt-8 border-t border-white/20 pt-6 text-center text-xs opacity-70">
              © 2026 Forno Italiano. Todos los derechos reservados.
            </div>

          </div>
        </footer>

      </body>
    </html>
  );
}
