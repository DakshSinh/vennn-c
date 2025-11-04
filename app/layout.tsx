import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

import localFont from 'next/font/local'

const myFont = localFont({
  src: './Satoshi-Medium.otf',
})

export const metadata: Metadata = {
  title: {
    default: "Vennn - What's Your Vibe?",
    template: "%s | Vennn",
  },
  description: "Express yourself by selecting tags that describe your vibe",
  keywords: ["vibe", "tags", "mood", "interests", "onboarding"],
  authors: [{ name: "Vennn" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Vennn - What's Your Vibe?",
    description: "Express yourself by selecting tags that describe your vibe",
    siteName: "Vennn",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vennn - What's Your Vibe?",
    description: "Express yourself by selecting tags that describe your vibe",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${myFont.className} antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
