import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Tech News Aggregator",
  description: "Stay up to date with tech, science, and world news.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white font-sans antialiased`}
      >
        <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-tight text-blue-600 dark:text-blue-400">
              📰 Tech News
            </h1>
          </div>
        </header>

        <main className="min-h-screen">{children}</main>

        <footer className="bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-center text-sm py-6 border-t dark:border-gray-700 mt-10">
          <p>© 2025 Tech News Aggregator. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
