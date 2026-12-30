import { route } from "./worker/routes.js";
const headers = {
  "Cache-Control": "private, no-store",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
  "Referrer-Policy": "same-origin",
  "X-Robots-Tag": "noindex",
};
const texts = {
  bad: ["الطلب غير صالح", "Invalid request", "Requête incorrecte"],
  unavailable: [
    "الخدمة غير متاحة",
    "Service unavailable",
    "Service indisponible",
  ],
  denied: ["تعذر الوصول", "Access denied", "Accès refusé"],
  wait: [
    "حاول بعد دقيقة",
    "Try again in one minute",
    "Réessayez dans une minute",
  ],
  title: ["الدخول للوحة التحكم", "Sign in", "Connexion"],
  password: ["كلمة السر", "Password", "Mot de passe"],
  invalid: [
    "كلمة السر غير صحيحة",
    "Incorrect password",
    "Mot de passe incorrect",
  ],
  logout: ["خروج", "Sign out", "Déconnexion"],
};
export default {
  async fetch(request, env) {
    const language = (
      new URL(request.url).searchParams.get("lang") ||
      request.headers.get("Accept-Language") ||
      "ar"
    ).slice(0, 2);
    const index = Math.max(0, ["ar", "en", "fr"].indexOf(language));
    const t = (k) => texts[k][index];
    const nonce = crypto.randomUUID();
    const error = (status) =>
      new Response(
        t(
          status === 429
            ? "wait"
            : status >= 500
              ? "unavailable"
              : [401, 403].includes(status)
                ? "denied"
                : "bad",
        ),
        {
          status,
          headers: {
            ...headers,
            ...(status === 405
              ? {
                  Allow: new URL(request.url).pathname === "/" ? "GET" : "POST",
                }
              : {}),
            ...(status === 429 ? { "Retry-After": "60" } : {}),
          },
        },
      );
    try {
      const response = await route(request, env, t, index, nonce);
      return response.status >= 400 &&
        !response.headers.get("Content-Type")?.includes("text/html")
        ? error(response.status)
        : response;
    } catch (e) {
      return error(
        e instanceof SyntaxError ? 400 : e instanceof TypeError ? 502 : 500,
      );
    }
  },
};
