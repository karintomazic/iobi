import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLanguage, languages, translations } from "@/app/data/translations";

// The picture shown when someone shares a link to the site (Facebook, Viber, WhatsApp...).
// Next.js makes one per language at build time and adds the og:image tags to every page.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "IOBI";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = translations[isLanguage(lang) ? lang : "sl"];

  // Files are read from disk and passed in as data, the way ImageResponse needs them
  const photo = await readFile(join(process.cwd(), "public/img/hero_img2.jpg"));
  const logo = await readFile(join(process.cwd(), "public/img/iobi_logo.png"));
  const fontFolder = join(process.cwd(), "node_modules/@fontsource/playfair-display/files");
  const playfair = await readFile(join(fontFolder, "playfair-display-latin-700-normal.woff"));
  // The letters č, š, ž are in a separate file
  const playfairExtra = await readFile(
    join(fontFolder, "playfair-display-latin-ext-700-normal.woff"),
  );

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%" }}>
      {/* Left: green panel with the logo and text */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: 640,
          padding: 64,
          backgroundColor: "#4a6340",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 112,
            height: 112,
            borderRadius: 56,
            backgroundColor: "white",
          }}
        >
          <img
            src={`data:image/png;base64,${logo.toString("base64")}`}
            alt=""
            width={84}
            height={85}
          />
        </div>
        <div style={{ marginTop: 40, fontFamily: "Playfair", fontSize: 60, lineHeight: 1.1 }}>
          {t.meta.ogTitle}
        </div>
        <div style={{ marginTop: 24, fontSize: 30, opacity: 0.85 }}>{t.footerText.tagline}</div>
      </div>

      {/* Right: a garden photo */}
      <img
        src={`data:image/jpeg;base64,${photo.toString("base64")}`}
        alt=""
        width={560}
        height={630}
        style={{ objectFit: "cover" }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Playfair", data: playfair, weight: 700 },
        { name: "Playfair", data: playfairExtra, weight: 700 },
      ],
    },
  );
}
