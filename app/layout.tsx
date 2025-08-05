import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "Daily Dose of AI | Latest AI News and Tutorials",
  description: "Your daily source for AI news, tutorials, and insights. Stay updated with the latest in artificial intelligence, machine learning, and deep learning.",
  keywords: ["AI", "Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "AI News", "AI Tutorials"],
  authors: [{ name: 'Daily Dose of AI' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dailydoseofai.com',
    title: 'Daily Dose of AI',
    description: 'Your daily source for AI news, tutorials, and insights.',
    siteName: 'Daily Dose of AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daily Dose of AI',
    description: 'Your daily source for AI news, tutorials, and insights.',
    creator: '@dailydoseofai',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-white text-gray-900 antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
