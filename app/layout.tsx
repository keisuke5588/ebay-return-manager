import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import AdminLayout from "@/components/layout/AdminLayout";

// 日本語対応フォント（Noto Sans JP）を読み込む
const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "BayPack管理画面 | eBayセラー向け返品管理",
  description: "eBayで発生した返品リクエストをアメリカの倉庫で受け取り、検品・保管・日本への再発送まで一元管理する管理画面です。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`}>
      {/*
        body に antialiased を付けてフォントを滑らかに表示する。
        管理画面レイアウト（AdminLayout）がヘッダー・サイドバーを提供する。
      */}
      <body className="min-h-full font-sans antialiased">
        <AdminLayout>
          {children}
        </AdminLayout>
      </body>
    </html>
  );
}
