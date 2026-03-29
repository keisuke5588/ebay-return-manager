"use client";

/**
 * 管理画面共通レイアウトコンポーネント
 *
 * ヘッダー・サイドバー・メインコンテンツの3つを組み合わせます。
 * SidebarProvider でサイドバーの開閉状態をコンテキスト経由で共有し、
 * メインコンテンツの左padding をサイドバーの幅に合わせて動的に変更します。
 *
 * レイアウト構成：
 * ┌────────────────────────────────┐
 * │ ヘッダー（固定、高さ64px）      │
 * ├─────────┬──────────────────────┤
 * │         │                      │
 * │サイドバー│ メインコンテンツ     │
 * │（固定）  │                      │
 * └─────────┴──────────────────────┘
 */

import Header from "./Header";
import Sidebar from "./Sidebar";
import { SidebarProvider, useSidebar } from "@/lib/SidebarContext";

// メインコンテンツ部分（サイドバーの幅に連動してpaddingを変える）
function MainContent({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <main
      className={`
        min-h-screen bg-slate-50 pt-16
        transition-all duration-300 ease-in-out
        ${collapsed ? "pl-16" : "pl-56"}
      `}
    >
      <div className="p-6">
        {children}
      </div>
    </main>
  );
}

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    // SidebarProvider でサイドバー状態をSidebarとMainContentの両方に提供
    <SidebarProvider>
      {/* 上部固定ヘッダー */}
      <Header />

      {/* 左固定サイドバー */}
      <Sidebar />

      {/* メインコンテンツ（サイドバー幅に合わせてpadding調整） */}
      <MainContent>{children}</MainContent>
    </SidebarProvider>
  );
}
