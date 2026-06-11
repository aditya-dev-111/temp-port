import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThreeBackground } from "@/components/ThreeBackground";
import { CommandPalette } from "@/components/CommandPalette";
import { AIChatbot } from "@/components/AIChatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DEV.ai | Elite Portfolio",
  description: "Futuristic AI-era personal portfolio.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground antialiased min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThreeBackground />
          <Navbar />
          <CommandPalette />
          <main className="flex-1 pt-16 relative z-10">
            {children}
          </main>
          <AIChatbot />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}