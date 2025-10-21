import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "arabic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "منصة السياحة الميسرة في الأردن",
  description: "منصة ويب ذكية ومتطورة للسياحة الميسرة لجميع أنواع الإعاقات في الأردن",
  keywords: "السياحة، إمكانية الوصول، الأردن، السفر، صديق للإعاقة",
  authors: [{ name: "منصة السياحة الأردنية" }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${inter.variable} font-sans antialiased bg-gray-50 text-gray-900`}
      >
        <div id="root" className="min-h-screen">
          {children}
        </div>
        {/* Skip to main content link for screen readers */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
        >
          انتقل إلى المحتوى الرئيسي
        </a>
      </body>
    </html>
  );
}
