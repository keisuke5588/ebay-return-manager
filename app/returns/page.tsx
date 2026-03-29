"use client";

/**
 * 返送依頼一覧画面
 *
 * eBayで発生した返品リクエストを一覧管理する画面です。
 * フィルター・検索・各行のアクションボタンが含まれます。
 */

import { useState } from "react";
import Link from "next/link";
import {
  returnItems,
  returnStatusLabels,
  returnStatusColors,
  ReturnItem,
} from "@/lib/data/returns";

// 期限切れ判定
function isExpired(deadline: string): boolean {
  return new Date(deadline) < new Date();
}

// 残り日数計算
function getDaysUntilDeadline(deadline: string): number {
  const diff = new Date(deadline).getTime() - new Date().getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// eBayアカウント一覧を取得（フィルター用）
const ebayAccounts = ["すべて", ...Array.from(new Set(returnItems.map((r) => r.ebayAccount)))];

export default function ReturnsPage() {
  // フィルター状態
  const [selectedAccount, setSelectedAccount] = useState("すべて");
  const [keyword, setKeyword] = useState("");
  const [showNonUsBuyers, setShowNonUsBuyers] = useState(false);
  const [showBundled, setShowBundled] = useState(false);
  const [showNonEbay, setShowNonEbay] = useState(false);

  // フィルタリング処理
  const filteredItems = returnItems.filter((item) => {
    // アカウント絞り込み
    if (selectedAccount !== "すべて" && item.ebayAccount !== selectedAccount) return false;

    // キーワード検索（バイヤー名・リターンID・商品名）
    if (keyword) {
      const kw = keyword.toLowerCase();
      if (
        !item.buyerName.toLowerCase().includes(kw) &&
        !item.returnId.toLowerCase().includes(kw) &&
        !item.productName.toLowerCase().includes(kw)
      ) {
        return false;
      }
    }

    // USバイヤー以外を表示トグル
    if (showNonUsBuyers && item.isUsBuyer) return false;

    // 同梱返品トグル
    if (showBundled && !item.isBundled) return false;

    // eBay以外の商品タグフィルター
    if (showNonEbay && !item.isNonEbay) return false;

    return true;
  });

  return (
    <div className="space-y-5">

      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">返送依頼</h1>
        <p className="text-sm text-slate-500 mt-1">eBayで発生した返品リクエストの一覧</p>
      </div>

      {/* フィルターエリア */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-wrap gap-3 items-center">

          {/* アカウント絞り込みドロップダウン */}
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
              placeholder="バイヤー名・リターンID・商品名で検索"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* トグル：USバイヤー以外を表示 */}
          <label className="flex items-center gap-2 cursor-pointer">
            <div
              onClick={() => setShowNonUsBuyers(!showNonUsBuyers)}
              className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${
                showNonUsBuyers ? "bg-indigo-600" : "bg-slate-300"
              }`}
            >
              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                showNonUsBuyers ? "left-4" : "left-0.5"
              }`} />
            </div>
            <span className="text-sm text-slate-600">USバイヤー以外</span>
          </label>

          {/* トグル：同梱返品 */}
          <label className="flex items-center gap-2 cursor-pointer">
            <div
              onClick={() => setShowBundled(!showBundled)}
              className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${
                showBundled ? "bg-indigo-600" : "bg-slate-300"
              }`}
            >
              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                showBundled ? "left-4" : "left-0.5"
              }`} />
            </div>
            <span className="text-sm text-slate-600">同梱返品のみ</span>
          </label>

          {/* タグフィルター：eBay以外の商品 */}
          <button
            onClick={() => setShowNonEbay(!showNonEbay)}
            className={`text-sm px-3 py-1.5 rounded-full border font-medium transition-colors ${
              showNonEbay
                ? "bg-orange-100 text-orange-700 border-orange-300"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            }`}
          >
            eBay以外の商品
          </button>

          {/* 件数表示 */}
          <span className="ml-auto text-sm text-slate-500">
            {filteredItems.length} 件表示
          </span>
        </div>
      </div>

      {/* テーブル */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">商品</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">バイヤー</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">Order No.</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">リターンID</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">リクエスト日</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">対応期限</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">状態</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">アクション</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredItems.map((item) => {
                const expired = isExpired(item.deadline);
                const daysLeft = getDaysUntilDeadline(item.deadline);

                return (
                  <tr
                    key={item.id}
                    className={`hover:bg-slate-50 transition-colors ${expired ? "bg-red-50/40" : ""}`}
                  >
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
                          <p className="font-medium text-slate-800 max-w-xs truncate">{item.productName}</p>
                          <p className="text-xs text-slate-500">{item.ebayAccount}</p>
                          {/* タグ */}
                          <div className="flex gap-1 mt-0.5">
                            {item.isBundled && (
                              <span className="text-xs px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded">同梱</span>
                            )}
                            {item.isNonEbay && (
                              <span className="text-xs px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded">eBay以外</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* バイヤー列 */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{item.buyerCountryFlag}</span>
                        <div>
                          <p className="font-medium text-slate-700">{item.buyerName}</p>
                          <p className="text-xs text-slate-400">{item.buyerCountry}</p>
                        </div>
                      </div>
                    </td>

                    {/* Order No. */}
                    <td className="px-4 py-3 text-slate-600 font-mono text-xs whitespace-nowrap">{item.orderNo}</td>

                    {/* リターンID */}
                    <td className="px-4 py-3 text-slate-600 font-mono text-xs whitespace-nowrap">{item.returnId}</td>

                    {/* リクエスト日 */}
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{item.requestDate}</td>

                    {/* 対応期限 */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className={`font-medium ${expired ? "text-red-600" : daysLeft <= 3 ? "text-orange-500" : "text-slate-600"}`}>
                        {item.deadline}
                      </p>
                      <p className={`text-xs mt-0.5 ${expired ? "text-red-500" : "text-slate-400"}`}>
                        {expired
                          ? `${Math.abs(daysLeft)}日超過`
                          : daysLeft === 0
                          ? "本日期限"
                          : `あと${daysLeft}日`}
                      </p>
                    </td>

                    {/* ステータス */}
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${returnStatusColors[item.status]}`}>
                        {returnStatusLabels[item.status]}
                      </span>
                    </td>

                    {/* アクション */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="text-xs px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap">
                          JPラベル作成
                        </button>
                        <button className="text-xs px-2.5 py-1.5 bg-white text-indigo-600 border border-indigo-300 rounded-lg hover:bg-indigo-50 transition-colors whitespace-nowrap">
                          US返送依頼
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredItems.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <svg className="w-12 h-12 mx-auto mb-3 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">条件に一致する返送依頼が見つかりません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
