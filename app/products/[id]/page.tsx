"use client";

/**
 * 商品詳細画面
 *
 * 保管中の商品の詳細情報を確認・操作する画面です。
 * URLパラメーター [id] で商品を特定します。
 *
 * セクション構成：
 * 1. 商品情報（管理番号・SKU・商品名・申告価格・コンディション）
 * 2. 写真・動画（検品写真サムネイルグリッド）
 * 3. 返送情報（バイヤー・追跡番号など）
 * 4. パッケージ情報（サイズ・重量）
 * 5. 料金情報（明細）
 * 6. MEMO（自由記入欄）
 * 7. チームチャット
 */

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { products, productStatusLabels, productStatusColors } from "@/lib/data/products";

// ダミーの返送情報（実際はAPIから取得）
const dummyReturnInfo = {
  buyerName: "john_smith_99",
  orderNo: "12-09876-54321",
  trackingNo: "9400111899223456789012",
  requestDate: "2026-03-20",
  arrivedDate: "2026-03-25",
};

// ダミーの発送情報
const dummyShippingInfo = {
  trackingNo: "未発送",
  requestDate: "未依頼",
  arrivedDate: "未着",
};

// ダミーの料金情報
const dummyFees = {
  returnFee: 25.0,
  optionFee: 5.0,
  storageFee: 10.0,
  shippingFee: 0,
  total: 40.0,
};

