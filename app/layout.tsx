import type { Metadata } from "next";
import {Imperial_Script } from "next/font/google";
import "./globals.css";

const imperialScript = Imperial_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-imperial",
});

export const metadata: Metadata = {
  title: "Pooja & Dhananjay | Wedding Invitation",
  description: "Pooja & Dhananjay | Wedding Invitation",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${imperialScript.variable}  h-full antialiased`}
    >
      <body className="h-full w-full flex flex-col flex-1 bg-background text-primary font-imperial overflow-y-auto p-4">{children}</body>
    </html>
  );
}
