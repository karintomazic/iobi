import type { SyntheticEvent } from "react";

// What the lightbox (PhotoSwipe) needs to know about a photo so it opens smoothly:
// - width and height of the photo it will load, because it never shows a photo bigger than that
// - a placeholder: the small copy already on the page, so the zoom animation shows the photo
//   right away instead of an empty box while the big one downloads
export interface LightboxPhoto {
  width: number;
  height: number;
  placeholder: string;
}

// Call it from the thumbnail's onLoad. `width` is how wide the lightbox photo really is;
// the height follows from the thumbnail's shape.
export function lightboxPhoto(event: SyntheticEvent<HTMLImageElement>, width: number) {
  const img = event.currentTarget;
  return {
    width,
    height: Math.round((width * img.naturalHeight) / img.naturalWidth),
    placeholder: img.currentSrc,
  };
}
