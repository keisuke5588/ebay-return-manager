/**
 * JP返送管理画面
 *
 * USウェアハウスから日本へ発送中・発送済みの商品を管理する画面です。
 * （今後の実装予定画面 - 現在はプレースホルダー表示）
 */

import Link from "next/link";
import { products, productStatusLabels, productStatusColors } from "@/lib/data/products";

// 発送進行中・完了の商品を抽出
const shippingProducts = products.filter(
  (p) => p.status === "shipping_in_progress" || p.status === "completed"
);

export default function JpShippingPage() {
  return (
    <div className="space-y-5">

      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">JP返送管理</h1>
        <p className="text-sm text-slate-500 mt-1">USウェアハウスから日本へ発送中・発送済みの商品一覧</p>
      </div>

      {/* ステータス集計 */}
      <div className="grid grid-cols-2 gap-4 max-w-sm">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <p className="text-xs text-slate-500">発送進行中</p>
          <p className="text-2xl font-bold text-purple-600 mt-1">
            {products.filter(p => p.status === "shipping_in_progress").length}
            <span className="text-base font-normal text-slate-400 ml-1">件</span>
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <p className="text-xs text-slate-500">今月完了</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {products.filter(p => p.status === "completed").length}
            <span className="text-base font-normal text-slate-400 ml-1">件</span>
          </p>
        </div>
      </div>

      {/* 商品一覧テーブル */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">商品</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">管理番号</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">eBayアカウント</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">発送状況</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">詳細</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {shippingProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="font-medium text-slate-800 max-w-xs truncate">{product.productName}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-mono font-medium text-indigo-700 bg-indigo-50 px-2 py-1 rounded">
                      {product.baypackId}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{product.ebayAccount}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${productStatusColors[product.status]}`}>
                      {productStatusLabels[product.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-xs text-indigo-600 hover:underline"
                    >
                      詳細を見る
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {shippingProducts.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <p className="text-sm">発送中・発送済みの商品はありません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
