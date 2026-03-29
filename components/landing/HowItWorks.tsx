/**
 * 使い方（ビジネスフロー）セクション
 * - 返品発生から完了までの8ステップを図解で表示
 * - ステップ番号・アイコン・タイトル・説明で構成
 */

const steps = [
  {
    step: 1,
    icon: "🛒",
    title: "返品リクエスト発生",
    description: "eBayでバイヤーから返品リクエストが届くと、ReturnFlowに自動で連携されます。",
  },
  {
    step: 2,
    icon: "📋",
    title: "返送依頼を作成",
    description: "JPラベル作成またはUS返送依頼をワンクリックで実行。バイヤーへの返送ラベル発行もスムーズです。",
  },
  {
    step: 3,
    icon: "✈️",
    title: "バイヤーが返送",
    description: "バイヤーが商品を返送。追跡番号でリアルタイムに状況を確認できます。対応期限超過は赤字で警告。",
  },
  {
    step: 4,
    icon: "🏭",
    title: "US倉庫に到着・検品",
    description: "アメリカの倉庫に商品が到着。写真（9〜11枚）・動画撮影、サイズ・重量を3段階で計測します。",
  },
  {
    step: 5,
    icon: "🔔",
    title: "セラーに通知・確認",
    description: "タスク管理・Chatwork・メールで通知。セラーが商品の状態を確認し「確認済み」に変更します。",
  },
  {
    step: 6,
    icon: "🔗",
    title: "発送依頼（オーダー選択）",
    description: "どのeBayオーダーに紐付けて発送するかを選択。同一SKUが複数ある場合も正確に紐付けできます。",
  },
  {
    step: 7,
    icon: "💵",
    title: "発送詳細・見積もり確認",
    description: "発送業者・配送方法を選択し、送料・保険料・手数料の内訳を確認してから発送を確定します。",
  },
  {
    step: 8,
    icon: "🧾",
    title: "月次請求",
    description: "すべての費用をドル・円両建てで月次請求。返送・保管・発送の各明細が一目でわかります。",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションタイトル */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-blue-600 text-sm font-semibold tracking-wide uppercase mb-3">使い方</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            返品発生から完了まで、<br />8ステップで完結
          </h2>
          <p className="text-slate-500 text-base">
            複雑な返品フローをシステムが自動サポート。セラーは確認・判断だけに集中できます。
          </p>
        </div>

        {/* ステップ一覧 */}
        <div className="relative">
          {/* 縦のつなぎ線（PC表示用） */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 -translate-x-1/2"></div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className={`flex items-start gap-6 lg:gap-0 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* カード（左右交互に配置） */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className={`flex items-start gap-4 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                      <div className="text-3xl flex-shrink-0">{step.icon}</div>
                      <div>
                        <div className="text-xs text-blue-600 font-semibold mb-1">STEP {step.step}</div>
                        <h3 className="text-base font-bold text-slate-800 mb-2">{step.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 中央のステップ番号バッジ（PC表示用） */}
                <div className="hidden lg:flex w-2/12 justify-center items-center">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg shadow-blue-200 z-10 relative">
                    {step.step}
                  </div>
                </div>

                {/* スペーサー（右側カードがない場合） */}
                <div className="hidden lg:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
