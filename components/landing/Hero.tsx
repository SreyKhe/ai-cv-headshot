import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-to-b from-brand-500/[0.06] to-transparent" />
      <div className="container flex flex-col items-center py-20 text-center sm:py-28">
        <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-medium text-ink-600">
          <Sparkles className="h-3.5 w-3.5 text-brand-600" />
          Photorealistic AI retouching — not a cartoon avatar
        </span>
        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-950 sm:text-6xl">
          Create Your Professional CV Headshot
        </h1>
        <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-ink-500">
          Upload an ordinary photo and get a polished, photorealistic headshot —
          ready for your resume, LinkedIn, GKS scholarship, and university
          applications. Same face, professional finish.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/create"
            className={buttonVariants({ size: "lg", variant: "primary", className: "px-8" })}
          >
            Create Your Headshot
            <ArrowRight className="h-4 w-4" />
          </Link>
          <span className="flex items-center gap-1.5 text-sm text-ink-500">
            <ShieldCheck className="h-4 w-4 text-ink-400" />
            Your photo stays in your browser — nothing is uploaded.
          </span>
        </div>
      </div>
    </section>
  );
}
