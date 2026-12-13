import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Storefront", template: "%s | Storefront" },
  description: "A small storefront demo with member pricing, built with Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-black antialiased">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>
        <footer className="border-t-2 border-black bg-white py-4">
          <p className="mx-auto w-full max-w-6xl px-4 font-mono text-[10px] uppercase tracking-wider text-neutral-600 sm:px-6 lg:px-8">
            {"// End of transmission — demo storefront — prices in USD"}
          </p>
        </footer>
      </body>
    </html>
  );
}