// ダミーのチームチャット
const dummyComments = [
  {
    id: "c1",
    author: "Mike Johnson",
    content: "商品を受け取りました。外観は良好です。検品写真を撮影しました。",
    timestamp: "2026-03-25 14:30",
    isStaff: true,
  },
  {
    id: "c2",
    author: "山田 太郎",
    content: "ありがとうございます。そのまま保管をお願いします。",
    timestamp: "2026-03-25 16:00",
    isStaff: false,
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  // IDからダミーデータを検索
  const product = products.find((p) => p.id === productId);

  // メモの状態
  const [memo, setMemo] = useState("バイヤーから返品の理由は「商品の説明と異なる」とのこと。");
  // チャット入力
  const [chatInput, setChatInput] = useState("");
  const [notifyMembers, setNotifyMembers] = useState(false);
  // 写真タブ（写真/動画切り替え）
  const [photoTab, setPhotoTab] = useState<"photo" | "video">("photo");

  // 商品が見つからない場合
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400">
        <svg className="w-16 h-16 mb-4 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg font-medium">商品が見つかりません</p>
        <Link href="/products" className="mt-4 text-sm text-indigo-600 hover:underline">
          商品一覧に戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-5xl">

      {/* パンくずリスト・ページタイトル */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <Link href="/products" className="hover:text-indigo-600 transition-colors">
            US商品管理
          </Link>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="font-mono text-indigo-700">{product.baypackId}</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-xl font-bold text-slate-800 leading-snug">{product.productName}</h1>
          <span className={`flex-shrink-0 text-sm px-3 py-1 rounded-full font-medium ${productStatusColors[product.status]}`}>
            {productStatusLabels[product.status]}
          </span>
        </div>
      </div>

      {/* セクション群 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* 左カラム（主要情報） */}
        <div className="lg:col-span-2 space-y-5">

          {/* ① 商品情報 */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">商品情報</h2>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
              <div>
                <dt className="text-xs text-slate-400">BayPack管理番号</dt>
                <dd className="text-sm font-mono font-medium text-indigo-700 mt-0.5">{product.baypackId}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">セラーSKU</dt>
                <dd className="text-sm font-mono text-slate-700 mt-0.5">{product.sellerSku}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-slate-400">商品名</dt>
                <dd className="text-sm text-slate-800 mt-0.5">{product.productName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">申告価格</dt>
                <dd className="text-sm font-medium text-slate-700 mt-0.5">${product.declaredValue.toFixed(2)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">コンディション</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{product.condition}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">eBayアカウント</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{product.ebayAccount}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">保管日数</dt>
                <dd className={`text-sm font-medium mt-0.5 ${product.storageDays > 14 ? "text-orange-500" : "text-slate-700"}`}>
                  {product.storageDays}日
                </dd>
              </div>
            </dl>
          </section>

          {/* ② 写真・動画 */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">写真・動画</h2>
              <div className="flex items-center gap-2">
                {/* タブ切り替え */}
                <div className="flex bg-slate-100 rounded-lg p-0.5">
                  <button
                    onClick={() => setPhotoTab("photo")}
                    className={`text-xs px-3 py-1 rounded-md transition-colors ${
                      photoTab === "photo" ? "bg-white shadow-sm text-slate-700" : "text-slate-500"
                    }`}
                  >
                    写真
                  </button>
                  <button
                    onClick={() => setPhotoTab("video")}
                    className={`text-xs px-3 py-1 rounded-md transition-colors ${
                      photoTab === "video" ? "bg-white shadow-sm text-slate-700" : "text-slate-500"
                    }`}
                  >
                    動画
                  </button>
                </div>
                {/* 一括ダウンロードボタン */}
                <button className="flex items-center gap-1 text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  一括DL
                </button>
              </div>
            </div>

            {photoTab === "photo" ? (
              /* 検品写真グリッド（プレースホルダー） */
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-slate-200 transition-colors"
                  >
                    <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                ))}
              </div>
            ) : (
              /* 動画タブ */
              <div className="flex items-center justify-center h-32 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                <div className="text-center">
                  <svg className="w-10 h-10 text-slate-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm text-slate-400">動画が1件あります</p>
                </div>
              </div>
            )}
          </section>

          {/* ③ 返送情報 */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">返送情報</h2>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
              <div>
                <dt className="text-xs text-slate-400">バイヤー名</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{dummyReturnInfo.buyerName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Order No.</dt>
                <dd className="text-sm font-mono text-slate-700 mt-0.5">{dummyReturnInfo.orderNo}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-slate-400">追跡番号（US→倉庫）</dt>
                <dd className="text-sm font-mono text-indigo-700 mt-0.5">{dummyReturnInfo.trackingNo}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">依頼日</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{dummyReturnInfo.requestDate}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">到着日</dt>
                <dd className="text-sm text-slate-700 mt-0.5">{dummyReturnInfo.arrivedDate}</dd>
              </div>
            </dl>
          </section>

          {/* ④ 発送情報 */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">発送情報（倉庫→日本）</h2>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
              <div className="col-span-2">
                <dt className="text-xs text-slate-400">追跡番号（倉庫→JP）</dt>
                <dd className="text-sm text-slate-400 italic mt-0.5">{dummyShippingInfo.trackingNo}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">依頼日</dt>
                <dd className="text-sm text-slate-400 italic mt-0.5">{dummyShippingInfo.requestDate}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">到着日</dt>
                <dd className="text-sm text-slate-400 italic mt-0.5">{dummyShippingInfo.arrivedDate}</dd>
              </div>
            </dl>
          </section>
        </div>

        {/* 右カラム（サブ情報） */}
        <div className="space-y-5">

          {/* ⑤ パッケージ情報 */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">パッケージ情報</h2>
            <div className="space-y-3">
              {/* 到着時 */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5">到着時</p>
                <dl className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <dt className="text-slate-400">サイズ（cm）</dt>
                    <dd className="text-slate-700 font-medium">
                      {product.sizesCm.length} × {product.sizesCm.width} × {product.sizesCm.height}
                    </dd>
                  </div>
                  <div className="flex justify-between text-xs">
                    <dt className="text-slate-400">重量（kg）</dt>
                    <dd className="text-slate-700 font-medium">{product.weightKg}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* ⑥ 料金情報 */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">料金情報</h2>
            <dl className="space-y-2">
              <div className="flex justify-between text-sm">
                <dt className="text-slate-500">返送手数料</dt>
                <dd className="text-slate-700">${dummyFees.returnFee.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-slate-500">オプション料金</dt>
                <dd className="text-slate-700">${dummyFees.optionFee.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-slate-500">保管料</dt>
                <dd className="text-slate-700">${dummyFees.storageFee.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-slate-500">発送料</dt>
                <dd className="text-slate-400">未確定</dd>
              </div>
              {/* 合計 */}
              <div className="pt-2 mt-2 border-t border-slate-100 flex justify-between">
                <dt className="text-sm font-semibold text-slate-700">合計（概算）</dt>
                <dd className="text-sm font-bold text-indigo-700">${dummyFees.total.toFixed(2)}</dd>
              </div>
            </dl>
          </section>

          {/* 発送依頼ボタン */}
          <button className="w-full py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors">
            発送依頼をする
          </button>
        </div>
      </div>

      {/* ⑦ MEMO */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">MEMO</h2>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          className="w-full h-24 text-sm border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-slate-700"
          placeholder="メモを入力..."
        />
        <div className="flex justify-end mt-2">
          <button className="text-xs px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors">
            保存
          </button>
        </div>
      </section>

      {/* ⑧ チームチャット */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-4">チームチャット</h2>

        {/* コメント一覧 */}
        <div className="space-y-3 mb-4">
          {dummyComments.map((comment) => (
            <div key={comment.id} className={`flex gap-3 ${comment.isStaff ? "" : "flex-row-reverse"}`}>
              {/* アバター */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                comment.isStaff ? "bg-blue-100 text-blue-700" : "bg-indigo-100 text-indigo-700"
              }`}>
                {comment.author.charAt(0)}
              </div>
              {/* バブル */}
              <div className={`max-w-sm ${comment.isStaff ? "" : "items-end"}`}>
                <p className={`text-xs text-slate-400 mb-1 ${comment.isStaff ? "" : "text-right"}`}>
                  {comment.author} · {comment.timestamp}
                </p>
                <div className={`text-sm px-3 py-2 rounded-xl ${
                  comment.isStaff
                    ? "bg-slate-100 text-slate-700"
                    : "bg-indigo-600 text-white"
                }`}>
                  {comment.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* コメント入力欄 */}
        <div className="border border-slate-200 rounded-xl p-3">
          <textarea
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="コメントを入力..."
            className="w-full text-sm focus:outline-none resize-none h-16 text-slate-700"
          />
          <div className="flex items-center justify-between mt-2">
            {/* 他メンバーへの通知チェックボックス */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyMembers}
                onChange={(e) => setNotifyMembers(e.target.checked)}
                className="w-4 h-4 accent-indigo-600"
              />
              <span className="text-xs text-slate-500">他のメンバーに通知</span>
            </label>
            {/* 送信ボタン */}
            <button className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              送信
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
