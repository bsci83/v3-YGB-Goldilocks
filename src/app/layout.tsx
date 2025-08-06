import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "YourGreenBook - Support Black-Owned Businesses",
  description: "Discover, support, and celebrate Black entrepreneurs in your community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-100 border-t border-gray-200 py-8 mt-12">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>&copy; 2024 YourGreenBook. Supporting Black-owned businesses.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
