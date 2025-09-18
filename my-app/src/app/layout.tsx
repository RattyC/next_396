import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import Sidebar, { MobileTopbar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: {
    default: "csmju 397",
    template: "%s · csmju 397",
  },
  description: "CSMJU 397 — modern showcase and content hub.",
  metadataBase: new URL("https://example.com"),
  robots: { index: true, follow: true },
  openGraph: {
    title: "csmju 397",
    description: "CSMJU 397 — modern showcase and content hub.",
    type: "website",
    url: "https://example.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">
        <a href="#content" className="sr-only focus:not-sr-only focus:block p-2">Skip to content</a>
        <div className="md:hidden"><MobileTopbar /></div>
        <div className="flex">
          <Sidebar />
          <div className="flex-1 min-w-0">
            <main id="content" className="px-3 md:px-4 py-6">
                <Breadcrumbs />
                {children}
            </main>
            <footer className="mt-6 border-t bg-gray-50">
              <div className="px-3 md:px-4 py-6 text-sm text-gray-600">
                © {new Date().getFullYear()} — All rights reserved.
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
