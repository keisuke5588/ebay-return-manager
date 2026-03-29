/**
 * 主要機能紹介セクション
 * - サービスの10大機能をカード形式で表示
 * - アイコン・タイトル・説明文で構成
 */

// 機能データ（実際のページではこういったデータを別ファイルに分けることもある）
const features = [
  {
    icon: "🗂️",
    title: "複数eBayアカウント一元管理",
    description: "複数のeBayアカウントを切り替えることなく、すべての返品案件を1画面で確認・管理できます。",
    highlight: true,
  },
  {
    icon: "📦",
    title: "3段階パッケージ計測",
    description: "依頼時・倉庫到着時・保管時の3段階でサイズ・重量を記録。商品の状態変化をクレーム対応の証拠として活用できます。",
    highlight: false,
  },
  {
    icon: "📸",
    title: "検品写真・動画管理",
    description: "検品写真9〜11枚と開封動画を撮影・管理。一括ダウンロードでeBayのケース対応に素早く使えます。",
    highlight: false,
  },
  {
    icon: "💰",
    title: "料金の完全透明化",
    description: "返送・保管・発送の各費用を明細表示。ドル・円両建てで月次請求を確認できます。",
    highlight: false,
  },
  {
    icon: "💬",
    title: "Chatwork / Slack連携",
    description: "日本のeBayセラーが使い慣れたChatworkへ自動通知。チームの特定グループに即座にアラートを送れます。",
    highlight: true,
  },
  {
    icon: "✅",
    title: "タスク管理（双方向）",
    description: "倉庫スタッフからセラーへの確認依頼をタスクとして管理。「確認済み」クリックで業務が完結します。",
    highlight: false,
  },
  {
    icon: "🚚",
    title: "段階的な発送確定フロー",
    description: "オーダー選択 → 発送詳細入力 → 見積もり確認 → 発送確定の4ステップで誤発送を防止します。",
    highlight: false,
  },
  {
    icon: "⏰",
    title: "対応期限の可視化",
    description: "返品リクエストの対応期限を一覧表示。期限切れは赤字で警告表示するため、見落としを防げます。",
    highlight: false,
  },
  {
    icon: "👥",
    title: "チーム機能",
    description: "メンバー管理・チームチャット・通知の三位一体で、複数人での法人運用をサポートします。",
    highlight: false,
  },
  {
    icon: "🗓️",
    title: "保管日数のリアルタイム表示",
    description: "商品の保管日数をリアルタイムで表示。長期保管によるコスト増加を意識した運用が可能です。",
    highlight: false,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* セクションタイトル */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-blue-600 text-sm font-semibold tracking-wide uppercase mb-3">機能一覧</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            返品業務を効率化する<br />10の主要機能
          </h2>
          <p className="text-slate-500 text-base">
            eBay返品管理に必要なすべての機能を搭載。複雑な返品フローをシンプルに管理できます。
          </p>
        </div>

        {/* 機能カードグリッド */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`p-6 rounded-2xl border transition-shadow hover:shadow-md ${
                feature.highlight
                  ? "bg-blue-50 border-blue-200"
                  : "bg-slate-50 border-slate-100"
              }`}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-base font-semibold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
