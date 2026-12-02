import type { ReactNode } from "react";
import { SITE_URL } from "../lib/site";
import { SOUBA } from "../lib/souba";
import { TYPE_ROWS, TYPE_FETCHED_AT } from "../lib/typeSouba";
import { TYPE_LINKS, GUIDE_LINKS, HUB_LINKS } from "../lib/links";
import Breadcrumbs from "./Breadcrumbs";
import RelatedLinks from "./RelatedLinks";
import { BreadcrumbJsonLd, JsonLd } from "./JsonLd";

export type TypeKey = "driver" | "iron" | "putter";
type Faq = { q: string; a: string };

/** 種類別（ドライバー・アイアン・パター）のメーカー横断相場ページの共通レイアウト。数値は typeSouba.ts と souba.ts だけから出す。 */
export default function TypeSoubaPage({
  type, label, unit, title, lead, reading, dealers, steps, faqs, children,
}: {
  type: TypeKey;
  label: string;
  unit: string;
  title: string;
  lead: string;
  reading: string[];
  dealers: { slug: string; name: string; text: string; at: string }[];
  steps: string[];
  faqs: Faq[];
  children?: ReactNode;
}) {
  const path = `/souba/${type}/`;
  const rows = TYPE_ROWS[type];
  const prev = (slug: string) => SOUBA.find((m) => m.slug === slug)?.rows.find((r) => r.category === label);
  const models = SOUBA.flatMap((m) =>
    (m.models ?? [])
      .filter((x) => (type === "putter" ? /ニューポート/.test(x.category) : x.category.includes(label)))
      .map((x) => ({ ...x, maker: m.name, slug: m.slug, at: m.modelsFetchedAt })),
  ).sort((a, b) => Number(b.avg.replace(/[^\d]/g, "")) - Number(a.avg.replace(/[^\d]/g, "")));

  return (
    <main>
      <BreadcrumbJsonLd items={[{ label: "実売相場データ", href: "/souba/" }, { label }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `${label}のメーカー別落札相場`,
          description: `${label}のオークション落札件数・平均落札価格・単品最高値をメーカー別に集計（${rows.length}ブランド）。`,
          url: `${SITE_URL}${path}`,
          inLanguage: "ja",
          creator: { "@id": `${SITE_URL}/#organization` },
          dateModified: "2026-12-03",
          isBasedOn: "https://aucfan.com/",
          license: `${SITE_URL}/terms/`,
        }}
      />

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:pb-16">
          <Breadcrumbs items={[{ label: "実売相場データ", href: "/souba/" }, { label }]} />
          <p className="eyebrow mt-8 mb-4">MARKET DATA — {type.toUpperCase()}</p>
          <h1 className="serif text-3xl md:text-4xl leading-snug text-ink">{title}</h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">{lead}</p>
          <div className="notice-leather mt-8 max-w-3xl p-6">
            <p className="serif text-base text-ink mb-2">落札価格は買取査定額とは異なります</p>
            <p className="text-sm leading-relaxed text-ink-soft">
              表の金額はオークションで売買が成立した価格です。買取店の査定額は再販売の手数料や在庫リスクが差し引かれるため、落札価格より低くなるのが一般的です。査定額を保証するものではありません。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">メーカー別の落札相場（平均の高い順）</h2>
        <p className="mt-4 mb-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
          件数と平均はオークファン（aucfan.com）の直近30日の集計値、最高値はYahoo!オークションの落札一覧を価格の高い順に確認した「{unit}」の最上位です。フルセット・まとめ売り・ヘッド単体・フリマ出品・高反発加工品は最高値から除いています。最高値は直近30日に限らないため、落札日を各行に記載しています。取得日は{TYPE_FETCHED_AT}です。前回の平均は、メーカー別ページに掲載している2026年9月16日取得の値です。
        </p>
        <div className="overflow-x-auto">
          <table className="table-spec min-w-[820px]">
            <thead>
              <tr>
                <th>メーカー</th>
                <th>落札件数（直近30日）</th>
                <th>平均落札価格</th>
                <th>前回の平均（9月16日取得）</th>
                <th>最高落札価格（単品）</th>
                <th>出典</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const p = r.makerSlug ? prev(r.makerSlug) : undefined;
                return (
                  <tr key={r.maker}>
                    <td className="font-bold text-ink">
                      {r.makerSlug ? <a href={`/souba/${r.makerSlug}/`} className="font-bold text-green underline">{r.maker}</a> : r.maker}
                    </td>
                    <td>{r.count}</td>
                    <td>{r.avg}</td>
                    <td>{p ? p.avg : "—"}</td>
                    <td>
                      {r.max}
                      <span className="block text-xs text-muted mt-1">{r.maxNote}</span>
                    </td>
                    <td className="whitespace-nowrap text-xs">
                      <a href={r.aucfanUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-green underline">aucfan</a>
                      {" / "}
                      <a href={r.yahooUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-green underline">ヤフオク</a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-soft">
          {reading.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>

      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">モデル別の落札相場</h2>
          <p className="mt-4 mb-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
            メーカー別ページで型番ごとに集計しているデータから、{label}だけを平均の高い順に並べました。最高値の内訳は各メーカーのページに掲載しています。
          </p>
          <div className="overflow-x-auto">
            <table className="table-spec min-w-[640px]">
              <thead>
                <tr>
                  <th>モデル</th>
                  <th>メーカー</th>
                  <th>落札件数</th>
                  <th>平均落札価格</th>
                  <th>取得日</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.category}>
                    <td className="font-bold text-ink">{m.category}</td>
                    <td><a href={`/souba/${m.slug}/#models`} className="font-bold text-green underline">{m.maker}</a></td>
                    <td>{m.count}</td>
                    <td>{m.avg}</td>
                    <td className="whitespace-nowrap">{m.at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {children}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">{label}を売る前に確認したい業者の公式条件</h2>
        <p className="mt-4 mb-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
          当サイトの検証レビューで公式サイトの記載を確認した業者のうち、{label}に関わる条件を抜き出しました。
        </p>
        <div className="overflow-x-auto">
          <table className="table-spec min-w-[640px]">
            <thead>
              <tr>
                <th>業者</th>
                <th>公式サイトの記載（要約）</th>
                <th>確認日</th>
              </tr>
            </thead>
            <tbody>
              {dealers.map((x) => (
                <tr key={x.slug}>
                  <td className="whitespace-nowrap align-top"><a href={`/reviews/${x.slug}/`} className="font-bold text-green underline">{x.name}</a></td>
                  <td className="text-[0.86rem] leading-relaxed text-ink-soft">{x.text}</td>
                  <td className="whitespace-nowrap align-top text-xs">{x.at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="serif rule-green mt-12 text-2xl text-ink">査定に出す前の手順</h2>
        <ul className="mt-6 max-w-3xl space-y-3">
          {steps.map((c) => (
            <li key={c} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
              <span className="text-green text-[0.7rem] shrink-0">◆</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">よくある質問</h2>
          <div className="mt-6 max-w-3xl space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card-club p-5">
                <summary className="cursor-pointer font-bold text-ink">{f.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks
        title="あわせて確認したいページ"
        items={[...TYPE_LINKS.filter((l) => l.href !== path), HUB_LINKS.souba, HUB_LINKS.reviews, ...GUIDE_LINKS]}
      />
    </main>
  );
}
