"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const MESSAGES = [
  "Analyzing facial features…",
  "Adjusting lighting and composition…",
  "Applying professional attire…",
  "Cleaning up the background…",
  "Finalizing your headshot…",
];

export function GeneratingStep() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(6);

  useEffect(() => {
    const messageTimer = setInterval(() => {
      setMessageIndex((i) => Math.min(i + 1, MESSAGES.length - 1));
    }, 550);
    const progressTimer = setInterval(() => {
      setProgress((p) => (p >= 92 ? 92 : p + Math.random() * 12));
    }, 200);
    return () => {
      clearInterval(messageTimer);
      clearInterval(progressTimer);
    };
  }, []);

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-6 py-16 text-center animate-fade-in">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink-950 text-white">
        <Loader2 className="h-7 w-7 animate-spin" />
      </span>
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-ink-950">
          Creating your professional headshot
        </h1>
        <p className="mt-2 text-sm text-ink-500" aria-live="polite">
          {MESSAGES[messageIndex]}
        </p>
      </div>
      <Progress value={progress} className="w-full" />
      <p className="text-xs text-ink-400">Please don&apos;t close this tab.</p>
      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
        Demo mode — showing a sample enhancement, not real AI generation
      </span>
    </div>
  );
}
