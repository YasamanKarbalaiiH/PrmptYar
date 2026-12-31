import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazirmatn = localFont({
  src: "./font/Vazirmatn-Regular.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "پرامپت‌یار | PromptYar",
    template: "%s | پرامپت‌یار",
  },
  description:
    "پرامپت‌یار؛ مجموعه‌ای هوشمند از پرامپت‌های آماده و تست‌شده برای تولید و ویرایش تصویر.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${vazirmatn.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
