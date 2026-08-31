import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { HeadshotWizard } from "@/components/wizard/HeadshotWizard";

export const metadata: Metadata = {
  title: "Create Your Headshot — AI CV Headshot",
};

export default function CreatePage() {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100vh-64px)] bg-ink-50/40">
        <HeadshotWizard />
      </main>
    </>
  );
}
