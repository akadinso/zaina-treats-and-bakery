import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Sans, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Image from "next/image";
import Footer from "@/components/Footer";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";

const sourceSans3Heading = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-heading",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zaina Treats & Bakery",
  description:
    "Handcrafted cakes, cookies, and pastries, baked fresh every morning.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        dmSans.variable,
        sourceSans3Heading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <Image
          src={"/bg.png"}
          alt={"Zaina Treats & Bakery Background"}
          width={1920}
          height={800}
          className="fixed inset-0 -z-10 h-full w-full object-cover"
        />
        <main className="flex-1">
          <MaxWidthWrapper className="max-w-6xl">{children}</MaxWidthWrapper>
        </main>
        <Footer />
      </body>
    </html>
  );
}
