import type { Metadata } from "next";
import { Anton, Chivo, Courier_Prime } from "next/font/google";
import "./globals.css";

const display = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

const body = Chivo({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

const mono = Courier_Prime({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Cal City Roofing — Fresno's Most Responsive Roofer",
  description:
    "Jose answers his own phone. 18 five-star reviews. CSLB C39 Licensed #1020161. 7 days a week. Fresno, CA roof repair, replacement, and skylight specialists.",
  openGraph: {
    title: "Cal City Roofing — Jose Medrano · Fresno Roofing",
    description:
      "Fresno's most responsive roofer. CSLB licensed. 7 days a week. Same-day repair.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-ink text-paper">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
