/**
 * ランディングページ（トップページ）
 *
 * 各セクションコンポーネントをインポートして組み立てています。
 * コンポーネントの分割によって、各セクションを独立して編集しやすくなっています。
 */
import LandingHeader from "@/components/landing/LandingHeader";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Pricing from "@/components/landing/Pricing";
import CtaSection from "@/components/landing/CtaSection";
import LandingFooter from "@/components/landing/LandingFooter";

export default function Home() {
  return (
    <>
      {/* ヘッダー（固定表示） */}
      <LandingHeader />

      {/* メインコンテンツ */}
      <main>
        {/* ① ヒーロー：サービスのキャッチコピーとダッシュボードイメージ */}
        <Hero />

        {/* ② 主要機能の紹介 */}
        <Features />

        {/* ③ 利用フロー（8ステップ図解） */}
        <HowItWorks />

        {/* ④ 料金プラン（ダミー） */}
        <Pricing />

        {/* ⑤ CTAセクション（申し込みを促す） */}
        <CtaSection />
      </main>

      {/* フッター */}
      <LandingFooter />
    </>
  );
}
