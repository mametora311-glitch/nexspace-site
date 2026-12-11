import Link from "next/link";
import { archiveProducts } from "@/config/archiveProducts";
import { lifecycleLabels, products } from "@/config/products";

const currentProducts = products
  .filter((product) => product.showOnProducts)
  .sort((a, b) => a.priority - b.priority);

const newReleases = currentProducts.filter(
  (product) => product.category === "new_release" || product.isNew,
);
const storeApps = currentProducts.filter((product) => product.category === "store_app");
const iosApps = currentProducts.filter((product) => product.category === "ios_app");
const flagship = currentProducts.filter((product) => product.category === "flagship");
const business = currentProducts.filter((product) => product.category === "business" || product.category === "ops");
const medical = currentProducts.filter((product) => product.category === "medical_welfare");

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <Link
      href={product.href}
      className="flex h-full flex-col rounded border border-slate-300 border-t-2 border-t-sky-600 bg-white p-6 shadow-xs transition-colors hover:border-sky-600"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <span className="inline-flex rounded border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          {lifecycleLabels[product.lifecycle]}
        </span>
      </div>
      <h3 className="mt-3 text-2xl font-bold text-slate-800">{product.name}</h3>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{product.subtitle}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>
      {product.priceLabel ? (
        <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-bold text-slate-600">{product.priceLabel}</p>
      ) : null}
      <span className="mt-4 text-xs font-bold text-sky-700">{product.ctaLabel} →</span>
    </Link>
  );
}

export default function ProductsPage() {
  return (
    <div className="w-full py-12 md:py-16">
      <section className="mb-8 border-l-4 border-sky-600 pl-4 md:pl-6">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Products</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-800 md:text-5xl">プロダクト一覧</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
          NEXSPACEが開発・提供しているプロダクト。ローカル完結の自律AI基盤・セキュリティシステム、Microsoft Store配信中のWindowsアプリ、App Store向けのiPhone / iPadアプリ、業務支援プロダクトを掲載しています。
        </p>
      </section>

      <section className="mb-12 flex flex-col justify-between gap-4 rounded border border-slate-300 border-l-4 border-l-sky-600 bg-[#f5f7fa] p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">PROMOTION</p>
          <p className="mt-1 text-sm font-semibold text-slate-800">
            公式プロモーション映像・コンセプト紹介は専用ページにてご覧いただけます。
          </p>
        </div>
        <Link
          href="/products/promotion"
          className="inline-flex shrink-0 items-center justify-center rounded border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-sky-600 hover:text-sky-700"
        >
          プロモーション映像を見る →
        </Link>
      </section>

      <section className="space-y-12">
        {newReleases.length > 0 ? (
          <div>
            <h2 className="border-l-4 border-sky-600 pl-3 text-xl font-bold text-slate-800">New Products</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {newReleases.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        ) : null}

        <div>
          <h2 className="border-l-4 border-sky-600 pl-3 text-xl font-bold text-slate-800">Microsoft Store Apps</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {storeApps.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="border-l-4 border-slate-500 pl-3 text-xl font-bold text-slate-800">iOS Apps</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {iosApps.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>

        {flagship.length > 0 ? (
          <div>
            <h2 className="border-l-4 border-sky-600 pl-3 text-xl font-bold text-slate-800">Flagship</h2>
            <div className="mt-5 grid gap-5">
              {flagship.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        ) : null}

        <div>
          <h2 className="border-l-4 border-slate-500 pl-3 text-xl font-bold text-slate-800">Business / Operations</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {business.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="border-l-4 border-slate-500 pl-3 text-xl font-bold text-slate-800">Medical / Welfare</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {medical.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 rounded border border-slate-300 bg-[#f5f7fa] p-6 shadow-xs md:p-8">
        <h2 className="text-xl font-bold text-slate-800">Archive Notice</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {archiveProducts.map((product) => product.name).join(" / ")} はサービス終了済みです。
          現行Productsカードには混ぜず、Archiveに分けて掲載しています。
        </p>
        <Link
          href="/archive"
          className="mt-5 inline-flex rounded bg-slate-800 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-700"
        >
          Archiveを見る →
        </Link>
      </section>
    </div>
  );
}
