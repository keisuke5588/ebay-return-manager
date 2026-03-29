/**
 * フッターコンポーネント
 * - サービスロゴ・説明文
 * - ナビゲーションリンク（機能・サポート・法的）
 * - コピーライト
 */
export default function LandingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* ブランド情報 */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RF</span>
              </div>
              <span className="text-white font-bold text-lg">ReturnFlow</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              eBayで発生した返品リクエストをアメリカの倉庫で受け取り、検品・保管・日本への再発送まで一元管理するサービスです。
            </p>
            <div className="flex gap-3 mt-4">
              {/* X（旧Twitter）アイコン */}
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors" aria-label="X">
                <span className="text-xs font-bold text-slate-300">X</span>
              </a>
              {/* Noteアイコン */}
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors" aria-label="Note">
                <span className="text-xs font-bold text-slate-300">n</span>
              </a>
            </div>
          </div>

          {/* サービスリンク */}
          <div>
            <h4 className="text-slate-200 font-semibold text-sm mb-4">サービス</h4>
            <ul className="space-y-2 text-sm">
              {["機能一覧", "使い方", "料金プラン", "よくある質問", "変更履歴"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-slate-200 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* サポート・法的リンク */}
          <div>
            <h4 className="text-slate-200 font-semibold text-sm mb-4">サポート</h4>
            <ul className="space-y-2 text-sm">
              {["お問い合わせ", "利用規約", "プライバシーポリシー", "特定商取引法に基づく表示"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-slate-200 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* コピーライト */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© {currentYear} ReturnFlow. All rights reserved.</p>
          <p>eBay is a registered trademark of eBay Inc.</p>
        </div>
      </div>
    </footer>
  );
}
