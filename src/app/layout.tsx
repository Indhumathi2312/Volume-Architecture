import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VOLUME — Architecture Studio",
  description:
    "From private residences to large-scale developments, we design spaces that combine innovation, elegance, and lasting value.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakarta.variable} h-full antialiased`}>
      <body
        suppressHydrationWarning
        className="min-h-full bg-white text-[#1A1D0C] selection:bg-[#DBF264] selection:text-[#1A1D0C]"
      >
        {children}
      </body>
    </html>
  );
}
