import type { Metadata } from "next";
import { Schibsted_Grotesk, Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { WipeProvider } from "@/components/Wipe";
import { Nav } from "@/components/ui";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-display",
});
const body = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aashritha Atimyala — AI systems banks trust",
  description:
    "Software engineer shipping production GenAI, distributed payments platforms, and cloud infrastructure in regulated fintech. 22M transactions/month at PNC, 4M payment requests/day at Paytm.",
  openGraph: {
    title: "Aashritha Atimyala — AI systems banks trust",
    description:
      "Production GenAI, payments platforms, and cloud infrastructure in regulated fintech.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <WipeProvider>
          <Nav />
          {children}
        </WipeProvider>
      </body>
    </html>
  );
}
