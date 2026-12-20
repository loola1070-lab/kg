import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
});

export const metadata: Metadata = {
  title: "بوابة الشواهد الرقمية | مدارس دار الفرسان الأهلية - رياض الأطفال",
  description: "بوابة توثيق وعرض شواهد التقويم المدرسي – مرحلة رياض الأطفال",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={ibmArabic.variable}>
      <body className="font-sans antialiased bg-slate-50">{children}</body>
    </html>
  );
}
