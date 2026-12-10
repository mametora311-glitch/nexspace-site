import type { Metadata } from "next";
import Link from "next/link";
import { lifecycleLabels, products } from "@/config/products";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title:
    "NEXSPACE AIMS — 製品概要・使い方ガイド（重要フォルダ保護・自動復元・SHA-256監査） | NEXSPACE",
  description:
    "外部クラウドやLLMに依存せず完全ローカルで重要フォルダの改ざん自動復元・非言語AI異常監視・SHA-256ハッシュチェーン監査を実行するWindowsアプリ「NEXSPACE AIMS」の公式ガイドです。",
};

const product = products.find((item) => item.slug === "aims");

const MS_STORE_URL = "https://apps.microsoft.com/detail/9MVC14FCRH31?hl=ja-jp&gl=JP";

const safeDefaults = [
  {
    item: "重要フォルダ監視・自動復元（windows-watch）",
    initialState: "有効（ON）",
    detail:
      "登録した保護対象フォルダの変更・削除を FindFirstChangeNotificationW で検知し、メモリ上の ShadowStore から SHA-256 検証付きで元のファイルを自動復元します。",
  },
  {
    item: "異常検知デスクトップ通知",
    initialState: "有効（ON）",
    detail: "異常挙動やフォルダ変更を検知した際にローカルのトースト通知と監査ログへ記録します。",
  },
  {
    item: "自動保護退避（Quarantine）",
    initialState: "無効（OFF：安全既定）",
    detail:
      "誤検知による突然のファイル移動を防ぐため初期値は OFF です。必要に応じて詳細画面から ON へ切り替えできます。",
  },
  {
    item: "危険プロセス自動停止",
    initialState: "無効（OFF：安全既定）",
    detail:
      "誤検知による業務プロセス停止を防ぐため初期値は OFF です。OS 重要領域保護除外付きで任意に有効化できます。",
  },
  {
    item: "Windows ログオン時自動起動（--minimized）",
    initialState: "任意切替（HKCU 登録）",
    detail:
      "ユーザー権限レジストリ（HKCU\\...\\Run）へ登録し、システムトレイ最小化状態で常駐起動できます。",
  },
  {
    item: "開発者向けコード・言語仕様診断タブ",
    initialState: "非表示（OFF：切替可）",
    detail: "一般利用時は画面をすっきり保つため非表示にしており、開発用途時のみ画面から表示できます。",
  },
];

const specs = [
  {
    label: "常駐メモリ目安",
    value: "約 43〜55 MB（軽量バックグラウンド常駐・Windows 実機計測）",
  },
  {
    label: "AI 誤検知抑制（FP 検証）",
    value: "Windows System32 500 件実ファイル計測で Malicious 誤検知 0.20%（1 / 500 件）",
  },
  {
    label: "監査ログ連結ローテーション",
    value: "10 MiB または 20,000 件ごとに過去アーカイブ（最大 12 世代）へ SHA-256 末尾ハッシュを引き継ぎ",
  },
  {
    label: "SHA-256 許可リスト",
    value: "allowlist.json（最大 2,000 件）で承認済みファイルの再退避・再検知を防止",
  },
];

