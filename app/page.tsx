/**
 * ダッシュボード（管理画面のトップページ）
 *
 * アプリを起動したときに最初に表示されるページです。
 * eBay返品管理業務の全体状況を一目で把握できるように構成しています。
 *
 * 表示内容：
 * 1. サマリーカード（対応件数・保管数・発送数・請求金額）
 * 2. 対応期限が近い返送依頼（警告リスト）
 * 3. 最近到着した商品（直近5件）
 * 4. 未対応タスク一覧
 */

import Link from "next/link";
import { returnItems, returnStatusLabels, returnStatusColors } from "@/lib/data/returns";
import { products, productStatusLabels, productStatusColors } from "@/lib/data/products";
import { tasks, taskStatusLabels, taskConditionLabels, taskConditionColors } from "@/lib/data/tasks";

// ---- 集計ロジック ----

// 対応が必要な返送依頼件数（pending + expired）
const urgentReturns = returnItems.filter(
  (r) => r.status === "pending" || r.status === "expired"
);

// 保管中の商品数
const storedProducts = products.filter((p) => p.status === "in_storage");

// 今月の発送完了数（completedステータス）
const completedThisMonth = products.filter((p) => p.status === "completed");

// 今月の請求金額（ダミー計算）
const totalBillingUSD = 1248.5;

// 対応期限が近い・期限切れの返送依頼（deadlineが近い順に並び替え）
const urgentReturnsSorted = [...returnItems]
  .filter((r) => r.status === "pending" || r.status === "expired")
  .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

// 最近到着した商品（到着日の新しい順に5件）
const recentArrivals = [...products]
  .filter((p) => p.arrivedDate)
  .sort((a, b) => new Date(b.arrivedDate).getTime() - new Date(a.arrivedDate).getTime())
  .slice(0, 5);

// 未対応タスク（pending）
const pendingTasks = tasks.filter((t) => t.status === "pending");

// ---- ユーティリティ関数 ----

/** 期限切れかどうか判定する */
function isExpired(deadline: string): boolean {
  return new Date(deadline) < new Date();
}

