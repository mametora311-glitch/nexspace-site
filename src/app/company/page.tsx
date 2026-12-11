import Link from "next/link";
import { companyHistory, siteConfig } from "@/config/site";

export default function CompanyPage() {
  const companyInfo = [
    { label: "屋号", value: siteConfig.legalName },
    { label: "代表者", value: siteConfig.representative },
    { label: "所在地", value: siteConfig.address },
    { label: "設立", value: siteConfig.established },
    { label: "事業内容", value: "AIシステム開発・運用 / ローカルAI・業務運用支援プロダクト開発" },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl py-12 md:py-16">
      <section className="mb-10 border-l-4 border-sky-600 pl-4 md:pl-6">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Corporate Profile</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-800 md:text-5xl">会社概要</h1>
      </section>

      <section className="overflow-hidden rounded border border-slate-300 bg-white shadow-xs">
        <dl className="divide-y divide-slate-200 text-sm">
          {companyInfo.map((item) => (
            <div key={item.label} className="grid grid-cols-1 sm:grid-cols-3">
              <dt className="bg-slate-50 px-5 py-4 font-bold text-slate-700 sm:border-r sm:border-slate-200">
                {item.label}
              </dt>
              <dd className="px-5 py-4 font-medium leading-relaxed text-slate-800 sm:col-span-2">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12" aria-labelledby="company-history-heading">
        <div className="mb-6 border-l-4 border-sky-600 pl-4">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">History</p>
          <h2 id="company-history-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800">
            沿革・開発略歴
          </h2>
        </div>

        <div className="rounded border border-slate-300 bg-white p-6 shadow-xs md:p-8">
          <ol className="relative space-y-8 border-l border-slate-300 pl-6 md:space-y-0 md:border-l-0 md:pl-0">
            {companyHistory.map((item, index) => (
              <li
                key={`${item.period}-${item.title}`}
                className="relative md:grid md:grid-cols-[11rem_1fr] md:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-600 ring-4 ring-white md:hidden"
                />

                <div className="md:py-4 md:text-right">
                  <span className="inline-block rounded border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-800 md:border-0 md:bg-transparent md:px-0 md:py-0 md:text-sm md:font-semibold md:text-slate-600">
                    {item.period}
                  </span>
                </div>

                <div
                  className={`mt-2 md:relative md:mt-0 md:border-l md:border-slate-300 md:pb-8 md:pl-8 md:pt-4 ${
                    index === companyHistory.length - 1 ? "md:pb-4" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:-left-[5px] md:top-[22px] md:block md:h-2.5 md:w-2.5 md:rounded-full md:bg-sky-600 md:ring-4 md:ring-white"
                  />
                  <h3 className="text-base font-bold leading-snug text-slate-800">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-12 rounded border border-slate-700 bg-slate-800 p-6 text-white shadow-xs md:p-8">
        <h2 className="text-xl font-bold">Our Vision</h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-200 md:text-base">
          {siteConfig.mission}
        </p>
      </section>

      <div className="mt-8">
        <Link href="/contact" className="inline-flex rounded bg-sky-700 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-sky-800">
          お問い合わせはこちらから
        </Link>
      </div>
    </div>
  );
}
