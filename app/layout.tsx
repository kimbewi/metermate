import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MeterMate | Utility Management",
  description: "Multi-tenant utility bill-splitting application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        {/* Global Wrapper: prevents full-page scrolling, handles it internally */}
        <div className="flex h-screen overflow-hidden bg-slate-50/50">
          
          {/* Static Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            
            {/* Scrollable Page Content */}
            <main className="flex-1 overflow-y-auto p-8">
              {children}
            </main>
          </div>

        </div>
      </body>
    </html>
  );
}