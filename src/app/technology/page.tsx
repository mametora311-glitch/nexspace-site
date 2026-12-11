import Link from "next/link";
import { technologies } from "@/config/technology";

export default function TechnologyPage() {
  return (
    <div className="w-full py-12 md:py-16">
      <section className="mb-12 border-l-4 border-sky-600 pl-4 md:mb-14 md:pl-6">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">R&amp;D / Core Technology</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-800 md:text-5xl">技術・研究論文</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
          製品そのものではなく、NEXSPACEの技術背景として公開する研究・内部基盤です。
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {technologies
          .slice()
          .sort((a, b) => a.priority - b.priority)
          .map((technology) => (
            <Link
              key={technology.slug}
              href={technology.href}
              className="flex flex-col rounded border border-slate-300 border-t-2 border-t-sky-600 bg-white p-6 shadow-xs transition-colors hover:border-sky-600"
            >
              <div className="border-b border-slate-200 pb-3">
                <span className="inline-flex rounded border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                  {technology.status}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-slate-800">{technology.name}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{technology.subtitle}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{technology.shortDescription}</p>
              {technology.relatedProduct ? (
                <p className="mt-5 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-600">
                  関連製品: {technology.relatedProduct}
                </p>
              ) : null}
            </Link>
          ))}
      </section>
    </div>
  );
}
