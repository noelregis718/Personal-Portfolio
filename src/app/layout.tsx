import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Noel Regis | Platform Engineer & Full-Stack Developer",
  description: "Portfolio of Noel Regis - Platform Engineer and Full-Stack Developer specialized in AI and Scalable Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased relative`}>

        {children}
      </body>
    </html>
  );
}
