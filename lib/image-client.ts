"use client";

import { ACCEPTED_MIME_TYPES, MAX_UPLOAD_BYTES } from "./constants";

export function isAcceptedFile(file: File): boolean {
  return (ACCEPTED_MIME_TYPES as readonly string[]).includes(file.type);
}

export function isWithinSizeLimit(file: File): boolean {
  return file.size <= MAX_UPLOAD_BYTES;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

/**
 * Center-crops a data-URL image to the requested aspect ratio (width/height)
 * on the client, since AI models don't reliably respect exact pixel/aspect
 * output requests. Returns a new data URL.
 */
export async function cropDataUrlToRatio(
  dataUrl: string,
  ratio: number,
  outputMime: "image/jpeg" | "image/png" = "image/jpeg",
): Promise<string> {
  const img = await loadImage(dataUrl);
  const srcW = img.naturalWidth;
  const srcH = img.naturalHeight;
  const srcRatio = srcW / srcH;

  let cropW = srcW;
  let cropH = srcH;
  if (srcRatio > ratio) {
    // source is wider than target -> crop width
    cropW = Math.round(srcH * ratio);
  } else {
    // source is taller than target -> crop height
    cropH = Math.round(srcW / ratio);
  }

  const offsetX = Math.round((srcW - cropW) / 2);
  const offsetY = Math.round((srcH - cropH) / 2);

  const canvas = document.createElement("canvas");
  canvas.width = cropW;
  canvas.height = cropH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.drawImage(img, offsetX, offsetY, cropW, cropH, 0, 0, cropW, cropH);
  return canvas.toDataURL(outputMime, 0.95);
}

/**
 * Downscales + re-encodes a data URL as JPEG before running it through the
 * (demo) generation step, so very large phone photos don't slow down
 * in-browser canvas work.
 */
export async function downscaleImage(
  dataUrl: string,
  maxEdge = 1600,
  quality = 0.85,
): Promise<string> {
  const img = await loadImage(dataUrl);
  const { naturalWidth: w, naturalHeight: h } = img;
  const scale = Math.min(1, maxEdge / Math.max(w, h));
  const targetW = Math.round(w * scale);
  const targetH = Math.round(h * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.drawImage(img, 0, 0, targetW, targetH);
  return canvas.toDataURL("image/jpeg", quality);
}

/**
 * Applies a simple canvas filter pass (brightness/contrast/saturation) to a
 * data URL. This is the entire "generation" in this static/demo build —
 * there is no AI backend — it exists purely so the rest of the product
 * flow (compare, regenerate, crop, download) can be exercised end to end.
 * See lib/mock-generate.ts.
 */
export async function applyDemoFilter(
  dataUrl: string,
  { brightness, contrast, saturation }: { brightness: number; contrast: number; saturation: number },
): Promise<string> {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.filter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`;
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL("image/jpeg", 0.92);
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
