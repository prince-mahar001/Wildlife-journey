import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wildlife Journey | Discover the Wild",
  description: "Experience the ultimate wildlife safari with Wildlife Journey in Rwanda, Uganda and Kenya. Gorilla trekking, savannah safaris, and primate tours.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col antialiased bg-white text-gray-900 selection:bg-emerald-500 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
