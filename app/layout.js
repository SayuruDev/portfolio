import { Fraunces, Jost, Mrs_Saint_Delafield } from "next/font/google";
import { profile } from "./data";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

const script = Mrs_Saint_Delafield({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: `${profile.name} ${profile.surname} · ${profile.role}`,
  description: profile.intro,
};

export const viewport = {
  themeColor: "#94606a",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jost.variable} ${script.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
