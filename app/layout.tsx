import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "LeetCode solutions in Java | Umejr Dzinovic",
  description: "Every LeetCode problem I have solved, with the approach, complexity and my Java solution.",
  metadataBase: new URL("https://dsa-exercises-website.vercel.app"),
  openGraph: {
    title: "36 LeetCode problems, solved in Java",
    description: "Every LeetCode problem I have solved, with the approach, complexity and my Java solution.",
    url: "https://dsa-exercises-website.vercel.app",
    images: [{ url: "https://dsa-exercises-website.vercel.app/og-dark.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
