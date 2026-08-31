import Link from "next/link";
import { Camera } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Header() {
  return (
    <header className="border-b border-ink-100">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-950 text-white">
            <Camera className="h-4 w-4" />
          </span>
          AI CV Headshot
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-600 sm:flex">
          <a href="#how-it-works" className="hover:text-ink-950">
            How it works
          </a>
          <a href="#use-cases" className="hover:text-ink-950">
            Who it&apos;s for
          </a>
        </nav>
        <Link href="/create" className={buttonVariants({ size: "sm", variant: "primary" })}>
          Create Your Headshot
        </Link>
      </div>
    </header>
  );
}
