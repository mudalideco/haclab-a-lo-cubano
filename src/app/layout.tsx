import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Lo Cubano | Authentic Cuban Cuisine in Kampala",
  description:
    "Experience authentic Cuban cuisine at A Lo Cubano on Bulaimu Kibirige Road, Makindye. Ropa Vieja, Cubano sandwiches, Tostones and more. Order via WhatsApp.",
  openGraph: {
    title: "A Lo Cubano | Authentic Cuban Cuisine in Kampala",
    description:
      "Cuban flavors in the heart of Kampala. Dine in or order via WhatsApp.",
    type: "website",
    locale: "en_UG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <body className="min-h-full flex flex-col font-body antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
