import type { Metadata } from "next";
import { SITE_URL } from "../lib/site";
import { SOUBA } from "../lib/souba";
import { TYPE_LINKS } from "../lib/links";
import Breadcrumbs from "../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "実売相場データ — 計測方法と公開ポリシー",
  description:
    "ゴルフクラブの相場を「参考買取価格」ではなく実際に売買が成立した価格で公開するための計測方法を解説。収集・クリーニング・レンジ公開の3ステップと、第1弾6メーカー（テーラーメイド・キャロウェイ・タイトリスト・ピン・ブリヂストン・ゼクシオ）の実売データを出典・取得日を併記して公開しています。",
  alternates: { canonical: `${SITE_URL}/souba/` },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "実売相場データ", item: `${SITE_URL}/souba/` },
  ],
};

const steps = [
  {
    step: "01",
    title: "収集 — 出典と日付を必ず残す",
    body: "実際に売買が成立した価格のみを収集対象とします。1件ごとに「どこで成立した取引か（出典）」「いつからいつまでの期間の取引か」「いつ取得したデータか（取得日）」を記録し、出典をたどれない価格は収集の段階で除外します。",
  },
  {
    step: "02",
    title: "クリーニング — 表記ゆれと異常値を除く",
    body: "同じモデルでも表記のゆれ（型番の略記・年式の書き方の違いなど）があるため、メーカー×モデル×年式の単位に正規化します。そのうえで、明らかな異常値（別モデルの混入・部品のみの取引など）を除外し、比較できる状態に整えます。",
  },
  {
    step: "03",
    title: "レンジ公開 — 件数つきで幅を示す",
    body: "1点の価格を「相場」と言い切ることはせず、集計に使った件数・平均・最高値をセットにしたレンジ（幅）で公開します。件数が少なくレンジとして信頼できない場合は、公開そのものを見送ります。",
  },
];

export default function SoubaPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* Hero */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:pb-16">
          <Breadcrumbs items={[{ label: "実売相場データ" }]} />
          <p className="eyebrow mt-8 mb-4">MARKET DATA</p>
          <h1 className="serif text-3xl md:text-4xl leading-snug text-ink">
            実売相場データ — 成立した価格だけを数える
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            買取業者の広告に載る「参考買取価格」は、条件のそろった上限例であることが多く、手元のクラブがその金額で売れるとは限りません。
            当サイトは、参考価格ではなく<span className="font-bold text-ink">オークションで売買が成立した落札価格だけ</span>を、出典・取得日付きで公開する方針です。
            このページでは、その計測方法と現在の整備状況を説明します。
          </p>
        </div>
      </section>

      {/* 計測方法3ステップ */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-16">
        <h2 className="serif rule-green text-2xl text-ink">計測方法 — 3つのステップ</h2>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft">
          「実売価格」と名乗るだけでは意味がありません。どう集め、どう整え、どう公開するかを先に決めて、その手順から外れた数値は掲載しない。これが当サイトの計測ルールです。
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="card-club p-6">
              <div className="flex items-baseline gap-4">
                <span className="serif text-2xl text-green leading-none">{s.step}</span>
                <h3 className="serif text-lg text-ink">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 第1弾5メーカー */}
      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-16">
          <h2 className="serif rule-green text-2xl text-ink">第1弾 — 6メーカーの実売相場データ（2026年9月16日取得）</h2>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft">
            流通量が多く型番×年式でモデルを特定しやすい6メーカーについて、ドライバー・アイアン・パター・フェアウェイウッド等のカテゴリ別に、落札件数・平均落札価格・単品最高値を公開しています。
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOUBA.map((m) => (
              <a key={m.slug} href={`/souba/${m.slug}/`} className="card-club p-6 block">
                <p className="eyebrow mb-2">{m.en}</p>
                <h3 className="serif text-lg text-ink">{m.name}の実売相場データ</h3>
                <p className="mt-2 text-xs text-ink-soft">{m.rows.map((r) => r.category).join("・")}</p>
              </a>
            ))}
          </div>
          <div className="notice-green mt-8 max-w-3xl p-6">
            <p className="serif text-base text-ink">掲載ルール</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              件数・平均はオークファンの集計値、最高値はYahoo!オークション落札一覧を落札価格順に確認した「クラブ1本（アイアンは1セット）」の最上位です。まとめ売り・フルセット・ヘッド単体・カバー単体・フリマ出品・高反発加工品は除外し、ツアー支給品など一般流通と価格帯が異なるものは注記しています。裏付けのない金額は掲載しません。公開の考え方の詳細は
              <a href="/verification-policy/" className="font-bold text-green underline">情報の調査・検証ポリシー</a>
              をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* 種類別 */}
      <section className="mx-auto max-w-6xl px-5 pt-14 md:pt-16">
        <h2 className="serif rule-green text-2xl text-ink">種類別の買取相場（2026年12月3日取得）</h2>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft">
          ドライバー・アイアン・パターについて、メーカーを横断して落札価格を比べられる一覧です。
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {TYPE_LINKS.map((t) => (
            <a key={t.href} href={t.href} className="card-club p-6 block">
              <h3 className="serif text-lg text-ink">{t.label}</h3>
              <p className="mt-2 text-xs text-ink-soft">{t.note}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 実売≠査定額の注記 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-16">
        <h2 className="serif rule-green text-2xl text-ink">実売価格と買取査定額は同じではありません</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-soft">
          <p>
            実売価格は「そのクラブが市場でいくらで取引されたか」を示すもので、買取店があなたに提示する査定額そのものではありません。
            買取店は再販売までの手数料・在庫リスク・整備の手間を差し引いて買い取るため、
            <span className="font-bold text-ink">査定額は実売価格より低くなるのが一般的</span>です。
          </p>
          <p>
            それでも実売データに意味があるのは、「提示された査定額が実売に対して妥当な水準か」を判断する物差しになるからです。
            物差しを持ったうえで複数社の査定を比べる流れは、
            <a href="/hikaku/" className="font-bold text-green underline">買取業者の選び方</a>
            で解説しています。
          </p>
        </div>
        <div className="notice-leather mt-8 max-w-3xl p-6">
          <p className="text-sm leading-relaxed text-ink-soft">
            <span className="font-bold text-ink">ご注意: </span>
            公開している実売レンジは、取得日時点の過去の取引実績であり、将来の買取額や売却額を保証するものではありません。クラブの状態・付属品・時期によって実際の金額は変わります。
          </p>
        </div>
      </section>

      {/* 関連ページ */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="card-club p-6 md:p-8">
          <h2 className="serif text-xl text-ink">売る前に読んでおくページ</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            相場データとあわせて、査定で見られるポイントや売り先の選び方を知っておくことで、査定額の妥当性を判断しやすくなります。
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/club-guide/" className="btn-green text-sm">ゴルフクラブの売り方ガイド</a>
            <a href="/hikaku/" className="btn-outline text-sm">買取業者の選び方</a>
            <a href="/guide/" className="btn-outline text-sm">はじめての買取ガイド</a>
          </div>
        </div>
      </section>
    </main>
  );
}
