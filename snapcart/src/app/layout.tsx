import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "../Provider";
import StoreProvider from "../redux/StoreProvider";
import InitUser from "../InitUser";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Snapcart | 10 minutes grocery delivery app",
  description: "10 minutes grocery delivery app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="w-full min-h-screen bg-[#f8fafc] text-gray-900 font-sans antialiased">


        <Provider>
          <StoreProvider>
            <InitUser/>
            {children}
          </StoreProvider>

        </Provider>

      </body>
    </html>
  );
}
