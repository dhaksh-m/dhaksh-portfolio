import type { Metadata } from "next";
import "./globals.css";

import PageTransition from "@/components/layout/PageTransition";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "DHAKSH",
  description: "Cinematic Portfolio Experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-black text-white"
      >

        {/* Global Cinematic Container */}
        <div
          className="
            w-full
            max-w-[1800px]
            mx-auto

            px-4
            md:px-8
            xl:px-12
          "
        >
          <SmoothScrollProvider>
            <PageTransition>
              {children}
            </PageTransition>
          </SmoothScrollProvider>
        </div>

      </body>
    </html>
  );
}