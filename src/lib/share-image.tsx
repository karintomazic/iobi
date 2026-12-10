// ImageResponse draws plain <img> tags into a PNG, next/image does not work here.
/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The picture shown when someone shares a link (Facebook, Viber, WhatsApp...):
// a green panel with the logo and text on the left, a photo on the right.
// Used by [lang]/opengraph-image.tsx and [lang]/products/[id]/opengraph-image.tsx.
export const shareImageSize = { width: 1200, height: 630 };

/**
 * Reads a photo from public/img and returns it as a data URL, the way ImageResponse needs it.
 * Only that folder: with a fixed folder the build knows which files the server needs,
 * instead of copying the whole project into it.
 */
export async function fileAsDataUrl(fileName: string, type: string) {
  const file = await readFile(join(process.cwd(), "public", "img", fileName));
  return `data:${type};base64,${file.toString("base64")}`;
}

/** `photo` is a URL or a data URL. */
export async function renderShareImage(title: string, subtitle: string, photo: string) {
  const logo = await fileAsDataUrl("iobi_logo.png", "image/png");
  const fontFolder = join(process.cwd(), "node_modules/@fontsource/playfair-display/files");
  const playfair = await readFile(join(fontFolder, "playfair-display-latin-700-normal.woff"));
  // The letters č, š, ž are in a separate file
  const playfairExtra = await readFile(
    join(fontFolder, "playfair-display-latin-ext-700-normal.woff"),
  );

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%" }}>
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
          <img src={logo} alt="" width={84} height={85} />
        </div>
        <div style={{ marginTop: 40, fontFamily: "Playfair", fontSize: 60, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ marginTop: 24, fontSize: 30, opacity: 0.85 }}>{subtitle}</div>
      </div>

      <img src={photo} alt="" width={560} height={630} style={{ objectFit: "cover" }} />
    </div>,
    {
      ...shareImageSize,
      fonts: [
        { name: "Playfair", data: playfair, weight: 700 },
        { name: "Playfair", data: playfairExtra, weight: 700 },
      ],
    },
  );
}
