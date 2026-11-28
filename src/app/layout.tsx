import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["600", "700"] });

export const metadata: Metadata = {
  title: {
    default: "Haulix Logistics | End-to-End Freight & Storage Solutions Australia",
    template: "%s | Haulix Logistics",
  },
  description:
    "Tautliners, crane trucks, refrigerated transport and warehousing across Adelaide, Melbourne, Sydney, Brisbane, Canberra and Perth.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
