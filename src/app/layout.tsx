import type { Metadata } from "next";
import { Syne, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Mohan Padda | Software Engineer",
  description:
    "Portfolio of Mohan Padda — Computer Science student at UTM, Deployment Specialist at Yobo AI, and builder of VinylHub, Atlas, and Wizard Hunt.",
  openGraph: {
    title: "Mohan Padda | Software Engineer",
    description:
      "Full-stack products and AI systems — from VinylHub to field deployments at Yobo AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
