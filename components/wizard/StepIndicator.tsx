import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WizardStep } from "@/lib/types";

const STEPS: { key: WizardStep; label: string }[] = [
  { key: "upload", label: "Upload" },
  { key: "customize", label: "Customize" },
  { key: "generating", label: "Result" },
];

function normalizedIndex(step: WizardStep) {
  if (step === "result") return 2;
  return STEPS.findIndex((s) => s.key === step);
}

export function StepIndicator({ step }: { step: WizardStep }) {
  const activeIndex = normalizedIndex(step);

  return (
    <ol className="mx-auto flex w-full max-w-md items-center" aria-label="Progress">
      {STEPS.map((s, i) => {
        const isComplete = i < activeIndex;
        const isActive = i === activeIndex;
        return (
          <li key={s.key} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold",
                  isComplete && "border-brand-600 bg-brand-600 text-white",
                  isActive && !isComplete && "border-brand-600 text-brand-600",
                  !isComplete && !isActive && "border-ink-200 text-ink-400",
                )}
              >
                {isComplete ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-xs font-medium",
                  isActive || isComplete ? "text-ink-900" : "text-ink-400",
                )}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "mx-3 mb-5 h-px flex-1",
                  isComplete ? "bg-brand-600" : "bg-ink-200",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
