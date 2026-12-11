import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ChatWidget } from "@/components/ChatWidget";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { footerSections, headerLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | ${siteConfig.tagline}`,
  description: siteConfig.mission,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-white text-slate-800">
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-40 border-b border-slate-300 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
              <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="NEXSPACE トップ">
                {/*
                  箱の縦横比はロゴの 7.6:1 に合わせる。以前は正方形の画像を
                  横長の箱へ object-contain で入れていたため、高さに合わせて
                  縮んだ小さな四角になり、幅はほぼ余白だった。
                */}
                <div className="relative h-8 w-[244px] md:h-9 md:w-[274px]">
                  <Image src="/img/nexspace-logo-dark.png" alt={siteConfig.brandName} fill className="object-contain" priority />
                </div>
              </Link>
              <div className="flex items-center gap-4">
                <nav className="hidden items-center gap-5 text-xs font-bold text-slate-700 lg:flex">
                  {headerLinks.map((item) => (
                    <Link key={item.href} href={item.href} className="whitespace-nowrap py-1 transition-colors hover:text-sky-700">
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="hidden md:block">
                  <LanguageSwitcher />
                </div>
                <Link
                  href="/contact"
                  className="hidden whitespace-nowrap rounded bg-sky-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-800 sm:inline-flex"
                >
                  導入相談・お問い合わせ
                </Link>
              </div>
            </div>
            <div className="border-t border-slate-200 px-4 pb-3 pt-2 lg:hidden">
              <nav className="flex gap-2 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {headerLinks.map((item) => (
                  <Link
                    key={`mobile-${item.href}`}
                    href={item.href}
                    className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="rounded border border-sky-700 bg-sky-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-sky-800"
                >
                  お問い合わせ
                </Link>
              </nav>
            </div>
          </header>

          <main className="site-main flex w-full flex-1 flex-col pb-24 md:pb-12">
            {children}
          </main>

          <footer className="border-t border-slate-800 bg-slate-900 py-12 text-sm text-slate-300">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="space-y-3 sm:col-span-2 lg:col-span-1">
                <div className="font-bold tracking-wider text-white">{siteConfig.brandName}</div>
                <p className="text-xs leading-relaxed text-slate-400">{siteConfig.tagline}</p>
                <p className="text-xs text-slate-400">© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
              </div>
              {footerSections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-white">{section.title}</h2>
                  <ul className="mt-3 space-y-2">
                    {section.links.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="text-xs text-slate-300 transition-colors hover:text-sky-300">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </footer>
          <ChatWidget />
          <SpeedInsights />
        </div>
      </body>
    </html>
  );
}
