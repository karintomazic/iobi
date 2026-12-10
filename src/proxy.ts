import { NextRequest, NextResponse } from "next/server";
import { languages } from "./app/data/translations";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLanguage = languages.some(
    (lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`),
  );

  // do nothing, show the page normally
  if (hasLanguage) return;

  // no language in the URL: send to Slovenian
  request.nextUrl.pathname = `/sl${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // skip Next.js's own files and anything with a dot (images, robots.txt...)
  matcher: ["/((?!_next|.*\\..*).*)"],
};
