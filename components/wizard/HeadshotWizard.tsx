"use client";

import { useCallback, useState } from "react";
import { StepIndicator } from "./StepIndicator";
import { UploadStep } from "./UploadStep";
import { CustomizeStep } from "./CustomizeStep";
import { GeneratingStep } from "./GeneratingStep";
import { ResultStep } from "./ResultStep";
import { Alert } from "@/components/ui/alert";
import { generateMockHeadshot } from "@/lib/mock-generate";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import type { HeadshotSettings, WizardStep } from "@/lib/types";

export function HeadshotWizard() {
  const [step, setStep] = useState<WizardStep>("upload");
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [settings, setSettings] = useState<HeadshotSettings>(DEFAULT_SETTINGS);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const runGeneration = useCallback(
    async (imageForRequest: string, currentSettings: HeadshotSettings) => {
      setError(null);
      try {
        const generated = await generateMockHeadshot(imageForRequest, currentSettings);
        setResultUrl(generated);
        setStep("result");
      } catch {
        setError("Something went wrong while generating your headshot. Please try again.");
        setStep("customize");
      } finally {
        setIsRegenerating(false);
      }
    },
    [],
  );

  const handleFileAccepted = useCallback((_file: File, dataUrl: string) => {
    setOriginalUrl(dataUrl);
    setResultUrl(null);
    setError(null);
  }, []);

  const handleRemovePhoto = useCallback(() => {
    setOriginalUrl(null);
  }, []);

  const handleGenerate = useCallback(() => {
    if (!originalUrl) return;
    setStep("generating");
    void runGeneration(originalUrl, settings);
  }, [originalUrl, settings, runGeneration]);

  const handleRegenerate = useCallback(() => {
    if (!originalUrl) return;
    setIsRegenerating(true);
    void runGeneration(originalUrl, settings);
  }, [originalUrl, settings, runGeneration]);

  const handleStartOver = useCallback(() => {
    setStep("upload");
    setOriginalUrl(null);
    setResultUrl(null);
    setSettings(DEFAULT_SETTINGS);
    setError(null);
  }, []);

  return (
    <div className="container flex flex-col gap-10 py-12 sm:py-16">
      <StepIndicator step={step} />

      {step === "upload" && (
        <UploadStep
          previewUrl={originalUrl}
          onFileAccepted={handleFileAccepted}
          onRemove={handleRemovePhoto}
          onContinue={() => setStep("customize")}
        />
      )}

      {step === "customize" && originalUrl && (
        <CustomizeStep
          previewUrl={originalUrl}
          settings={settings}
          onChange={setSettings}
          onChangePhoto={() => setStep("upload")}
          onGenerate={handleGenerate}
          error={error}
        />
      )}

      {step === "generating" && <GeneratingStep />}

      {step === "result" && originalUrl && resultUrl && (
        <>
          {error && (
            <div className="mx-auto w-full max-w-xl">
              <Alert variant="destructive">{error}</Alert>
            </div>
          )}
          <ResultStep
            originalUrl={originalUrl}
            resultUrl={resultUrl}
            crop={settings.crop}
            isRegenerating={isRegenerating}
            onRegenerate={handleRegenerate}
            onEditSettings={() => setStep("customize")}
            onStartOver={handleStartOver}
          />
        </>
      )}
    </div>
  );
}
