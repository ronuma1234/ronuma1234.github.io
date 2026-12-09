import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Robert Onuma | AI Product Engineer, London";
const description =
  "I fix what others miss. AI product engineer between product and software engineering, building AI that pays back in money and time. Available from January 2027.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ronuma1234.github.io"),
  title,
  description,
  // public/og.png: link-preview card (name, role, one headline figure).
  openGraph: {
    title, description, type: "profile", url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Colour sketch of Robert Onuma talking colleagues through a plan at a meeting table. I fix what others miss. £20k a month saved by replacing an outside vendor." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Runs before paint: light by default, dark only if the visitor chose it.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
