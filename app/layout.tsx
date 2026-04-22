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
  title: "WIKAEX Airdrop – Claim Free WIKAEX Coin | WIKAEX.COM",
  description:
    "Join the official WIKAEX Airdrop campaign and claim your free WIKAEX coins today. Limited-time token giveaway for early adopters on the WIKAEX exchange platform.",
  keywords: [
    "WIKAEX airdrop",
    "WIKAEX coin",
    "free crypto airdrop",
    "WIKAEX token",
    "claim WIKAEX",
    "WIKAEX exchange",
    "crypto giveaway",
    "WIKAEX.COM",
    "token airdrop 2025",
    "free token",
  ],
  authors: [{ name: "WIKAEX", url: "https://wikaex.com" }],
  creator: "WIKAEX",
  publisher: "WIKAEX",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wikaex.com",
    siteName: "WIKAEX",
    title: "WIKAEX Airdrop – Claim Free WIKAEX Coin",
    description:
      "Participate in the WIKAEX Airdrop and earn free WIKAEX tokens. Don't miss this exclusive opportunity for early community members.",
    images: [
      {
        url: "/public/resources/logo/logo.svg",
        width: 1200,
        height: 630,
        alt: "WIKAEX Airdrop – Claim Free WIKAEX Coin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WIKAEX Airdrop – Claim Free WIKAEX Coin",
    description:
      "Join the WIKAEX Airdrop now and claim your free tokens. Limited supply – early participants get the most rewards.",
    images: [" /public/resources/logo/logo.svg"], 
    creator: "@wikaex", 
  },
  alternates: {
    canonical: "https://wikaex.com",
  },
  category: "cryptocurrency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}