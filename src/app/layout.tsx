import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Sidebar from "@/components/layout/Sidebar";
import Trends from "@/components/layout/Trends";
import MobileNav from "@/components/layout/MobileNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus X | Stay Connected",
  description: "A modern Twitter/X inspired social platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="mx-auto max-w-7xl flex min-h-screen">
            {/* Left Sidebar */}
            <aside className="hidden sm:flex flex-col w-20 xl:w-72 border-r sticky top-0 h-screen p-2">
              <Sidebar />
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col border-r">
              {children}
            </main>

            {/* Right Sidebar */}
            <aside className="hidden lg:flex flex-col w-80 xl:w-[350px] sticky top-0 h-screen p-4 gap-4 overflow-y-auto">
              <Trends />
            </aside>

            {/* Mobile Nav */}
            <MobileNav />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
