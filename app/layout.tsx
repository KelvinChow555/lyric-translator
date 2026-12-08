import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import AuthenticatedNav from "@/app/components/nav/AuthenticatedNav";
import GlobalStyle from "@/app/styles/GlobalStyle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Music Translator",
  description: "Translate song lyrics and sing along with the music",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className={geistSans.className}>
        <GlobalStyle />
        <Suspense fallback={null}>
          <AuthenticatedNav />
        </Suspense>
        {children}
        <footer className={geistSans.className}> ©CS303 Final Project. All rights reserved.</footer>
      </body>
    </html>
  );
}