/** 期限まで残り何日かを計算する */
function getDaysUntilDeadline(deadline: string): number {
  const diff = new Date(deadline).getTime() - new Date().getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">ダッシュボード</h1>
        <p className="text-sm text-slate-500 mt-1">2026年3月29日（日）現在の状況</p>
      </div>

      {/* ① サマリーカード */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* カード：対応が必要な返送依頼 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                対応が必要な返送依頼
              </p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {urgentReturns.length}
                <span className="text-base font-normal text-slate-500 ml-1">件</span>
              </p>
              <p className="text-xs text-red-500 mt-1">
                うち期限切れ {returnItems.filter(r => r.status === "expired").length}件
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <Link href="/returns" className="text-xs text-indigo-600 hover:underline mt-3 inline-block">
            一覧を確認 →
          </Link>
        </div>

        {/* カード：保管中の商品数 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                保管中の商品数
              </p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {storedProducts.length}
                <span className="text-base font-normal text-slate-500 ml-1">件</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">USウェアハウス保管中</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <Link href="/products" className="text-xs text-indigo-600 hover:underline mt-3 inline-block">
            一覧を確認 →
          </Link>
        </div>

        {/* カード：今月の発送完了数 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                今月の発送完了数
              </p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {completedThisMonth.length}
                <span className="text-base font-normal text-slate-500 ml-1">件</span>
              </p>
              <p className="text-xs text-green-500 mt-1">先月比 +2件</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <Link href="/jp-shipping" className="text-xs text-indigo-600 hover:underline mt-3 inline-block">
            JP返送管理を見る →
          </Link>
        </div>

        {/* カード：今月の請求金額 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                今月の請求金額
              </p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                ${totalBillingUSD.toLocaleString()}
              </p>
              <p className="text-xs text-slate-400 mt-1">≈ ¥187,275（参考）</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <Link href="/settings" className="text-xs text-indigo-600 hover:underline mt-3 inline-block">
            料金詳細を見る →
          </Link>
        </div>
      </div>

      {/* ② 対応期限が近い返送依頼（警告リスト） */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-base font-semibold text-slate-800">対応期限が近い返送依頼</h2>
            <span className="ml-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
              {urgentReturnsSorted.length}件
            </span>
          </div>
          <Link href="/returns" className="text-sm text-indigo-600 hover:underline">
            すべて見る
          </Link>
        </div>

        <div className="divide-y divide-slate-50">
          {urgentReturnsSorted.map((item) => {
            const expired = isExpired(item.deadline);
            const daysLeft = getDaysUntilDeadline(item.deadline);

            return (
              <div
                key={item.id}
                className={`flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors ${
                  expired ? "bg-red-50/50" : ""
                }`}
              >
                {/* 国旗 */}
                <span className="text-2xl">{item.buyerCountryFlag}</span>

                {/* 商品名・バイヤー名 */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{item.productName}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.buyerName}
                    <span className="mx-1.5 text-slate-300">|</span>
                    {item.ebayAccount}
                  </p>
                </div>

                {/* 対応期限 */}
                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-semibold ${expired ? "text-red-600" : "text-orange-500"}`}>
                    {expired
                      ? `${Math.abs(daysLeft)}日超過`
                      : daysLeft === 0
                      ? "本日期限"
                      : `あと${daysLeft}日`}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">期限：{item.deadline}</p>
                </div>

                {/* ステータスバッジ */}
                <span className={`flex-shrink-0 text-xs px-2 py-1 rounded-full font-medium ${returnStatusColors[item.status]}`}>
                  {returnStatusLabels[item.status]}
                </span>

                {/* 詳細リンク */}
                <Link href="/returns" className="flex-shrink-0 text-xs text-indigo-600 hover:underline">
                  詳細
                </Link>
              </div>
            );
          })}

          {urgentReturnsSorted.length === 0 && (
            <p className="text-sm text-slate-400 text-center py-8">対応が必要な案件はありません</p>
          )}
        </div>
      </div>

      {/* ③ 最近到着した商品（直近5件） と ④ 未対応タスク を横並びに */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* ③ 最近到着した商品 */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              <h2 className="text-base font-semibold text-slate-800">最近到着した商品</h2>
            </div>
            <Link href="/products" className="text-sm text-indigo-600 hover:underline">
              すべて見る
            </Link>
          </div>

          <div className="divide-y divide-slate-50">
            {recentArrivals.map((product) => (
              <div key={product.id} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors">
                {/* 商品画像プレースホルダー */}
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>

                {/* 商品情報 */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{product.productName}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {product.ebayAccount}
                    <span className="mx-1.5 text-slate-300">|</span>
                    到着日：{product.arrivedDate}
                  </p>
                </div>

                {/* ステータスバッジ */}
                <span className={`flex-shrink-0 text-xs px-2 py-1 rounded-full font-medium ${productStatusColors[product.status]}`}>
                  {productStatusLabels[product.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ④ 未対応タスク */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h2 className="text-base font-semibold text-slate-800">未対応タスク</h2>
              <span className="ml-1 px-2 py-0.5 bg-pink-100 text-pink-700 text-xs font-medium rounded-full">
                {pendingTasks.length}件
              </span>
            </div>
            <Link href="/tasks" className="text-sm text-indigo-600 hover:underline">
              すべて見る
            </Link>
          </div>

          <div className="divide-y divide-slate-50">
            {pendingTasks.map((task) => (
              <div key={task.id} className="px-5 py-3.5 bg-pink-50/40 hover:bg-pink-50 transition-colors">
                {/* タスク内容 */}
                <p className="text-sm text-slate-700 line-clamp-2">{task.content}</p>

                {/* メタ情報 */}
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="text-xs text-slate-500 font-mono">{task.baypackId}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${taskConditionColors[task.productCondition]}`}>
                    {taskConditionLabels[task.productCondition]}
                  </span>
                  <span className="text-xs text-slate-400">{task.updatedAt}</span>
                  <Link href="/tasks" className="text-xs text-indigo-600 hover:underline ml-auto">
                    確認済みにする
                  </Link>
                </div>
              </div>
            ))}

            {pendingTasks.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-8">未対応タスクはありません</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
