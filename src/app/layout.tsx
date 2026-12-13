import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kaluchatravels.com"),
  title: "Kalucha Travels | Visa, Flights & Holiday Packages in Phagwara",
  description:
    "Kalucha Travels in Phagwara, Punjab: visa assistance, flight bookings, holiday packages and travel services.",
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col`}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
