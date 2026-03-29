"use client";

/**
 * サイドバーの開閉状態を管理するコンテキスト
 *
 * Sidebar（開閉ボタン）と AdminLayout（メインのpadding調整）の両方から
 * 同じ状態を参照できるよう、React Context を使って状態を共有します。
 */

import { createContext, useContext, useState } from "react";

// コンテキストの型定義
interface SidebarContextType {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}

// コンテキストの作成（初期値はダミー）
const SidebarContext = createContext<SidebarContextType>({
  collapsed: false,
  setCollapsed: () => {},
});

// コンテキストを提供するプロバイダーコンポーネント
export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      {children}
    </SidebarContext.Provider>
  );
}

// カスタムフック（コンテキストを簡単に使えるようにする）
export function useSidebar() {
  return useContext(SidebarContext);
}
