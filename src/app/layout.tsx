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
  title: "AngularJS Quest Camp",
  description:
    "A playful, practical roadmap for learning AngularJS from scratch with modern JavaScript (ES6) warm-ups.",
  openGraph: {
    title: "AngularJS Quest Camp",
    description:
      "Learn AngularJS from scratch with ES6 missions, gamified labs, and a 4-week roadmap.",
    url: "https://agentic-229a2bc0.vercel.app",
    siteName: "AngularJS Quest Camp",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "AngularJS Quest Camp hero art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AngularJS Quest Camp",
    description:
      "A fun, project-first roadmap for mastering AngularJS and modern JavaScript.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 antialiased text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
