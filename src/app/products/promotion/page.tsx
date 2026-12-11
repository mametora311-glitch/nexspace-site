import Link from "next/link";
import { PromoVideoPlayer } from "@/components/PromoVideoPlayer";

const relatedLinks = [
  {
    category: "DOMAIN 01 / 自律防御・自己再生",
    title: "自律防御・自己再生プロダクト",
    description:
      "完全ローカルで重要フォルダ保護と異常挙動検知を行う『NEXSPACE AIMS』や、Pure Rust 単一バイナリの自律保守エンジン『AIMS v0.2』の仕様・配布先を掲載しています。",
    links: [
      { href: "/products/aims", label: "NEXSPACE AIMS を見る" },
      { href: "/products/aims-engine", label: "AIMS v0.2（aims-engine）を見る" },
    ],
  },
  {
    category: "DOMAIN 03 / 実用ソフトウェア",
    title: "クロスAI記憶・実用ソフトウェア",
    description:
      "複数AI間の文脈を引き継ぐ『AI Bridge』をはじめ、Web制作『じぶんサイト』、電力可視化『Denki Scope』、省電力制御『ZeLux』など各種製品を一覧できます。",
    links: [{ href: "/products", label: "プロダクト一覧を見る" }],
  },
  {
    category: "R&D / 研究論文",
    title: "基礎理論・研究論文",
    description:
      "統合免疫システム構造『IISA』、360次元複素連想記憶『360-DQHM』、知識パック生成基盤『PackBuilder』など、製品を支える研究基盤を解説しています。",
    links: [{ href: "/technology", label: "技術・論文一覧を見る" }],
  },
] as const;

export default function PromotionPage() {
  return (
    <div className="w-full py-12 md:py-16">
      <section className="mb-10 border-l-4 border-sky-600 pl-4 md:pl-6">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">PROMOTION &amp; SHOWCASE</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 md:text-5xl">
          プロモーション映像・コンセプト紹介
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
          NEXSPACEが研究開発・実装を進めるローカルAI・自律システム構想および公開プロダクトの公式プロモーション映像です。
        </p>
      </section>

      <section className="rounded border border-slate-300 border-t-2 border-t-sky-600 bg-white p-4 shadow-xs md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold text-sky-700">OFFICIAL PROMOTION MOVIE</p>
            <h2 className="mt-1 text-lg font-bold text-slate-800">NEXSPACE コンセプト・システム紹介映像</h2>
          </div>
          <span className="rounded border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700">
            音声・音量調整対応
          </span>
        </div>

        <PromoVideoPlayer
          src="/videos/Brain_Promo_Final_Candidate_v7.mp4"
          poster="/videos/promo-poster.jpg"
        />

        <p className="mt-5 text-center text-xs leading-relaxed text-slate-600">
          映像プレイヤー下部のコントロールバーから、音声のオン／オフ切り替えおよび音量スライダーの調整が可能です。
        </p>
      </section>

      <section className="mt-14">
        <div className="mb-6 border-l-4 border-sky-600 pl-4">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">RELATED LINKS</p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-800">関連プロダクト・技術領域</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {relatedLinks.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded border border-slate-300 border-t-2 border-t-slate-500 bg-white p-6 shadow-xs"
            >
              <p className="text-xs font-bold text-sky-700">{item.category}</p>
              <h3 className="mt-2 text-lg font-bold text-slate-800">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
              <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                {item.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-xs font-bold text-sky-700 transition-colors hover:text-sky-900 hover:underline"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 flex flex-wrap gap-3 border-t border-slate-200 pt-8">
        <Link
          href="/products"
          className="rounded border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-sky-600 hover:text-sky-700"
        >
          プロダクト一覧へ戻る
        </Link>
        <Link
          href="/consultation"
          className="rounded bg-sky-700 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-sky-800"
        >
          導入相談・お問い合わせ
        </Link>
      </section>
    </div>
  );
}
