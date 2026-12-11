import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const factMetrics = [
  {
    code: "01 / アーキテクチャ",
    title: "ローカル完結設計",
    description: "クラウドAPI・外部LLM非依存の自律稼働",
  },
  {
    code: "02 / 事業構造",
    title: "3つの事業領域",
    description: "自律防衛保守 / 現場・施設DX / ストア配信アプリ",
  },
  {
    code: "03 / 研究公開",
    title: "学術プレプリント公開",
    description: "Zenodo公開論文：IISA / 360-DQHM",
  },
  {
    code: "04 / 配布実績",
    title: "公式ストア・OSS展開",
    description: "Microsoft Store配信・ブラウザ拡張・GitHub公開",
  },
] as const;

const newsItems = [
  {
    date: "2026.12",
    badge: "お知らせ",
    badgeStyle: "border-slate-300 bg-slate-100 text-slate-700",
    title: "NEXSPACE 公式サイト（nexspace.jp）をコーポレート構成へ刷新",
    href: "/company",
  },
  {
    date: "2026.12",
    badge: "ストア配信",
    badgeStyle: "border-sky-300 bg-sky-50 text-sky-800",
    title: "クロスAIローカル記憶共有アプリ『AI Bridge』（Windows版・Chrome / Edge拡張機能）を公開",
    href: "/products/aibridge",
  },
  {
    date: "2026.12",
    badge: "ストア配信",
    badgeStyle: "border-sky-300 bg-sky-50 text-sky-800",
    title: "超軽量・重要フォルダ保護＆異常検知アプリ『NEXSPACE AIMS』をMicrosoft Storeにて公開",
    href: "/products/aims",
  },
  {
    date: "2026.11",
    badge: "OSS公開",
    badgeStyle: "border-slate-300 bg-slate-100 text-slate-700",
    title: "Windows向け画面OFF＆消音ユーティリティ『ZeLux』をGitHubでOSS公開、Microsoft Storeへ提出",
    href: "/products/zelux",
  },
  {
    date: "2026.11",
    badge: "技術公開",
    badgeStyle: "border-slate-300 bg-slate-100 text-slate-700",
    title: "Pure Rust自律保守・自己再生エンジン『AIMS v0.2（aims-engine）』Public Showcaseを公開",
    href: "/products/aims-engine",
  },
  {
    date: "2026.07",
    badge: "ストア配信",
    badgeStyle: "border-sky-300 bg-sky-50 text-sky-800",
    title: "『じぶんサイト / JibunSite』および『Denki Scope』をMicrosoft Storeにて配信開始",
    href: "/products",
  },
] as const;

const businessDomains = [
  {
    code: "DOMAIN 01",
    accentBorder: "border-t-slate-500",
    title: "自律型セキュリティ・システム保守基盤",
    description:
      "外部LLMやクラウドに頼らず、ローカル端末・閉域網サーバーを自律的に監視・防御・自己修復する基幹ソフトウェアを提供。",
    target: "法人導入・OEM・ローカル保護",
    products: "NEXSPACE AIMS / AIMS v0.2 / NGND",
  },
  {
    code: "DOMAIN 02",
    accentBorder: "border-t-sky-600",
    title: "現場業務・医療介護DXソリューション",
    description:
      "医療・介護福祉施設の申し送り支援や、複数ローカルサーバーの一元運用管理など、実務フローに直結する支援システムを構築。",
    target: "施設・事業者向け導入",
    products: "CareLingual / NDSM",
  },
  {
    code: "DOMAIN 03",
    accentBorder: "border-t-slate-500",
    title: "デスクトップ＆モバイル実用ソフトウェア",
    description:
      "クロスAI記憶共有、ローカルWeb制作、PC電力可視化、省電力制御、顧客対応管理など、実務向けアプリをストアおよびOSSで展開。",
    target: "公式ストア配信・GitHub OSS",
    products: "AI Bridge / じぶんサイト / Denki Scope / ZeLux / CRMタスクチェッカー",
  },
] as const;

const architectureLayers = [
  {
    layer: "Layer 1｜独自理論・記憶構造",
    title: "IISA & 360-DQHM",
    description: "複素位相連想記憶・非言語判定モデル（Zenodo論文公開）",
    tone: "border-slate-700 bg-slate-800 text-white",
    labelTone: "text-sky-300",
    descTone: "text-slate-200",
  },
  {
    layer: "Layer 2｜自律防衛・保守エンジン",
    title: "NEXSPACE AIMS / AIMS v0.2 / NGND",
    description: "外部LLM非依存のリアルタイム保護・4段階自律復旧",
    tone: "border-slate-300 border-l-4 border-l-slate-500 bg-white text-slate-800",
    labelTone: "text-sky-700",
    descTone: "text-slate-600",
  },
  {
    layer: "Layer 3｜現場DX・ネイティブアプリ",
    title: "AI Bridge / CareLingual / Store製品群",
    description: "日常業務・施設運用・個人端末へ直接組み込む実用ソフトウェア",
    tone: "border-slate-300 border-l-4 border-l-sky-600 bg-white text-slate-800",
    labelTone: "text-sky-700",
    descTone: "text-slate-600",
  },
] as const;

