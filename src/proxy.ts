/**
 * FLEX SHOP — Request proxy
 *
 * - Auth: refresh Supabase auth cookies so sessions persist across navigation.
 * - i18n: locale detection (cookie > browser accept-language > default FR).
 * - Admin routes require authenticated session (role checked in route handlers/RLS).
 */
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const DEFAULT_LOCALE = "fr";
const SUPPORTED_LOCALES = ["fr", "en"];
const PUBLIC_PATH_PREFIXES = ["/api", "/_next", "/favicon.ico", "/robots.txt", "/sitemap.xml"];

function getLocale(request: NextRequest): string {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && SUPPORTED_LOCALES.includes(cookie)) return cookie;

  const accept = request.headers.get("accept-language") ?? "";
  const match = accept.split(",").map((h) => h.split(";")[0].trim().split("-")[0]);
  for (const m of match) {
    if (SUPPORTED_LOCALES.includes(m)) return m;
  }
  return DEFAULT_LOCALE;
}

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATH_PREFIXES.some((p) => pathname.startsWith(p));
}

export async function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;
  const pathLocale = SUPPORTED_LOCALES.find(
    (supportedLocale) =>
      pathname === `/${supportedLocale}` ||
      pathname.startsWith(`/${supportedLocale}/`)
  );
  const locale = pathLocale ?? getLocale(request);

  // Set locale cookie if missing/different
  if (!request.cookies.has("NEXT_LOCALE") || request.cookies.get("NEXT_LOCALE")?.value !== locale) {
    response.cookies.set("NEXT_LOCALE", locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  // Supabase auth cookie refresh — skipped when no Supabase credentials are
  // configured (e.g. local development without .env.local). Real credentials
  // must be provided by the operator; no fake credentials are ever used.
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
          remove(name: string, options: CookieOptions) {
            response.cookies.set(name, "", { ...options, maxAge: 0, path: "/" });
          },
          set(name: string, value: string, options: CookieOptions) {
            response.cookies.set(name, value, { ...options, path: "/" });
          },
        },
      }
    );

    await supabase.auth.getUser();
  }

  // Localized routing: strip/add prefix so next-intl matches
  if (!isPublicPath(pathname)) {
    const hasLocale = SUPPORTED_LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
    if (!hasLocale) {
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}${pathname}`;
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|robots.txt|sitemap.xml|api|.*\\..*).*)"],
};
