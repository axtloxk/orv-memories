import type { Metadata } from "next";
import "./globals.css";
import { Cinzel } from "next/font/google";
import NavbarInfintyTxt from "@/components/NavbarInfintyTxt";
export const metadata: Metadata = {
  title: "ORV",
  description: "ORV novel, manwha website",
};

const vintageFont = Cinzel({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-vintage", // Optional: create CSS variable for Tailwind
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={vintageFont.variable}>
      <body
        className={`font-[500]  flex flex-col items-center h-screen  ${vintageFont.className}`}
      >
        <NavbarInfintyTxt />
        <main className="w-full h-full "> {children}</main>
      </body>
    </html>
  );
}
