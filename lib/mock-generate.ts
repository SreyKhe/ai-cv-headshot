"use client";

import { applyDemoFilter, downscaleImage } from "./image-client";
import type { HeadshotSettings } from "./types";

const DEMO_PROCESSING_MS = 2200;

/**
 * Static/demo stand-in for the real AI headshot generation call.
 *
 * There is no backend in this build: no API route, no server function, and
 * no AI provider integration. This simulates realistic processing latency
 * and returns a lightly filtered version of the original photo so the full
 * product flow — generate, compare, regenerate, edit settings, crop,
 * download — can be tested end to end in the browser alone.
 *
 * `settings` (background/clothing/expression) intentionally has no visual
 * effect here since reproducing them requires a real image model; only
 * `crop` is applied, downstream, by the result step. Swap this module out
 * for a real API call when a backend is added back.
 */
export async function generateMockHeadshot(
  imageDataUrl: string,
  _settings: HeadshotSettings,
): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, DEMO_PROCESSING_MS));

  const normalized = await downscaleImage(imageDataUrl);

  // Small random jitter so "Regenerate" visibly produces a slightly
  // different result each time, like a real generation call would.
  const jitter = () => 1 + (Math.random() - 0.5) * 0.05;

  return applyDemoFilter(normalized, {
    brightness: 1.08 * jitter(),
    contrast: 1.06 * jitter(),
    saturation: 1.04 * jitter(),
  });
}
