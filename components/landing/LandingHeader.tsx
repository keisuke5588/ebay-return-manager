"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * ランディングページのヘッダーコンポーネント
 * - ロゴ・ナビゲーションリンク・CTAボタンを表示
 * - スクロール時に背景が白くなるエフェクト付き
 * - モバイル対応のハンバーガーメニュー付き
 */
export default function LandingHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RF</span>
            </div>
            <span className="text-xl font-bold text-slate-900">ReturnFlow</span>
          </div>

          {/* PC用ナビゲーション */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
              機能
            </a>
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
              使い方
            </a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
              料金
            </a>
            <a href="#faq" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
              よくある質問
            </a>
          </nav>

          {/* PC用CTAボタン */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors px-3 py-1.5"
            >
              ログイン
            </Link>
            <Link
              href="/dashboard"
              className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              無料で始める
            </Link>
          </div>

          {/* モバイル用ハンバーガーボタン */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="メニューを開く"
          >
            {mobileMenuOpen ? (
              // ✕アイコン
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // ハンバーガーアイコン
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* モバイル用ドロップダウンメニュー */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          <a href="#features" className="block text-sm text-slate-600 hover:text-blue-600 py-1" onClick={() => setMobileMenuOpen(false)}>機能</a>
          <a href="#how-it-works" className="block text-sm text-slate-600 hover:text-blue-600 py-1" onClick={() => setMobileMenuOpen(false)}>使い方</a>
          <a href="#pricing" className="block text-sm text-slate-600 hover:text-blue-600 py-1" onClick={() => setMobileMenuOpen(false)}>料金</a>
          <a href="#faq" className="block text-sm text-slate-600 hover:text-blue-600 py-1" onClick={() => setMobileMenuOpen(false)}>よくある質問</a>
          <Link
            href="/dashboard"
            className="block text-center text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            無料で始める
          </Link>
        </div>
      )}
    </header>
  );
}
