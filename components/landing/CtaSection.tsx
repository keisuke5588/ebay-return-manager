import Link from "next/link";

/**
 * CTAセクション（Call To Action）
 * - ページ下部に配置する申し込みを促すセクション
 * - 強いキャッチコピーと申し込みボタンを配置
 */
export default function CtaSection() {
  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* キャッチコピー */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
          返品対応に費やす時間を、<br />
          本来の販売業務に使おう。
        </h2>
        <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
          ReturnFlowで返品管理を自動化・効率化。まずは14日間、無料でお試しください。
        </p>

        {/* ボタン */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-base hover:bg-blue-50 transition-colors shadow-lg"
          >
            無料で始める →
          </Link>
          <a
            href="mailto:support@returnflow.jp"
            className="w-full sm:w-auto bg-blue-700 text-white px-10 py-4 rounded-xl font-semibold text-base border border-blue-500 hover:bg-blue-800 transition-colors"
          >
            お問い合わせ
          </a>
        </div>

        {/* 安心感テキスト */}
        <p className="text-blue-300 text-sm mt-6">
          クレジットカード不要 · 14日間無料 · いつでも解約可能
        </p>
      </div>
    </section>
  );
}
