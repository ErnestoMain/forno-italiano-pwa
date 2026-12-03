
import { updateSession } from "./app/lib/supabaseMiddleware";

export async function proxy(request) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    // Excluye _next/static, _next/image, favicon.ico, imágenes públicas, el manifest y el sw.js
    "/((?!_next/static|_next/image|favicon.ico|manifest\\.webmanifest$|.*\\.(?:svg|png|jpg|jpeg|gif|webp)|sw\\.js).*)",
  ],
};