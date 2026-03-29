/**
 * 料金プランセクション（ダミーデータ）
 * - 3つのプランをカード形式で表示
 * - 人気プランをハイライト表示
 * - 各プランの機能一覧を表示
 */

const plans = [
  {
    name: "スタータープラン",
    price: "$29",
    priceJPY: "約¥4,400",
    period: "/ 月",
    description: "副業・個人セラー向け。少量の返品対応に最適です。",
    features: [
      "eBayアカウント 1件",
      "月間返品処理 10件まで",
      "検品写真管理",
      "メール通知",
      "ステータス管理",
      "料金明細表示",
    ],
    notIncluded: ["Chatwork連携", "チームメンバー追加", "API連携"],
    cta: "無料で始める",
    popular: false,
  },
  {
    name: "ビジネスプラン",
    price: "$79",
    priceJPY: "約¥12,000",
    period: "/ 月",
    description: "本格的なeBay事業者向け。複数アカウント対応で効率化。",
    features: [
      "eBayアカウント 5件まで",
      "月間返品処理 50件まで",
      "検品写真・動画管理",
      "メール通知",
      "ステータス管理",
      "料金明細表示",
      "Chatwork連携",
      "チームメンバー 3名まで",
      "タスク管理",
    ],
    notIncluded: ["API連携"],
    cta: "14日間無料で試す",
    popular: true,
  },
  {
    name: "エンタープライズ",
    price: "要相談",
    priceJPY: "",
    period: "",
    description: "大規模事業者・法人向け。カスタム対応が可能です。",
    features: [
      "eBayアカウント 無制限",
      "月間返品処理 無制限",
      "検品写真・動画管理",
      "全通知チャンネル対応",
      "ステータス管理",
      "料金明細表示",
      "Chatwork / Slack連携",
      "チームメンバー 無制限",
      "タスク管理",
      "専用サポート担当",
      "API連携",
    ],
    notIncluded: [],
    cta: "お問い合わせ",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションタイトル */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-blue-600 text-sm font-semibold tracking-wide uppercase mb-3">料金プラン</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            事業規模に合わせた<br />シンプルな料金体系
          </h2>
          <p className="text-slate-500 text-base">
            月額固定 + 従量課金のわかりやすい料金体系。まずは14日間無料でお試しいただけます。
          </p>
        </div>

        {/* 料金カードグリッド */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 relative ${
                plan.popular
                  ? "bg-blue-600 text-white border-blue-600 shadow-2xl shadow-blue-200 scale-105"
                  : "bg-white text-slate-900 border-slate-200"
              }`}
            >
              {/* 人気バッジ */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1 rounded-full">
                    人気No.1
                  </span>
                </div>
              )}

              {/* プラン名・価格 */}
              <div className="mb-6">
                <h3 className={`text-lg font-bold mb-1 ${plan.popular ? "text-white" : "text-slate-800"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.popular ? "text-blue-200" : "text-slate-500"}`}>
                  {plan.description}
                </p>
                <div className="flex items-end gap-1">
                  <span className={`text-4xl font-extrabold ${plan.popular ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm mb-1.5 ${plan.popular ? "text-blue-200" : "text-slate-500"}`}>
                    {plan.period}
                  </span>
                </div>
                {plan.priceJPY && (
                  <p className={`text-xs mt-1 ${plan.popular ? "text-blue-200" : "text-slate-400"}`}>
                    {plan.priceJPY}（為替による）
                  </p>
                )}
              </div>

              {/* CTAボタン */}
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm mb-6 transition-colors ${
                  plan.popular
                    ? "bg-white text-blue-600 hover:bg-blue-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta}
              </button>

              {/* 機能リスト */}
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <span className={`text-base flex-shrink-0 ${plan.popular ? "text-blue-200" : "text-blue-500"}`}>✓</span>
                    <span className={plan.popular ? "text-blue-100" : "text-slate-600"}>{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm opacity-40">
                    <span className="text-base flex-shrink-0">✕</span>
                    <span className={plan.popular ? "text-blue-100" : "text-slate-400"}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 注記 */}
        <p className="text-center text-xs text-slate-400 mt-8">
          ※ 上記は月額プラン料金です。別途、倉庫での作業料・保管料・発送料が従量課金で発生します。
        </p>
      </div>
    </section>
  );
}
