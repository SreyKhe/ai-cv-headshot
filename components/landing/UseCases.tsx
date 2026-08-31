const USE_CASES = [
  "CV / Resume",
  "GKS Scholarship application",
  "Korean university applications",
  "LinkedIn profile",
  "Professional bios & directories",
  "Visa & official documents*",
];

export function UseCases() {
  return (
    <section id="use-cases" className="py-20">
      <div className="container">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-ink-950">
          Built for what recruiters and reviewers expect
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-ink-500">
          A dignified, trustworthy first impression — without hiring a photo studio.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {USE_CASES.map((useCase) => (
            <div
              key={useCase}
              className="rounded-xl border border-ink-100 bg-white px-5 py-4 text-center text-sm font-medium text-ink-700"
            >
              {useCase}
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink-400">
          *Always check the specific photo requirements of official/visa documents before submitting an AI-edited photo.
        </p>
      </div>
    </section>
  );
}