const faqs = [
  {
    q: "Microsoft Defender などのウイルス対策ソフトと併用できますか？",
    a: "はい、併用を前提としています。NEXSPACE AIMS はユーザー空間の Win32 API で動作する「重要フォルダ保護・改ざん自動復元・ローカル異常監視ツール」であり、カーネルドライバ型のウイルス対策ソフトを置き換えるものではありません。Defender 等と併用することで大切な作業フォルダを二重に保護できます。",
  },
  {
    q: "インターネット接続や外部 AI の API キーは必要ですか？",
    a: "不要です。AI 推論（Isolation Forest × Jev 型 MLP）や整合性検証、監査ログ保存はすべて PC 内部の Rust エンジンで完結しており、オフライン環境でも動作します。月額課金や API 従量課金も一切発生しません。",
  },
  {
    q: "誤検知で必要なファイルが消されたりアプリが止まったりしませんか？",
    a: "初期設定（セーフデフォルト）では「自動保護退避」および「危険プロセス自動停止」は無効（OFF）になっており、通知と登録済み保護フォルダの復元のみを行います。もし手動で保護退避したファイルがある場合も、詳細画面の「許可して復元」ボタンを押すだけで SHA-256 許可リスト（allowlist.json）へ登録しつつ元の場所へ戻せます。",
  },
  {
    q: "PC を再起動したあと、自動でトレイ常駐させることはできますか？",
    a: "はい。詳細表示画面にある「Windows ログオン時に最小化起動（--minimized）」トグルを ON にすると、ユーザー権限レジストリ（HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run）へ登録され、次回ログオン時からシステムトレイ最小化状態で自動起動します。",
  },
  {
    q: "アンインストール時に PC 内のデータを完全に削除するにはどうすればよいですか？",
    a: "OS 自動起動を ON にしていた場合はアンインストール前に詳細画面でトグルを OFF にしたうえでアプリをアンインストールし、ローカルデータフォルダ（%LOCALAPPDATA%\\jp.nexspace.aims\\）を削除してください。外部サーバーへデータを送信していないため、これで端末上の全記録が完全に消去されます。",
  },
];

