import type { Metadata } from "next";
import Link from "next/link";
import { lifecycleLabels, products } from "@/config/products";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "AI Bridge — 製品概要・使い方ガイド（Chrome拡張・Edgeアドオン・MCP） | NEXSPACE",
  description:
    "ChatGPT・Claude・Gemini（Web版）およびAntigravity・Codex・Claude Code・Cursor等のMCP連携で会話履歴をローカルDB管理し、関連記憶を自動引き継ぎする「AI Bridge」の完全ガイドです。",
};

const product = products.find((item) => item.slug === "aibridge");

const MS_STORE_URL = "https://apps.microsoft.com/detail/9PKZWH31VPFJ?hl=ja-jp&gl=JP";
const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/lmeimkkckipddnopfphemgjdoakkjdoe";
// Microsoft Edge アドオン公開後に URL とフラグを更新すると直接リンクボタンに切り替わります。
const EDGE_STORE_URL = "https://microsoftedge.microsoft.com/addons/";
const IS_EDGE_LIVE = false;
const IS_CHROME_LIVE = false;

const mcpApps = [
  {
    name: "Antigravity",
    detail: "MCP サーバー登録 ＋ 自動フック（PreInvocation / Stop）＋ 自動参照ルール",
  },
  {
    name: "Codex（Desktop / CLI）",
    detail: "MCP サーバー登録 ＋ 自動参照ルール（AGENTS.md）",
  },
  {
    name: "Claude Code",
    detail: "MCP サーバー登録 ＋ 自動参照ルール（CLAUDE.md）",
  },
  {
    name: "Claude Desktop",
    detail: "MCP サーバー登録",
  },
  {
    name: "Cursor",
    detail: "MCP サーバー登録",
  },
];

const mcpTools = [
  {
    name: "search_memory",
    role: "ChatGPT・Claude・Gemini 等から保存された過去の会話記憶を日本語対応 FTS5 で全文検索します。",
    promptExample: "「さっきブラウザの ChatGPT で相談した認証設計の内容を AI Bridge で検索して」",
  },
  {
    name: "get_recent_context",
    role: "別の AI で直前にやり取りした会話履歴を時系列（新しい順）で取得します。",
    promptExample: "「直前に別の AI で進めていた作業の続きを AI Bridge から確認して」",
  },
  {
    name: "save_memory",
    role: "いま決定した方針や仕様メモをローカル DB へ保存し、他 AI 向け検索インデックスへ即時反映します。",
    promptExample: "「いま決めた DB テーブル方針と注意点を AI Bridge に保存して」",
  },
  {
    name: "get_bridge_status",
    role: "7つの SQLite DB の保存件数・一時停止状態・データ保存先フォルダを確認します。",
    promptExample: "「AI Bridge の保存件数と稼働状況を確認して」",
  },
];

const faqs = [
  {
    q: "Microsoft Store で本体だけ購入しました。これだけでブラウザ上の ChatGPT や Claude と繋がりますか？",
    a: "本体アプリだけではブラウザの画面内容を取得・補完できません。Web版 AI で利用するには、必ず無料のブラウザ拡張機能（Chrome 拡張または Edge アドオン）を追加し、本体アプリの「認証トークン」をコピーして拡張機能へ設定してください。",
  },
  {
    q: "拡張機能が「未接続」のままになります。",
    a: "① Windows 上で AI Bridge 本体が起動しているか（タスクトレイにアイコンがあるか）、② 本体の「認証トークンをコピー」した値が拡張機能の入力欄と一致しているか、③ 接続ポート（既定 47821）が変更されていないかをご確認ください。",
  },
  {
    q: "別の AI で質問しても過去の記憶が画面に貼り付けられているように見えません。",
    a: "チャット画面上の自分の吹き出しでは、見やすさを保つため自動付与された記憶コンテキストを隠す（自動マスク）設計になっています。AI の返答内容や、本体アプリの「記憶の検索・削除・詳細設定を開く」（/ui）に履歴が入っていれば正常に動作しています。",
  },
  {
    q: "「AI アプリへ一括設定」を押したのに MCP が反応しません。",
    a: "設定を反映するには、対象の AI アプリ（Antigravity・Codex・Claude Desktop・Cursor 等）を完全に終了して再起動する必要があります。Microsoft Store 版をお使いの場合は、Windows の「設定 ＞ アプリ ＞ アプリの詳細設定 ＞ アプリ実行エイリアス」で aibridge.exe がオンになっていることもあわせてご確認ください。",
  },
  {
    q: "7日間の無料試用が終わるとどうなりますか？",
    a: "Microsoft Store の標準試用機能により、7日経過後は購入案内が表示されます。保存済みのローカル DB データは PC 内にそのまま残るため、買い切り版（¥3,980）をご購入いただければ続きからそのままご利用いただけます。",
  },
];

