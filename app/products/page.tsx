"use client";

/**
 * US商品管理一覧画面
 *
 * アメリカの倉庫に到着・保管されている商品を管理する画面です。
 * ステータスタブ・フィルター・CSVエクスポートが含まれます。
 */

import { useState } from "react";
import Link from "next/link";
import {
  products,
  productStatusLabels,
  productStatusColors,
  ProductStatus,
} from "@/lib/data/products";

// ステータスタブの定義（"all" = すべて表示）
const statusTabs: { value: ProductStatus | "all"; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "return_in_progress", label: "返品進行中" },
  { value: "in_storage", label: "保管中" },
  { value: "shipping_in_progress", label: "発送進行中" },
  { value: "completed", label: "完了" },
  { value: "cancelled", label: "キャンセル済" },
  { value: "inquiry", label: "問い合わせ" },
];

// eBayアカウント一覧（フィルター用）
const ebayAccounts = ["すべて", ...Array.from(new Set(products.map((p) => p.ebayAccount)))];

export default function ProductsPage() {
  // 選択中のステータスタブ
  const [activeTab, setActiveTab] = useState<ProductStatus | "all">("all");
  // アカウントフィルター
  const [selectedAccount, setSelectedAccount] = useState("すべて");
  // キーワード検索
  const [keyword, setKeyword] = useState("");

  // フィルタリング処理
  const filteredProducts = products.filter((p) => {
    if (activeTab !== "all" && p.status !== activeTab) return false;
    if (selectedAccount !== "すべて" && p.ebayAccount !== selectedAccount) return false;
    if (keyword) {
      const kw = keyword.toLowerCase();
      if (
        !p.productName.toLowerCase().includes(kw) &&
        !p.baypackId.toLowerCase().includes(kw) &&
        !p.sellerSku.toLowerCase().includes(kw)
      ) {
        return false;
      }
    }
    return true;
  });

  // 各ステータスの件数を計算
  const countByStatus = (status: ProductStatus | "all") =>
    status === "all" ? products.length : products.filter((p) => p.status === status).length;

  return (
    <div className="space-y-5">

      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">US商品管理</h1>
        <p className="text-sm text-slate-500 mt-1">アメリカ倉庫に保管されている商品の一覧</p>
      </div>

      {/* ステータスタブ */}
      <div className="flex gap-1 border-b border-slate-200 overflow-x-auto">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`
              flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium whitespace-nowrap
              border-b-2 transition-colors
              ${
                activeTab === tab.value
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }
            `}
          >
            {tab.label}
            {/* 件数バッジ */}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              activeTab === tab.value
                ? "bg-indigo-100 text-indigo-700"
                : "bg-slate-100 text-slate-500"
            }`}>
              {countByStatus(tab.value)}
            </span>
          </button>
        ))}
      </div>

      {/* フィルターエリア */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-wrap gap-3 items-center">

          {/* アカウント絞り込み */}
          <select
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {ebayAccounts.map((acc) => (
              <option key={acc} value={acc}>{acc}</option>
            ))}
          </select>

          {/* キーワード検索 */}
          <div className="relative flex-1 min-w-48">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="商品名・管理番号・SKUで検索"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* 件数表示 */}
          <span className="text-sm text-slate-500">{filteredProducts.length} 件表示</span>

          {/* CSVエクスポートボタン */}
          <button className="flex items-center gap-2 text-sm px-3 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors ml-auto">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            CSVエクスポート
          </button>
        </div>
      </div>

      {/* テーブル */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">商品</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">管理番号</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">eBayアカウント</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">返送依頼日</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">保管期間</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">状態</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">アクション</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">

                  {/* 商品列 */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {/* 商品画像プレースホルダー */}
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 max-w-xs truncate">{product.productName}</p>
                        <p className="text-xs text-slate-500 font-mono">{product.sellerSku}</p>
                      </div>
                    </div>
                  </td>

                  {/* 管理番号 */}
                  <td className="px-4 py-3">
                    <span className="text-xs font-mono font-medium text-indigo-700 bg-indigo-50 px-2 py-1 rounded">
                      {product.baypackId}
                    </span>
                  </td>

                  {/* eBayアカウント */}
                  <td className="px-4 py-3 text-slate-600 text-xs">{product.ebayAccount}</td>

                  {/* 返送依頼日 */}
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{product.requestDate}</td>

                  {/* 保管期間 */}
                  <td className="px-4 py-3">
                    <span className={`font-medium ${product.storageDays > 14 ? "text-orange-500" : "text-slate-700"}`}>
                      {product.storageDays}日
                    </span>
                    {product.storageDays > 14 && (
                      <p className="text-xs text-orange-400 mt-0.5">長期保管中</p>
                    )}
                  </td>

                  {/* 状態 */}
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${productStatusColors[product.status]}`}>
                      {productStatusLabels[product.status]}
                    </span>
                  </td>

                  {/* アクション */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/products/${product.id}`}
                        className="text-xs px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap"
                      >
                        詳細
                      </Link>
                      <button className="text-xs px-2.5 py-1.5 bg-white text-indigo-600 border border-indigo-300 rounded-lg hover:bg-indigo-50 transition-colors whitespace-nowrap">
                        発送依頼
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <svg className="w-12 h-12 mx-auto mb-3 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">条件に一致する商品が見つかりません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
