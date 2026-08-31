import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI CV Headshot — Professional Headshots for Your Resume & Applications",
  description:
    "Turn an ordinary photo into a professional, photorealistic CV headshot — suitable for resumes, LinkedIn, GKS scholarship, and university applications.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
