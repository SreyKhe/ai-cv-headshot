import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface OptionCardProps {
  label: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export function OptionCard({ label, description, selected, onSelect }: OptionCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "flex w-full flex-col gap-1 rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
        selected
          ? "border-brand-600 bg-brand-600/[0.04] ring-1 ring-brand-600"
          : "border-ink-200 bg-white hover:border-ink-300 hover:bg-ink-50",
      )}
    >
      <span className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink-950">{label}</span>
        {selected && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
            <Check className="h-3.5 w-3.5" />
          </span>
        )}
      </span>
      <span className="text-xs leading-snug text-ink-500">{description}</span>
    </button>
  );
}
