import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
const latin = Inter({ subsets: ["latin"], variable: "--latin" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--deva" });
export const metadata: Metadata = {
  metadataBase: new URL("https://testtube.co.in"),
  title: "TestTube: bilingual mock tests for government exams",
  description: "Exam-pattern mock tests and analytics in English and Hindi. Free daily mock; Pro from ₹5.",
  icons: { icon: "/logo.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${latin.variable} ${deva.variable}`}><body className="font-sans antialiased">{children}</body></html>;
}
