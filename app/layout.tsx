import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robert Onuma | AI Engineer, London",
  description:
    "Robert Onuma, AI Product Engineer in London. AI tools, automation and full-stack products in TypeScript, Next.js, Python and AWS Bedrock.",
  openGraph: {
    title: "Robert Onuma | AI Engineer, London",
    description: "AI Product Engineer building AI tools and automations that let operations teams run themselves.",
    type: "profile",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
