import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Koki Matsuoka | Software Engineer Portfolio";
const description =
  "Koki Matsuoka's bilingual portfolio featuring broad technical interests, infrastructure, AI, software development, and international experience.";

export const metadata: Metadata = {
  metadataBase: new URL("https://koki-matsuoka-portfolio.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Koki Matsuoka | Portfolio",
    title,
    description,
    images: [
      {
        url: "/portfolio-og.jpg",
        width: 1200,
        height: 630,
        alt: "Koki Matsuoka – Nagoya University, Computer Science",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portfolio-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