const dedicatedSections = [
  {
    eyebrow: "PRODUCTS",
    title: "プロダクト一覧",
    description:
      "Microsoft Store 配信中アプリ、法人・施設向け基盤、GitHub OSSツールなど、提供中プロダクトの仕様と入手先をまとめています。",
    href: "/products",
    cta: "プロダクト一覧を見る",
  },
  {
    eyebrow: "PROMOTION",
    title: "プロモーション映像",
    description:
      "ローカルAI・自律システム構想と主要プロダクトの動作イメージを紹介する公式プロモーション映像を専用ページで公開しています。",
    href: "/products/promotion",
    cta: "プロモーション映像を見る",
  },
  {
    eyebrow: "TECHNOLOGY & PAPERS",
    title: "技術・研究論文",
    description:
      "IISA（統合免疫システム構造）、360-DQHM（ホログラフィック連想記憶）、PackBuilder の設計思想と公開論文をご確認いただけます。",
    href: "/technology",
    cta: "技術・論文を見る",
  },
] as const;

export default function HomePage() {
  return (
    <div className="corporate-full-bleed w-full">
      {/* 1. フルワイド・コーポレートヒーロー帯 */}
      <section className="border-b border-slate-300 bg-[#030813] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded border border-sky-400/40 bg-sky-950/60 px-3 py-1 text-xs font-bold tracking-wide text-sky-200">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                LOCAL-FIRST AI &amp; SOFTWARE ENGINEERING
              </div>
              <h1 className="mt-5 border-l-4 border-sky-400 pl-4 text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
                {siteConfig.tagline}
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-slate-200 md:text-base">
                クラウド依存を抑え、ローカル環境・業務現場・施設運用の中で自律稼働するAI基盤および実用ソフトウェアを開発・提供しています。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="rounded bg-sky-600 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-sky-500"
                >
                  プロダクト一覧
                </Link>
                <Link
                  href="/products/promotion"
                  className="rounded border border-slate-500 bg-slate-900/80 px-5 py-3 text-xs font-bold text-white transition-colors hover:border-sky-400 hover:text-sky-200"
                >
                  プロモーション映像
                </Link>
                <Link
                  href="/consultation"
                  className="rounded border border-slate-600 px-5 py-3 text-xs font-bold text-slate-200 transition-colors hover:border-slate-300 hover:text-white"
                >
                  法人導入・OEM相談
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded">
                <Image
                  src="/img/hero-nexspace-earth.jpg"
                  alt="NEXSPACE コーポレートビジュアル"
                  width={1440}
                  height={854}
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ファクト指標バー帯 */}
      <section className="border-b border-slate-300 bg-white py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {factMetrics.map((item) => (
            <div
              key={item.code}
              className="rounded border border-slate-300 border-l-4 border-l-sky-600 bg-white p-4 shadow-xs"
            >
              <p className="text-xs font-bold text-sky-700">{item.code}</p>
              <p className="mt-1 text-sm font-bold text-slate-800">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. News & Releases（お知らせ・公開情報）帯 */}
      <section className="border-b border-slate-300 bg-[#f5f7fa] py-12 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="border-l-4 border-sky-600 pl-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">News &amp; Releases</p>
              <h2 className="mt-0.5 text-2xl font-extrabold text-slate-800">お知らせ・公開情報</h2>
            </div>
            <Link
              href="/products"
              className="rounded border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700"
            >
              製品・リリース一覧を見る →
            </Link>
          </div>

          <div className="mt-5 overflow-hidden rounded border border-slate-300 bg-white shadow-xs">
            <ul className="divide-y divide-slate-200">
              {newsItems.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="flex flex-col gap-2 px-4 py-3.5 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-500">{item.date}</span>
                    <span className={`inline-flex w-fit shrink-0 rounded border px-2.5 py-0.5 text-xs font-bold ${item.badgeStyle}`}>
                      {item.badge}
                    </span>
                    <span className="text-sm font-semibold text-slate-800">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Business Domains（事業領域＆3層アーキテクチャ）帯 */}
      <section className="border-b border-slate-300 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="border-l-4 border-sky-600 pl-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Business Domains</p>
            <h2 className="mt-0.5 text-2xl font-extrabold text-slate-800">事業領域</h2>
            <p className="mt-2 text-sm text-slate-600">
              NEXSPACEは、自律システム基盤・業務DX・一般向けソフトウェアの3領域で事業を展開しています。
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {businessDomains.map((domain) => (
              <article
                key={domain.code}
                className={`flex flex-col rounded border border-slate-300 border-t-2 ${domain.accentBorder} bg-white p-6 shadow-xs`}
              >
                <p className="text-xs font-bold tracking-wide text-sky-700">{domain.code}</p>
                <h3 className="mt-2 text-lg font-bold text-slate-800">{domain.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{domain.description}</p>
                <div className="mt-4 border-t border-slate-200 pt-3 text-xs font-semibold leading-relaxed text-slate-700">
                  <p>対象：{domain.target}</p>
                  <p className="mt-1 text-slate-600">主な製品：{domain.products}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded border border-slate-300 bg-[#f5f7fa] p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 pb-3">
              <h3 className="text-sm font-bold text-slate-800">NEXSPACE 3層アーキテクチャ構成</h3>
              <span className="rounded border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                設計基盤
              </span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {architectureLayers.map((layer) => (
                <div key={layer.layer} className={`rounded border p-4 ${layer.tone}`}>
                  <p className={`text-xs font-bold ${layer.labelTone}`}>{layer.layer}</p>
                  <p className="mt-1.5 text-sm font-bold">{layer.title}</p>
                  <p className={`mt-1 text-xs leading-relaxed ${layer.descTone}`}>{layer.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 専用ページ案内（Products / Promotion / Technology）帯 */}
      <section className="border-b border-slate-300 bg-[#f5f7fa] py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="border-l-4 border-sky-600 pl-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Directory</p>
            <h2 className="mt-0.5 text-2xl font-extrabold text-slate-800">製品・プロモーション・技術論文</h2>
            <p className="mt-2 text-sm text-slate-600">
              各製品の詳細仕様、プロモーション映像、基盤技術・公開論文はそれぞれの専用ページにてご覧いただけます。
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {dedicatedSections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="flex flex-col rounded border border-slate-300 border-t-2 border-t-sky-600 bg-white p-6 shadow-xs transition-colors hover:border-sky-600"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700">{section.eyebrow}</p>
                <h3 className="mt-2 text-lg font-bold text-slate-800">{section.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{section.description}</p>
                <span className="mt-5 inline-flex text-xs font-bold text-sky-700">{section.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Corporate Profile & Contact CTA 帯 */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 md:grid-cols-2">
          <div className="flex flex-col justify-between">
            <div>
              <div className="border-l-4 border-sky-600 pl-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Corporate Profile</p>
                <h2 className="mt-0.5 text-2xl font-extrabold text-slate-800">会社概要</h2>
              </div>

              <div className="mt-5 overflow-hidden rounded border border-slate-300 bg-white shadow-xs">
                <dl className="divide-y divide-slate-200 text-xs">
                  <div className="grid grid-cols-3 divide-x divide-slate-200">
                    <dt className="bg-slate-50 px-4 py-3 font-bold text-slate-700">屋号</dt>
                    <dd className="col-span-2 px-4 py-3 font-semibold text-slate-800">{siteConfig.legalName}</dd>
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-slate-200">
                    <dt className="bg-slate-50 px-4 py-3 font-bold text-slate-700">代表者</dt>
                    <dd className="col-span-2 px-4 py-3 font-semibold text-slate-800">{siteConfig.representative}</dd>
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-slate-200">
                    <dt className="bg-slate-50 px-4 py-3 font-bold text-slate-700">設立</dt>
                    <dd className="col-span-2 px-4 py-3 font-semibold text-slate-800">{siteConfig.established}</dd>
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-slate-200">
                    <dt className="bg-slate-50 px-4 py-3 font-bold text-slate-700">所在地</dt>
                    <dd className="col-span-2 px-4 py-3 font-semibold text-slate-800">{siteConfig.address}</dd>
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-slate-200">
                    <dt className="bg-slate-50 px-4 py-3 font-bold text-slate-700">事業内容</dt>
                    <dd className="col-span-2 px-4 py-3 font-semibold text-slate-800">
                      AIシステム開発・運用 / ローカルAI・業務運用支援プロダクト開発
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-4">
              <Link href="/company" className="inline-flex text-xs font-bold text-sky-700 hover:underline">
                会社概要・沿革の詳細を見る →
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded border border-slate-700 bg-slate-800 p-7 text-white shadow-xs">
            <div>
              <span className="inline-block rounded bg-sky-700 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                Contact &amp; Consultation
              </span>
              <h3 className="mt-3 text-xl font-bold">法人導入・OEMライセンス・技術相談のお問い合わせ</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-200 md:text-sm">
                自律防衛・自己再生エンジンの検証導入、施設向けシステムのカスタマイズ、業務支援開発についてお気軽にご相談ください。
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/consultation"
                className="rounded bg-sky-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-sky-500"
              >
                導入相談・資料請求
              </Link>
              <Link
                href="/contact"
                className="rounded border border-slate-500 bg-slate-700 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:border-slate-300"
              >
                お問い合わせフォーム
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
