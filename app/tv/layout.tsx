import type { Metadata, Viewport } from "next";
import "./tv.css";

/**
 * Standalone root layout for /tv (outside app/[locale], like /partners): a
 * full-screen glucose display for a TV browser. Its language follows the
 * TV's browser (tvText.ts), not the site's locale routes.
 */
export const metadata: Metadata = {
  title: "Dulce on your TV",
  description: "See the glucose reading from your Dulce app full screen on your TV's browser. Link it with a code from your phone.",
  // A tool page: shows a link code, nothing to index. The site's TV section links here.
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
};

export default function TvLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
