import Link from "next/link";

/**
 * ヒーローセクション
 * - サービスの一番のキャッチコピーと説明文を表示
 * - CTAボタン（無料で始める・デモを見る）を配置
 * - ダミーのダッシュボードイメージ（プレースホルダー）を表示
 */
export default function Hero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          {/* バッジ */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            日本人eBayセラー専用サービス
          </div>

          {/* メインキャッチコピー */}
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6">
            eBayの返品対応を、<br />
            <span className="text-blue-600">もっとスマートに。</span>
          </h1>

          {/* サブコピー */}
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            バイヤーからの返送品をアメリカの倉庫で受け取り、検品・保管・日本への再発送まで一元管理。
            複数eBayアカウントにも対応し、チームで効率よく返品業務を処理できます。
          </p>

          {/* CTAボタン群 */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              無料で始める →
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto bg-white text-slate-700 px-8 py-3.5 rounded-xl font-semibold text-base border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              使い方を見る
            </a>
          </div>

          {/* 信頼バッジ */}
          <p className="text-xs text-slate-400 mt-5">
            クレジットカード不要 · 14日間無料トライアル · いつでも解約可能
          </p>
        </div>

        {/* ダッシュボードのプレースホルダー画像 */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
            {/* モックダッシュボードのヘッダーバー */}
            <div className="bg-slate-800 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <div className="flex-1 mx-4">
                <div className="bg-slate-700 text-slate-400 text-xs rounded px-3 py-1 w-48 mx-auto text-center">
                  app.returnflow.jp/dashboard
                </div>
              </div>
            </div>

            {/* モックダッシュボードの中身 */}
            <div className="flex h-80 bg-slate-50">
              {/* サイドバー */}
              <div className="w-48 bg-slate-900 p-4 hidden sm:block">
                <div className="text-slate-400 text-xs font-medium mb-3">メニュー</div>
                {["返送依頼", "US商品管理", "タスク管理", "設定"].map((item, i) => (
                  <div
                    key={item}
                    className={`text-xs px-2 py-2 rounded-lg mb-1 ${i === 1 ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"}`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* メインコンテンツエリア */}
              <div className="flex-1 p-5 overflow-hidden">
                <div className="text-sm font-semibold text-slate-700 mb-3">US商品管理</div>

                {/* ステータスタブ */}
                <div className="flex gap-2 mb-4">
                  {["すべて 69", "返品進行中 28", "保管中 40", "発送進行中 1"].map((tab, i) => (
                    <div
                      key={tab}
                      className={`text-xs px-3 py-1.5 rounded-full ${i === 0 ? "bg-blue-600 text-white" : "bg-white text-slate-500 border border-slate-200"}`}
                    >
                      {tab}
                    </div>
                  ))}
                </div>

                {/* ダミー商品リスト */}
                <div className="space-y-2">
                  {[
                    { name: "Brother Printer MFC-J995DW", status: "保管中", days: "12日", color: "bg-green-100 text-green-700" },
                    { name: "COACH Signature Bag Medium", status: "返品進行中", days: "3日", color: "bg-yellow-100 text-yellow-700" },
                    { name: "Dyson V11 Vacuum Cleaner", status: "発送進行中", days: "7日", color: "bg-blue-100 text-blue-700" },
                  ].map((item) => (
                    <div key={item.name} className="bg-white rounded-lg px-3 py-2.5 flex items-center justify-between border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-md"></div>
                        <div>
                          <div className="text-xs font-medium text-slate-700">{item.name}</div>
                          <div className="text-xs text-slate-400">保管期間: {item.days}</div>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.color}`}>{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
