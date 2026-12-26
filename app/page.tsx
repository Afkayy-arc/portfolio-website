import type { Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { markup } from "./home-markup";
import "./home.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--f-display" });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-mono" });

export const viewport: Viewport = { themeColor: "#0b4a4c" };

export default function Home() {
  return (
    <>
      <div className={`home ${display.variable} ${body.variable} ${mono.variable}`} dangerouslySetInnerHTML={{ __html: markup }} />
      <Script src="/home.js" strategy="afterInteractive" />
    </>
  );
}
