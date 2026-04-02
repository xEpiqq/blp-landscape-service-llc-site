import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from './components/Navigation';
import Footer from './components/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "BLP Landscape Service LLC - AI-Powered Customer Communication Solutions",
  description: "Revolutionary AI-powered customer communication platform by BLP Landscape Service LLC. Transform your customer interactions with intelligent automation and seamless integration.",
  keywords: "AI, customer communication, automation, SaaS, business solutions, blp landscape service llc, blp landscape service",
  authors: [{ name: "BLP Landscape Service LLC" }],
  creator: "BLP Landscape Service LLC",
  publisher: "BLP Landscape Service LLC",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