export default function AimsProductPage() {
  if (!product) return null;

  return (
    <div className="w-full py-12 md:py-20">
      {/* ヒーロー */}
      <section className="mb-12 border-l-4 border-emerald-600 pl-4 md:pl-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-bold text-emerald-700">{lifecycleLabels[product.lifecycle]}</p>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            公式完全ガイド
          </span>
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
          {product.name}
        </h1>
        <p className="mt-3 text-lg font-semibold text-slate-600">
          外部クラウドも LLM も使わない。あなたの PC 内だけで重要フォルダを守り抜く。
        </p>
        <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
          {product.subtitle}
        </p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
          {product.description}
        </p>
        <p className="mt-4 text-sm font-bold text-slate-700">
          本体アプリ（Windows 10/11 x64）：買い切り ¥1,000（$6.99） ／ 外部 API・月額課金なし
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={MS_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-emerald-600 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-emerald-700"
          >
            Microsoft Store で入手
          </a>
          <a
            href="#setup"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
          >
            初期セットアップ・使い方を見る
          </a>
          <Link
            href="/legal/privacy/aims"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
          >
            プライバシーポリシー
          </Link>
          <a
            href="https://github.com/NEXSPACE-y/-AI-Public"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
          >
            GitHub リポジトリで技術詳細を見る
          </a>
          <Link
            href="/products"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
          >
            製品一覧へ戻る
          </Link>
        </div>
      </section>

      {/* 目次 */}
      <nav className="mb-12 rounded-xl border border-slate-200 bg-slate-50 p-4 md:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">使い方ガイド目次</p>
        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-emerald-700">
          <a href="#architecture" className="hover:underline">1. 全体構成（3つの防御レイヤー）</a>
          <a href="#setup" className="hover:underline">2. 初期セットアップと基本操作</a>
          <a href="#quickstart" className="hover:underline">3. 30秒 動作確認チュートリアル</a>
          <a href="#safety-and-ops" className="hover:underline">4. セーフデフォルト・許可リスト・OS自動起動</a>
          <a href="#privacy" className="hover:underline">5. プライバシーとデータ管理</a>
          <a href="#faq" className="hover:underline">6. よくある質問</a>
        </div>
      </nav>

      {/* 1. 全体構成 */}
      <section id="architecture" className="mb-14">
        <h2 className="text-2xl font-bold text-slate-950">1. NEXSPACE AIMS の仕組み（3つの防御レイヤー）</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          NEXSPACE AIMS は外部通信を行わず、Windows PC のユーザー空間で完結する 3 つの軽量エンジンが連動して重要フォルダとローカル環境を見守ります。
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-bold text-emerald-700">① 重要フォルダ保護＆即時自動復元（windows-watch）</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Win32 変更通知（<code>FindFirstChangeNotificationW</code>）と識別子検査（<code>GetFileInformationByHandle</code>）で無断改変・削除・フォルダ差し替えを即時検知し、メモリ上 <code>ShadowStore</code>（上限 32 MiB）から SHA-256 検証付きで自動復元します。
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-bold text-emerald-700">② 完全ローカル非言語 AI 2 段監視</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Rust 製 Isolation Forest × Jev 型 MLP と共起指標ルールにより、稼働プロセス・ローカルソケット・ファイル構造の異常スコアを端末内のみで常時評価します。
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-bold text-emerald-700">③ SHA-256 ハッシュチェーン監査ログ</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              1 行ごとに直前レコードのハッシュを連結し、<code>10 MiB</code> または <code>20,000</code> 件ごとに過去アーカイブ（最大 12 世代）へ末尾ハッシュを引き継いで自動ローテーションします。
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          <strong>ご注意：</strong>本アプリはユーザー空間の Win32 API で動作する「重要領域保護・改ざん復元・異常監視ツール」です。カーネルドライバ型のウイルス対策ソフト（Microsoft Defender 等）を置き換えるものではなく、重要データや作業フォルダを守る補完ツールとして併用することを想定しています。
        </div>
      </section>

      {/* 2. 初期セットアップと基本操作 */}
      <section id="setup" className="mb-14 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">2. 初期セットアップと基本操作</h2>

        <h3 className="mt-6 text-lg font-bold text-slate-950">ステップ A：インストールと初回起動</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>Microsoft Store の「NEXSPACE AIMS」ページからアプリをインストールして起動します。</li>
          <li>アカウント登録・API キー入力・インターネット接続は一切不要で、即座に純黒・等幅フォントのターミナル画面が開きます。</li>
          <li>起動と同時にローカルのプロセス・接続観測と初期モデル学習（<code>Isolation Forest × MLP</code>）がバックグラウンドで開始されます。</li>
        </ol>

        <h3 className="mt-6 text-lg font-bold text-slate-950">ステップ B：保護対象フォルダの登録</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>ターミナル画面右上の <strong>「[ MENU ▾ ]」</strong> から <strong>「1. 詳細表示」</strong> を開きます。</li>
          <li>監視したい重要な作業フォルダ（例：<code>C:\Protected\Docs</code>）を保護対象ディレクトリへ登録します。</li>
          <li>登録後、ターミナル上の <code>SHIELD_MODE</code> が <strong><code>windows-watch</code></strong> になり、フォルダ内のファイルが <code>ShadowStore</code> により即時自動復元の対象になります。</li>
        </ol>

        <h3 className="mt-6 text-lg font-bold text-slate-950">ステップ C：普段の使い方と画面構成</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>ターミナル画面（トップ）：</strong>
            <code>STATUS</code>・<code>SHIELD_MODE</code>・<code>AI_ENGINE</code>・<code>AUDIT_LOG</code> および直近の監査イベントを最小限の情報密度で確認できます。
          </li>
          <li>
            <strong>詳細表示の各タブ：</strong>
            「保護サマリー」「プロセス・通信監視」「整合性チェック・構造解析」「自律遮断・保護退避領域」「構成診断・改善提案」「監査ログ履歴」「学習除外設定」を切り替えられます。
          </li>
          <li>
            <strong>トレイ最小化常駐＆説明書：</strong>
            最小化や <code>--minimized</code> 起動時はシステムトレイへ格納され、必要なときだけ再表示できます。また右上メニューの「2. 説明書」からアプリ内蔵マニュアルも参照可能です。
          </li>
        </ul>
      </section>

      {/* 3. 30秒動作確認 */}
      <section id="quickstart" className="mb-14 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">3. 30秒でできる動作確認チュートリアル</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          導入後、重要フォルダの改ざん検知と即時自動復元が動作しているかを確認する安全な最短手順です。
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-800">
          <li>
            <strong>テスト用フォルダを用意して登録する：</strong>
            <br />
            例えば <code>C:\aims-test</code> を作成して中に <code>sample.txt</code>（文字列 <code>ORIGINAL</code>）を置き、詳細画面から <code>C:\aims-test</code> を保護対象ディレクトリへ登録します。
          </li>
          <li>
            <strong>ファイルをわざと書き換えてみる：</strong>
            <br />
            <code>sample.txt</code> をメモ帳等で別内容に上書き保存（または削除）します。直後に <code>windows-watch</code> が変更を検知し、<code>ShadowStore</code> から元の <code>ORIGINAL</code> へ自動復元されます。
          </li>
          <li>
            <strong>監査チェーンで証跡を確認する：</strong>
            <br />
            詳細画面の <strong>「監査ログ履歴」</strong> タブで <strong>「SHA-256 整合性検証」</strong> をクリックし、<code>SHA-256 チェーン正常 (VERIFIED)</code> と <code>realtime-shield</code> 復元記録が残っていれば確認完了です。
          </li>
        </ol>
      </section>

      {/* 4. セーフデフォルト・許可リスト・OS自動起動 */}
      <section id="safety-and-ops" className="mb-14 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">4. セーフデフォルト設計・許可リスト・実測スペック</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          日常作業を妨げない安全既定を重視し、初期状態で強い遮断アクションを無効化したうえで、ユーザー管理による許可リストと自動起動設定を備えています。
        </p>

        <h3 className="mt-6 text-lg font-bold text-slate-950">初期設定一覧（セーフデフォルト）</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-2.5 font-bold text-slate-900">機能項目</th>
                <th className="px-4 py-2.5 font-bold text-slate-900">初期値</th>
                <th className="px-4 py-2.5 font-bold text-slate-900">動作仕様</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {safeDefaults.map((row) => (
                <tr key={row.item}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{row.item}</td>
                  <td className="px-4 py-2.5 font-bold text-emerald-700 whitespace-nowrap">{row.initialState}</td>
                  <td className="px-4 py-2.5 text-slate-700">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-lg font-bold text-slate-950">検証済み実測スペック（Windows 版）</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {specs.map((spec) => (
            <div key={spec.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-bold text-emerald-700">{spec.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. プライバシー */}
      <section id="privacy" className="mb-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">5. プライバシーとデータ管理の仕組み</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>開発者サーバー・外部 AI への送信ゼロ：</strong>
            ファイル監視、ローカル AI 評価、保護退避、SHA-256 監査記録はすべて PC 内だけで処理され、NEXSPACE や第三者のサーバーへ一切送信されません。外部解析 SDK・広告 SDK も含まれません。
          </li>
          <li>
            <strong>端末内専用ストレージとプライバシー除外：</strong>
            設定・学習状態・許可リスト・監査ログは <code>%LOCALAPPDATA%\jp.nexspace.aims\</code> のみに保存されます。また、ユーザーホーム配下や秘密鍵・パスワード関連経路を AI 学習から除外する「学習除外設定」を標準搭載しています。
          </li>
        </ul>
        <div className="mt-5">
          <Link
            href="/legal/privacy/aims"
            className="text-sm font-bold text-emerald-700 underline underline-offset-4"
          >
            NEXSPACE AIMS プライバシーポリシー全文を読む
          </Link>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="mb-14">
        <h2 className="text-2xl font-bold text-slate-950">6. よくある質問（FAQ）</h2>
        <div className="mt-5 space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-bold text-slate-950">Q. {item.q}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">A. {item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* サポート */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">サポート・お問い合わせ</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          導入方法のご相談や不具合のご報告は、以下のお問い合わせ窓口までご連絡ください。
        </p>
        <dl className="mt-5 space-y-2.5 text-sm text-slate-700">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 font-bold text-slate-950">フォーム</dt>
            <dd>
              <Link href="/contact" className="text-emerald-700 underline underline-offset-4">
                お問い合わせフォーム
              </Link>
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 font-bold text-slate-950">メール</dt>
            <dd>{siteConfig.email}</dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 font-bold text-slate-950">提供者</dt>
            <dd>{siteConfig.legalName}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
