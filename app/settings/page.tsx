"use client";

/**
 * 設定画面
 *
 * eBayアカウント管理・メンバー管理・通知設定・料金確認の
 * 4つのタブで構成された設定画面です。
 */

import { useState } from "react";

// ---- ダミーデータ ----

const dummyEbayAccounts = [
  {
    id: "a1",
    name: "jp_seller_yamada",
    linkedAt: "2025-10-15",
    expiresAt: "2026-10-15",
    status: "active" as const,
    senderName: "山田 太郎",
  },
  {
    id: "a2",
    name: "jp_seller_tanaka",
    linkedAt: "2025-11-20",
    expiresAt: "2026-11-20",
    status: "active" as const,
    senderName: "田中 花子",
  },
  {
    id: "a3",
    name: "jp_seller_suzuki",
    linkedAt: "2025-08-01",
    expiresAt: "2026-03-01",
    status: "expired" as const,
    senderName: "鈴木 一郎",
  },
];

const dummyMembers = [
  { id: "m1", name: "山田 太郎", email: "yamada@example.com", role: "管理者" },
  { id: "m2", name: "田中 花子", email: "tanaka@example.com", role: "メンバー" },
  { id: "m3", name: "鈴木 一郎", email: "suzuki@example.com", role: "メンバー" },
];

const dummyBillings = [
  { month: "2026年3月", usd: 1248.5, jpy: 187275, status: "未払い" },
  { month: "2026年2月", usd: 985.0, jpy: 147750, status: "支払済み" },
  { month: "2026年1月", usd: 1120.0, jpy: 168000, status: "支払済み" },
  { month: "2025年12月", usd: 1480.5, jpy: 222075, status: "支払済み" },
  { month: "2025年11月", usd: 870.0, jpy: 130500, status: "支払済み" },
];

// タブ定義
const tabs = [
  { id: "ebay", label: "eBayアカウント" },
  { id: "members", label: "メンバー管理" },
  { id: "notifications", label: "通知設定" },
  { id: "billing", label: "料金確認" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("ebay");

  // 通知設定の状態
  const [baypackNotify, setBaypackNotify] = useState(true);
  const [emailNotify, setEmailNotify] = useState(true);
  const [emailAddress, setEmailAddress] = useState("yamada@example.com");
  const [chatworkEnabled, setChatworkEnabled] = useState(false);
  const [chatworkToken, setChatworkToken] = useState("");
  const [chatworkRoom, setChatworkRoom] = useState("");

  return (
    <div className="space-y-5 max-w-4xl">

      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">設定</h1>
        <p className="text-sm text-slate-500 mt-1">アカウント・メンバー・通知の設定を管理します</p>
      </div>

      {/* タブナビゲーション */}
      <div className="flex gap-1 border-b border-slate-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-4 py-2.5 text-sm font-medium border-b-2 transition-colors
              ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:text-slate-700"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ① eBayアカウント管理 */}
      {activeTab === "ebay" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-slate-600">連携中のeBayアカウントを管理します。</p>
            <button className="flex items-center gap-2 text-sm px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              アカウントを追加
            </button>
          </div>

          {/* アカウント一覧 */}
          <div className="space-y-3">
            {dummyEbayAccounts.map((account) => (
              <div key={account.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* eBayアイコン（プレースホルダー） */}
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 font-bold text-sm">
                      eB
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-slate-800">{account.name}</p>
                        {/* ステータスバッジ */}
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          account.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {account.status === "active" ? "連携済み" : "期限切れ"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        連携日：{account.linkedAt}
                        <span className="mx-2 text-slate-300">|</span>
                        有効期限：{account.expiresAt}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        送り主名：{account.senderName}
                      </p>
                    </div>
                  </div>

                  {/* アクションボタン */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button className="text-xs px-3 py-1.5 border border-indigo-300 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors">
                      再連携
                    </button>
                    <button className="text-xs px-3 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 transition-colors">
                      削除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ② メンバー管理 */}
      {activeTab === "members" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-slate-600">チームメンバーの管理を行います。</p>
            <button className="flex items-center gap-2 text-sm px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              メンバーを追加
            </button>
          </div>

          {/* メンバー一覧 */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">名前</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">メールアドレス</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">権限</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {dummyMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm font-bold">
                          {member.name.charAt(0)}
                        </div>
                        <span className="font-medium text-slate-800">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{member.email}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        member.role === "管理者"
                          ? "bg-indigo-100 text-indigo-700"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        {member.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="text-xs text-indigo-600 hover:underline">編集</button>
                        <span className="text-slate-300">|</span>
                        <button className="text-xs text-red-500 hover:underline">削除</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ③ 通知設定 */}
      {activeTab === "notifications" && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">通知の受け取り方法を設定します。</p>

          {/* BayPack内通知 */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">BayPack内通知</p>
                <p className="text-sm text-slate-500 mt-0.5">管理画面内のベルアイコンで通知を受け取ります</p>
              </div>
              {/* ON/OFFトグル */}
              <button
                onClick={() => setBaypackNotify(!baypackNotify)}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${
                  baypackNotify ? "bg-indigo-600" : "bg-slate-300"
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                  baypackNotify ? "left-6" : "left-1"
                }`} />
              </button>
            </div>
          </div>

          {/* メール通知 */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">メール通知</p>
                <p className="text-sm text-slate-500 mt-0.5">指定のメールアドレスに通知を送信します</p>
              </div>
              <button
                onClick={() => setEmailNotify(!emailNotify)}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${
                  emailNotify ? "bg-indigo-600" : "bg-slate-300"
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                  emailNotify ? "left-6" : "left-1"
                }`} />
              </button>
            </div>
            {emailNotify && (
              <div>
                <label className="text-xs text-slate-500 block mb-1">通知先メールアドレス</label>
                <input
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}
          </div>

          {/* Chatwork連携 */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">Chatwork連携</p>
                <p className="text-sm text-slate-500 mt-0.5">ChatworkのグループチャットにBOT通知を送信します</p>
              </div>
              <button
                onClick={() => setChatworkEnabled(!chatworkEnabled)}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative flex-shrink-0 ${
                  chatworkEnabled ? "bg-indigo-600" : "bg-slate-300"
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                  chatworkEnabled ? "left-6" : "left-1"
                }`} />
              </button>
            </div>
            {chatworkEnabled && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500 block mb-1">APIトークン</label>
                  <input
                    type="text"
                    value={chatworkToken}
                    onChange={(e) => setChatworkToken(e.target.value)}
                    placeholder="Chatwork APIトークンを入力"
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">通知先グループチャット</label>
                  <select
                    value={chatworkRoom}
                    onChange={(e) => setChatworkRoom(e.target.value)}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">APIトークンを入力すると自動取得されます</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 保存ボタン */}
          <div className="flex justify-end">
            <button className="px-6 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
              設定を保存
            </button>
          </div>
        </div>
      )}

      {/* ④ 料金確認 */}
      {activeTab === "billing" && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">月次の請求金額とお支払い状況を確認できます。</p>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">年月</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">金額（USD）</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">金額（JPY）</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">お支払い状況</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">詳細</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {dummyBillings.map((billing) => (
                  <tr key={billing.month} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-700">{billing.month}</td>
                    <td className="px-5 py-4 text-slate-700">${billing.usd.toLocaleString()}</td>
                    <td className="px-5 py-4 text-slate-600">¥{billing.jpy.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        billing.status === "支払済み"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {billing.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-xs text-indigo-600 hover:underline">詳細を見る</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
