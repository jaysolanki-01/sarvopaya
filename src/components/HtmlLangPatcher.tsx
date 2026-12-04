"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const LOCALE_LANG: Record<string, string> = {
  "en-us": "en",
  "en-gb": "en",
  "en-ae": "en",
  hi: "hi",
  de: "de",
  nl: "nl",
  fr: "fr",
  pt: "pt",
};

// Patches <html lang> for locale-prefixed routes after hydration.
// The root layout defaults to lang="en" (enabling full edge caching);
// this component corrects it for the small set of translated pages.
export function HtmlLangPatcher() {
  const pathname = usePathname();

  useEffect(() => {
    const segment = pathname.split("/")[1] ?? "";
    const lang = LOCALE_LANG[segment] ?? "en";
    if (document.documentElement.lang !== lang) {
      document.documentElement.lang = lang;
    }
  }, [pathname]);

  return null;
}
