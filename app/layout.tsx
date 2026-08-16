import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mumbai at 2:17 AM",
  description:
    "A strange little interactive journey through Mumbai after midnight. Explore the rain, taxis, chai, radio, sea, local trains and discover your Mumbai personality.",
  keywords: [
    "Mumbai",
    "Mumbai at 2:17 AM",
    "Mumbai night",
    "Mumbai experience",
    "Mumbai personality",
    "interactive website",
    "Mumbai monsoon",
    "Marine Drive",
  ],
  authors: [
    {
      name: "Mumbai at 2:17 AM",
    },
  ],
  creator: "Mumbai at 2:17 AM",
  applicationName: "Mumbai at 2:17 AM",
  metadataBase: new URL("https://jalso-flax.vercel.app"),
  openGraph: {
    title: "Mumbai at 2:17 AM 🌃",
    description:
      "The city is still awake. Explore the strange little moments happening somewhere in Mumbai.",
    url: "https://jalso-flax.vercel.app",
    siteName: "Mumbai at 2:17 AM",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mumbai at 2:17 AM 🌃",
    description:
      "The city is still awake. Find your Mumbai experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}