"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ImageUp, RotateCcw, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { fileToDataUrl, isAcceptedFile, isWithinSizeLimit } from "@/lib/image-client";
import { MAX_UPLOAD_BYTES } from "@/lib/constants";

interface UploadStepProps {
  previewUrl: string | null;
  onFileAccepted: (file: File, dataUrl: string) => void;
  onRemove: () => void;
  onContinue: () => void;
}

export function UploadStep({ previewUrl, onFileAccepted, onRemove, onContinue }: UploadStepProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      if (!isAcceptedFile(file)) {
        setError("Please upload a JPG, PNG, or WebP image.");
        return;
      }
      if (!isWithinSizeLimit(file)) {
        setError(
          `That file is too large. Please upload a photo under ${Math.floor(
            MAX_UPLOAD_BYTES / (1024 * 1024),
          )}MB.`,
        );
        return;
      }
      setError(null);
      const dataUrl = await fileToDataUrl(file);
      onFileAccepted(file, dataUrl);
    },
    [onFileAccepted],
  );

  return (
    <div className="mx-auto max-w-xl animate-fade-in">
      <h1 className="text-center text-2xl font-semibold tracking-tight text-ink-950">
        Upload your photo
      </h1>
      <p className="mt-2 text-center text-sm text-ink-500">
        Use a clear, front-facing photo with good lighting for the best result.
      </p>

      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            void handleFile(e.dataTransfer.files?.[0]);
          }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
          }}
          role="button"
          tabIndex={0}
          aria-label="Upload photo"
          className={`mt-8 flex cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed p-12 text-center transition-colors ${
            isDragging ? "border-brand-600 bg-brand-600/[0.04]" : "border-ink-200 hover:border-ink-300"
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-100">
            <UploadCloud className="h-6 w-6 text-ink-500" />
          </span>
          <div>
            <p className="text-sm font-medium text-ink-900">
              Drag and drop your photo here
            </p>
            <p className="mt-1 text-xs text-ink-500">or click to browse — JPG, PNG, or WebP</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-5">
          <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-ink-100 bg-ink-50">
            <Image
              src={previewUrl}
              alt="Uploaded preview"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={onRemove}>
              <RotateCcw className="h-4 w-4" />
              Change photo
            </Button>
            <Button variant="primary" size="sm" onClick={onContinue}>
              <ImageUp className="h-4 w-4" />
              Continue
            </Button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4">
          <Alert variant="destructive">{error}</Alert>
        </div>
      )}
    </div>
  );
}
