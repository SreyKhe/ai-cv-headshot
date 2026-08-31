"use client";

import { useEffect, useState } from "react";
import { Download, RefreshCcw, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { cropDataUrlToRatio, downloadDataUrl } from "@/lib/image-client";
import { CROP_OPTIONS } from "@/lib/constants";
import type { HeadshotSettings } from "@/lib/types";

interface ResultStepProps {
  originalUrl: string;
  resultUrl: string;
  crop: HeadshotSettings["crop"];
  isRegenerating: boolean;
  onRegenerate: () => void;
  onEditSettings: () => void;
  onStartOver: () => void;
}

export function ResultStep({
  originalUrl,
  resultUrl,
  crop,
  isRegenerating,
  onRegenerate,
  onEditSettings,
  onStartOver,
}: ResultStepProps) {
  const [croppedUrl, setCroppedUrl] = useState<string | null>(null);
  const [cropError, setCropError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const ratio = CROP_OPTIONS.find((o) => o.value === crop)?.ratio ?? 3 / 4;
    setCroppedUrl(null);
    setCropError(false);
    cropDataUrlToRatio(resultUrl, ratio)
      .then((url) => {
        if (!cancelled) setCroppedUrl(url);
      })
      .catch(() => {
        if (!cancelled) setCropError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [resultUrl, crop]);

  const displayUrl = croppedUrl ?? resultUrl;

  return (
    <div className="mx-auto max-w-xl animate-fade-in">
      <div className="flex justify-center">
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
          Demo mode — sample result, not real AI generation
        </span>
      </div>
      <h1 className="mt-3 text-center text-2xl font-semibold tracking-tight text-ink-950">
        Your professional headshot
      </h1>
      <p className="mt-2 text-center text-sm text-ink-500">
        Drag the slider to compare your original photo with the result.
      </p>

      <div className="mt-8">
        <BeforeAfterSlider beforeSrc={originalUrl} afterSrc={displayUrl} />
      </div>

      {cropError && (
        <div className="mt-4">
          <Alert variant="destructive">
            Couldn&apos;t auto-crop the result for download — the full-size image is
            still shown and downloadable above.
          </Alert>
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center">
        <Button
          variant="primary"
          onClick={() => downloadDataUrl(displayUrl, "cv-headshot.jpg")}
        >
          <Download className="h-4 w-4" />
          Download
        </Button>
        <Button variant="outline" onClick={onRegenerate} disabled={isRegenerating}>
          <RefreshCcw className="h-4 w-4" />
          Regenerate
        </Button>
        <Button variant="outline" onClick={onEditSettings} disabled={isRegenerating}>
          <SlidersHorizontal className="h-4 w-4" />
          Edit settings
        </Button>
        <Button variant="ghost" onClick={onStartOver} disabled={isRegenerating}>
          <RotateCcw className="h-4 w-4" />
          Start over
        </Button>
      </div>
    </div>
  );
}
