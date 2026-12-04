import { type NextRequest, NextResponse } from "next/server";

const LOCALE_LANG_MAP: Record<string, string> = {
  "en-us": "en",
  "en-gb": "en",
  "en-ae": "en",
  "hi": "hi",
  "de": "de",
  "nl": "nl",
  "fr": "fr",
  "pt": "pt",
};

export function middleware(request: NextRequest) {
  // Permanently redirect non-www → www (308 so POST bodies are preserved)
  const host = request.headers.get("host") ?? "";
  if (host === "sarvopaya.com") {
    const url = request.nextUrl.clone();
    url.host = "www.sarvopaya.com";
    return NextResponse.redirect(url, { status: 308 });
  }

  const [, locale] = request.nextUrl.pathname.split("/");
  const lang = LOCALE_LANG_MAP[locale];
  if (!lang) return NextResponse.next();

  const response = NextResponse.next();
  response.headers.set("x-lang", lang);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|icons|fonts).*)"],
};
