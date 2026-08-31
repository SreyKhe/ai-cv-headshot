import { Settings2, Sparkles, Upload } from "lucide-react";

const STEPS = [
  {
    icon: Upload,
    title: "1. Upload a photo",
    description:
      "Drag in a clear, front-facing photo of yourself — a phone photo works fine.",
  },
  {
    icon: Settings2,
    title: "2. Choose your style",
    description:
      "Pick a background, outfit, expression, and crop ratio — or use our GKS/CV-ready defaults.",
  },
  {
    icon: Sparkles,
    title: "3. Generate & download",
    description:
      "Our AI retouches lighting, background, and attire while keeping your real face — download in seconds.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-ink-100 bg-ink-50/60 py-20">
      <div className="container">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-ink-950">
          How it works
        </h2>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.title} className="flex flex-col items-start gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-white">
                <step.icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-ink-950">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ink-500">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