export default function AiBridgeProductPage() {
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
          別の AI に切り替えても、話の続きからそのまま始められる。
        </p>
        <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
          {product.subtitle}
        </p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
          {product.description}
        </p>
        <p className="mt-4 text-sm font-bold text-slate-700">
          本体アプリ（Windows）：7日間無料試用 ／ 買い切り ¥3,980　・　ブラウザ拡張機能（Chrome / Edge）：無料
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={MS_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-emerald-600 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-emerald-700"
          >
            Microsoft Store で入手（本体アプリ）
          </a>
          {IS_CHROME_LIVE ? (
            <a
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
            >
              Chrome ウェブストア（無料拡張）
            </a>
          ) : (
            <a
              href="#browser-extension"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
            >
              Chrome / Edge 拡張の導入手順を見る
            </a>
          )}
          <Link
            href="/legal/privacy/aibridge"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-emerald-600 hover:text-emerald-700"
          >
            プライバシーポリシー
          </Link>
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
          <a href="#architecture" className="hover:underline">1. 全体構成</a>
          <a href="#browser-extension" className="hover:underline">2. Chrome 拡張・Edge アドオンの使い方</a>
          <a href="#quickstart" className="hover:underline">3. 30秒 動作確認</a>
          <a href="#mcp-guide" className="hover:underline">4. デスクトップ AI（MCP / Hook）の使い方</a>
          <a href="#privacy" className="hover:underline">5. プライバシー設計</a>
          <a href="#faq" className="hover:underline">6. よくある質問</a>
        </div>
      </nav>

      {/* 1. 全体構成 */}
      <section id="architecture" className="mb-14">
        <h2 className="text-2xl font-bold text-slate-950">1. AI Bridge の仕組み（3つの連携要素）</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          AI Bridge は Windows 本体アプリを中心に、用途に応じてブラウザ拡張機能やデスクトップ AI 開発ツールを組み合わせて使います。
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-bold text-emerald-700">① Windows 本体（有料・7日間無料試用）</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              PC 内に 7 つの物理分離 SQLite DB と高速全文検索エンジン（<code>127.0.0.1</code>）を起動し、記憶の管理・検索・設定画面を提供します。
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-bold text-emerald-700">② ブラウザ拡張機能（無料）</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Google Chrome / Microsoft Edge 上で ChatGPT・Claude・Gemini（Web版）の会話を収集し、別 AI への送信時に関連記憶を自動付与します。
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-bold text-emerald-700">③ MCP / Hook 連携（標準同梱）</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Antigravity・Codex・Claude Desktop・Claude Code・Cursor などの開発ツールから、同じローカル記憶を直接呼び出せます。
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          <strong>ご注意：</strong> Microsoft Store で本体アプリを入手しただけでは Web ブラウザの画面と自動連携しません。Web版 AI で利用する場合は、下記の無料ブラウザ拡張機能を追加し、認証トークンを接続してください。
        </div>
      </section>

      {/* 2. ブラウザ拡張 */}
      <section id="browser-extension" className="mb-14 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">2. Chrome 拡張・Edge アドオンの導入と使い方</h2>

        <h3 className="mt-6 text-lg font-bold text-slate-950">ステップ A：ブラウザへ拡張機能を追加してピン留めする</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-bold text-slate-950">Google Chrome をお使いの場合</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Chrome ウェブストアの「AI Bridge」ページから「Chrome に追加」をクリックします。
            </p>
            <div className="mt-3">
              {IS_CHROME_LIVE ? (
                <a
                  href={CHROME_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Chrome ウェブストアを開く
                </a>
              ) : (
                <div className="space-y-1 text-xs text-slate-600">
                  <p className="font-semibold text-amber-800">現在 Chrome ウェブストア審査中です（公開準備中）</p>
                  <p>
                    公開予定ストア URL：
                    <a href={CHROME_STORE_URL} target="_blank" rel="noreferrer" className="ml-1 text-emerald-700 underline break-all">
                      {CHROME_STORE_URL}
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-bold text-slate-950">Microsoft Edge をお使いの場合</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Microsoft Edge アドオンの「AI Bridge」ページから「取得」をクリックします。
            </p>
            <div className="mt-3">
              {IS_EDGE_LIVE ? (
                <a
                  href={EDGE_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Edge アドオンストアを開く
                </a>
              ) : (
                <p className="text-xs font-semibold text-amber-800">
                  現在 Microsoft Edge アドオン審査中です。審査通過次第、この欄に直通インストールリンクを掲載します。
                </p>
              )}
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          追加後、ブラウザ右上のパズルアイコン（拡張機能）から <strong>「AI Bridge」をピン留め</strong> しておくと、接続状態の確認やワンクリック一時停止がすぐに行えます。
        </p>

        <h3 className="mt-6 text-lg font-bold text-slate-950">ステップ B：初回接続（認証トークンのコピー＆保存）</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>Windows で「AI Bridge」本体を起動し、管理画面の <strong>「認証トークンをコピー」</strong> を押します。</li>
          <li>ブラウザ右上の AI Bridge アイコンをクリックしてポップアップを開きます。</li>
          <li>「認証トークン」入力欄にコピーした文字列を貼り付け、<strong>「保存・接続」</strong> をクリックします（ポート番号は初期値 <code>47821</code> のまま）。</li>
          <li>左上のステータスが緑色の <strong>「接続済み」</strong> に変わったら準備完了です。</li>
        </ol>

        <h3 className="mt-6 text-lg font-bold text-slate-950">ステップ C：普段の使い方と画面表示の仕組み</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li><strong>普段の会話：</strong>ChatGPT・Claude・Gemini（Web版）で通常どおり質問・会話するだけで、返答の完了後に PC 内データベースへ自動保存されます。</li>
          <li><strong>別 AI への自動引き継ぎ：</strong>別の AI 画面へ切り替えて質問を送信すると、その質問に関連する他 AI での過去記憶だけを検索し、プロンプトの先頭へ自動で添えて送信します。</li>
          <li><strong>画面上の自動マスク：</strong>送信後、自分のチャット吹き出しからは自動付与された記憶テキストを自動で隠して表示するため、会話ログが長文で埋まることはありません。</li>
          <li><strong>一時停止＆履歴管理：</strong>拡張ポップアップまたは Windows 本体の「一時停止」で収集と付与をいつでも止められます。また「記憶の検索・削除・詳細設定を開く」から保存済み記憶の検索・個別削除・全消去が可能です。</li>
        </ul>
      </section>

      {/* 3. 30秒動作確認 */}
      <section id="quickstart" className="mb-14 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">3. 30秒でできる動作確認チュートリアル</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          導入後、正しく記憶が橋渡しされているかを確認する最短手順です。
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-800">
          <li>
            <strong>ChatGPT（Web版）を開く：</strong><br />
            例えば <code>「テスト企画のコードネームは『サンライズ』、担当者は田中さんです。覚えておいて。」</code> と送信し、AI の返信が終わるまで待ちます。
          </li>
          <li>
            <strong>保存を確認する：</strong><br />
            Windows の AI Bridge 管理画面で <strong>「記憶の検索・削除・詳細設定を開く」</strong> を押し、ブラウザで開いたローカル管理画面（<code>/ui</code>）にいまの会話が表示されていることを確認します。
          </li>
          <li>
            <strong>Claude または Gemini（Web版）に切り替える：</strong><br />
            <code>「サンライズ企画の担当者は誰だっけ？」</code> と送信します。吹き出しには質問だけが表示されますが、裏側で自動引き継ぎされた記憶をもとに「田中さん」と返答されれば動作確認完了です。
          </li>
        </ol>
      </section>

      {/* 4. MCP / Hook ガイド */}
      <section id="mcp-guide" className="mb-14 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">4. デスクトップ AI ツール（MCP / Hook）の設定と使い方</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          ローカルで動く AI 開発アプリやデスクトップ版 AI からも、同じローカルデータベースへアクセスできます。
        </p>

        <h3 className="mt-6 text-lg font-bold text-slate-950">対応アプリ一覧</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-2.5 font-bold text-slate-900">対象アプリ</th>
                <th className="px-4 py-2.5 font-bold text-slate-900">一括設定ボタンで構成される内容</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mcpApps.map((app) => (
                <tr key={app.name}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{app.name}</td>
                  <td className="px-4 py-2.5 text-slate-700">{app.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-lg font-bold text-slate-950">セットアップ手順（必ず最後に再起動してください）</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>AI Bridge 管理ウィンドウの <strong>「AI アプリへ一括設定」</strong> をクリックします（元の設定ファイルは <code>.aibridge.bak</code> に自動バックアップされます）。</li>
          <li><strong>対象の AI アプリ（Antigravity・Codex・Claude Desktop・Cursor 等）を一度完全に終了して再起動</strong> します。再起動することで MCP ツールが有効化されます。</li>
          <li>設定を取り消したい場合は、同じ画面の <strong>「連携設定を解除」</strong> を押してアプリを再起動してください。</li>
        </ol>

        <h3 className="mt-6 text-lg font-bold text-slate-950">MCP で使える 4 つの機能と話しかけ例</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {mcpTools.map((tool) => (
            <div key={tool.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-mono text-sm font-bold text-emerald-700">{tool.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{tool.role}</p>
              <p className="mt-2 rounded bg-white px-3 py-2 text-xs font-medium text-slate-800 border border-slate-200">
                話しかけ例：{tool.promptExample}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-lg font-bold text-slate-950">手動設定の例（Microsoft Store 版固定エイリアス）</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          手動で設定ファイルへ追記する場合、Store 版では固定のアプリ実行エイリアス <code>aibridge.exe</code> に引数 <code>--mcp</code> を指定します。
        </p>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-1.5 text-xs font-bold text-slate-600">JSON 形式（Claude Desktop / Code / Cursor / Antigravity）</p>
            <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
              <code>{`{
  "mcpServers": {
    "aibridge": {
      "command": "C:\\\\Users\\\\<ユーザー名>\\\\AppData\\\\Local\\\\Microsoft\\\\WindowsApps\\\\aibridge.exe",
      "args": ["--mcp"]
    }
  }
}`}</code>
            </pre>
          </div>
          <div>
            <p className="mb-1.5 text-xs font-bold text-slate-600">TOML 形式（Codex：~/.codex/config.toml）</p>
            <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
              <code>{`[mcp_servers.aibridge]
command = 'C:\\Users\\<ユーザー名>\\AppData\\Local\\Microsoft\\WindowsApps\\aibridge.exe'
args = ['--mcp']`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 5. プライバシー */}
      <section id="privacy" className="mb-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">5. プライバシーとデータ管理の仕組み</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>開発者サーバー・第三者解析への送信なし：</strong>
            会話履歴の保存・インデックス作成・全文検索はすべてお使いの PC 内（ローカル SQLite DB および <code>http://127.0.0.1</code>）で完結します。NEXSPACE や外部解析サーバーへの送信・収集は一切行いません。
          </li>
          <li>
            <strong>送信先 AI サービスへの文脈送信について：</strong>
            記憶連携が有効な状態でプロンプトを送信した場合、PC 内のローカル DB から抽出された他 AI 由来の関連抜粋が、現在操作中の送信先 AI サービス（OpenAI・Anthropic・Google 等）のサーバーへプロンプトの一部として送信されます。共有したくない機密作業時はワンクリックで一時停止できるほか、ローカル管理画面（<code>/ui</code>）から除外ワークスペース登録や記憶の個別削除・全消去が可能です。
          </li>
        </ul>
        <div className="mt-5">
          <Link
            href="/legal/privacy/aibridge"
            className="text-sm font-bold text-emerald-700 underline underline-offset-4"
          >
            AI Bridge プライバシーポリシー全文を読む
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
