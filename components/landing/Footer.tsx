export function Footer() {
  return (
    <footer className="border-t border-ink-100 py-8">
      <div className="container flex flex-col items-center justify-between gap-3 text-xs text-ink-400 sm:flex-row">
        <p>© {new Date().getFullYear()} AI CV Headshot. All processing happens in your browser — photos are never uploaded.</p>
        <p>Not affiliated with any government or scholarship program. Static demo build. (Preview deploy test)</p>
      </div>
    </footer>
  );
}
