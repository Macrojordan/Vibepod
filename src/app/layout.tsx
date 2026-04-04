import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VibePod - Podcast & Video Summarizer",
  description:
    "Drop a link. Get the vibe. Turn any YouTube video or podcast into a rich, visual, AI-powered breakdown in one click.",
  keywords: ["podcast", "summarizer", "youtube", "AI", "transcript"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
