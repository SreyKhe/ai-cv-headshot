"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { OptionCard } from "@/components/ui/option-card";
import {
  BACKGROUND_OPTIONS,
  CLOTHING_OPTIONS,
  CROP_OPTIONS,
  EXPRESSION_OPTIONS,
} from "@/lib/constants";
import type { HeadshotSettings } from "@/lib/types";

interface CustomizeStepProps {
  previewUrl: string;
  settings: HeadshotSettings;
  onChange: (settings: HeadshotSettings) => void;
  onChangePhoto: () => void;
  onGenerate: () => void;
  error: string | null;
}

function OptionGroup<T extends string>({
  title,
  options,
  value,
  onSelect,
}: {
  title: string;
  options: readonly { value: T; label: string; description: string }[];
  value: T;
  onSelect: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-ink-900">{title}</legend>
      <div role="radiogroup" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <OptionCard
            key={option.value}
            label={option.label}
            description={option.description}
            selected={value === option.value}
            onSelect={() => onSelect(option.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function CustomizeStep({
  previewUrl,
  settings,
  onChange,
  onChangePhoto,
  onGenerate,
  error,
}: CustomizeStepProps) {
  return (
    <div className="mx-auto grid max-w-4xl animate-fade-in gap-10 lg:grid-cols-[220px_1fr]">
      <div className="flex flex-col items-center gap-3 lg:items-start">
        <div className="relative h-48 w-48 overflow-hidden rounded-2xl border border-ink-100 bg-ink-50">
          <Image src={previewUrl} alt="Your photo" fill unoptimized className="object-cover" />
        </div>
        <button
          type="button"
          onClick={onChangePhoto}
          className="text-xs font-medium text-brand-600 hover:underline"
        >
          Change photo
        </button>
      </div>

      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-950">
            Customize your headshot
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Defaults are tuned for CV and GKS scholarship applications.
          </p>
        </div>

        <OptionGroup
          title="Background"
          options={BACKGROUND_OPTIONS}
          value={settings.background}
          onSelect={(background) => onChange({ ...settings, background })}
        />
        <OptionGroup
          title="Clothing"
          options={CLOTHING_OPTIONS}
          value={settings.clothing}
          onSelect={(clothing) => onChange({ ...settings, clothing })}
        />
        <OptionGroup
          title="Expression"
          options={EXPRESSION_OPTIONS}
          value={settings.expression}
          onSelect={(expression) => onChange({ ...settings, expression })}
        />
        <OptionGroup
          title="Crop"
          options={CROP_OPTIONS}
          value={settings.crop}
          onSelect={(crop) => onChange({ ...settings, crop })}
        />

        {error && <Alert variant="destructive">{error}</Alert>}

        <div>
          <Button variant="primary" size="lg" onClick={onGenerate} className="w-full sm:w-auto">
            <Sparkles className="h-4 w-4" />
            Generate Professional Headshot
          </Button>
        </div>
      </div>
    </div>
  );
}
