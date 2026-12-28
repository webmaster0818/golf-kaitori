import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "../../lib/site";
import { REVIEWS, SILO_LABELS, type SiloKey } from "../../lib/reviews";
import { HIKAKAKU, HIKAKAKU_NONE, HIKAKAKU_BASIS, HIKAKAKU_CHECKED_AT } from "../../lib/hikakaku";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedLinks from "../../components/RelatedLinks";
import { GUIDE_LINKS, REVIEW_LINKS, HUB_LINKS } from "../../lib/links";

export function generateStaticParams() {
  return REVIEWS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = REVIEWS.find((x) => x.slug === slug);
  if (!r) return {};
  const ym = r.confirmedAt.replace(/(\d+年\d+月).*/, "$1");
  return {
    title: r.seoTitle ? `${r.seoTitle}【${ym}確認】` : `${r.name}のゴルフクラブ買取を公式情報で検証｜評判の前に確認したい買取方法・費用・取扱【${ym}確認】`,
    description: r.seoDesc ?? `${r.name}（${r.company}）がゴルフクラブ・セット・ウェアや小物を買取対象としているか、買取方法・費用・古物商許可を公式サイトで一次確認して整理。確認できなかった項目はその旨を記載します。架空の口コミは掲載しません。`,
    alternates: { canonical: `${SITE_URL}/reviews/${r.slug}/` },
  };
}

const METHOD_LABELS = ["店頭", "宅配", "出張"] as const;
const SILO_KEYS: SiloKey[] = ["clubs", "sets", "wear"];

export default async function ReviewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = REVIEWS.find((x) => x.slug === slug);
  if (!r) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "買取業者の検証レビュー", item: `${SITE_URL}/reviews/` },
      { "@type": "ListItem", position: 3, name: r.name, item: `${SITE_URL}/reviews/${r.slug}/` },
    ],
  };

  // FAQ は公式確認済みの項目（policy / methods / fees / checkBefore）だけから組み立てる
  const end = (t: string) => (/。$/.test(t) ? t : `${t}。`);
  const faqs = [
    {
      q: `${r.name}で買取不可・減額になるのはどんな場合ですか？`,
      a: r.policy
        ? end(r.policy)
        : "古いモデル・シャフト折れ・ヘッド単体・レフティ・レディースなどに関する条件は、公式サイト上で明確な記載を確認できませんでした。該当する品物を持ち込む場合は事前に店舗へ確認してください。",
    },
    {
      q: `${r.name}の買取方法は何がありますか？`,
      a: `公式サイトに明記があった買取方法は${r.methods.join("・")}です。${r.silos.clubs ? `クラブの買取について、公式サイトでは次のように案内されています。${end(r.silos.clubs)}` : ""}${(() => { const u = r.unconfirmed.filter((x) => /宅配|出張|ONLINE/.test(x)); return u.length ? `なお、次の点は公式サイトで確認できませんでした：${u.join("／")}。` : ""; })()}`,
    },
    {
      q: `${r.name}の査定料・送料などの費用はかかりますか？`,
      a: r.fees ? end(r.fees) : "査定料・送料などの条件は、公式サイト上で明確な記載を確認できませんでした。申込み前に公式サイトで確認してください。",
    },
    {
      q: `${r.name}の評判を調べる前に確認しておきたいことは？`,
      a: `${end(r.checkBefore)}（当サイトの公式サイト確認日: ${r.confirmedAt}）`,
    },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:pb-16">
          <Breadcrumbs items={[{ label: "買取業者の検証レビュー", href: "/reviews/" }, { label: r.name }]} />
          <p className="eyebrow mt-8 mb-4">REVIEW — VERIFIED FACTS</p>
          <h1 className="serif text-3xl md:text-4xl leading-snug text-ink">
            {r.name}のゴルフクラブ買取を公式情報で検証
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            このページの情報は、{r.name}の公式サイトを当サイトが直接確認して整理したものです（確認日: {r.confirmedAt}）。伝聞や口コミサイトからの引用はしていません。評判・口コミそのものは掲載せず、公式サイトで確認できる条件だけを載せています。「買取対象と公式に明記されているか」をジャンル別に切り分け、確認できなかった項目はその旨を記載します。
          </p>
          {r.quickAnswer && (
            <div className="mt-8 max-w-3xl card-club p-6">
              <h2 className="serif text-xl text-ink">{r.name}のゴルフクラブ買取の要点</h2>
              <ul className="mt-4 space-y-2">
                {r.quickAnswer.map((q) => (
                  <li key={q} className="text-[0.92rem] leading-relaxed text-ink-soft">・{q}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-soft">公式サイトで確認（{r.confirmedAt}）。各項目の出典は下の表と「公式サイトで確認できた特徴」に記載しています。</p>
            </div>
          )}
        </div>
      </section>

      {/* ジャンル別の取扱 */}
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">ジャンル別 — 公式サイトでの買取対象の明記</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {SILO_KEYS.map((k) => {
            const v = r.silos[k];
            return (
              <div key={k} className={v ? "card-club p-6" : "card-club p-6 opacity-80"}>
                <span className={v ? "club-tag mb-4" : "club-tag club-tag--muted mb-4"}>
                  {v ? "公式に明記あり" : "明記を確認できず"}
                </span>
                <h3 className="serif text-lg text-ink">{SILO_LABELS[k]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {v ?? "確認日時点で、公式サイト上にこのジャンルを買取対象とする記載を見つけられませんでした。持ち込み前に店舗へ直接確認してください。"}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-[0.8rem] text-muted">
          「明記を確認できず」は「買取不可」の意味ではありません。店舗ごとに取扱いが異なることが公式に案内されている場合があります。
        </p>
      </section>

      {r.notAccepted && (
        <section id="not-accepted" className="mx-auto max-w-6xl px-5 pb-12 md:pb-14">
          <h2 className="serif rule-green text-2xl text-ink">{r.name}で買取できない・受け付けられないケース</h2>
          <p className="mt-5 max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft">
            公式の案内に書かれている内容だけをまとめました。オンラインで受け付けられない場合でも、店舗では査定できることがあります。
          </p>
          <ul className="mt-5 max-w-3xl space-y-3">
            {r.notAccepted.map((x) => (
              <li key={x} className="text-[0.92rem] leading-relaxed text-ink-soft">・{x}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">出典: {r.name}公式サイト（当サイト確認日 {r.confirmedAt}）</p>
        </section>
      )}

      {r.storeCompare && (
        <section id="store-compare" className="mx-auto max-w-6xl px-5 pb-12 md:pb-14">
          <h2 className="serif rule-green text-2xl text-ink">{r.storeCompare.title}</h2>
          <p className="mt-5 max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft">{r.storeCompare.lead}</p>
          <div className="mt-6 overflow-x-auto">
            <table className="table-spec min-w-[760px]">
              <thead>
                <tr>
                  <th className="w-36 text-left">項目</th>
                  {r.storeCompare.columns.map((col) => (
                    <th key={col.label} className="text-left">
                      {col.href ? <a href={col.href} className="underline">{col.label}</a> : col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {r.storeCompare.rows.map((row) => (
                  <tr key={row.label}>
                    <th className="text-left">{row.label}</th>
                    {row.cells.map((cell, i) => (
                      <td key={r.storeCompare!.columns[i].label}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted">
            出典: 各社の公式サイト（当サイト確認日 {r.storeCompare.columns.map((col) => `${col.label}=${col.checkedAt}`).join("／")}）
          </p>
          <p className="mt-3 max-w-3xl text-[0.85rem] leading-relaxed text-ink-soft">{r.storeCompare.note}</p>
        </section>
      )}

      {/* 基本情報 */}
      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">公式サイトで確認できた基本情報</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="table-spec min-w-[640px] max-w-4xl">
              <tbody>
                <tr>
                  <th className="w-44 text-left">サービス名</th>
                  <td className="font-bold text-ink">{r.name}</td>
                </tr>
                <tr>
                  <th className="text-left">運営会社</th>
                  <td>{r.company}</td>
                </tr>
                <tr>
                  <th className="text-left">古物商許可</th>
                  <td>{r.license ?? "公式サイト上で確認できませんでした"}</td>
                </tr>
                <tr>
                  <th className="text-left">買取方法</th>
                  <td>
                    <span className="inline-flex flex-wrap gap-2">
                      {METHOD_LABELS.map((m) => (
                        <span
                          key={m}
                          className={
                            r.methods.includes(m)
                              ? "inline-block border border-green px-3 py-1 text-[0.82rem] text-ink"
                              : "inline-block border border-line px-3 py-1 text-[0.82rem] text-muted line-through"
                          }
                        >
                          {m}
                        </span>
                      ))}
                    </span>
                    <span className="mt-2 block text-[0.78rem] text-muted">公式サイトに明記があった方法のみ表示しています</span>
                  </td>
                </tr>
                <tr>
                  <th className="text-left">店舗</th>
                  <td>{r.storesNote ?? "公式サイト上で確認できませんでした"}</td>
                </tr>
                <tr>
                  <th className="text-left">費用の公式記載</th>
                  <td>{r.fees ?? "査定料・送料などの条件は公式サイト上で明確な記載を確認できませんでした"}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.8rem] text-muted">
            出典: {r.name}公式サイト（当サイト確認日 {r.confirmedAt}）。内容は変更される場合があります。持ち込み・申込み前に必ず公式サイトで最新情報をご確認ください。
          </p>
        </div>
      </section>

      {/* ジャンル固有の条件 */}
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <div className="max-w-3xl">
          <h2 className="serif rule-green text-2xl text-ink">古いクラブ・傷・ヘッド単体・レフティなどの条件</h2>
          {r.policy ? (
            <p className="mt-6 text-[0.95rem] leading-loose text-ink-soft">{r.policy}</p>
          ) : (
            <p className="mt-6 text-[0.95rem] leading-loose text-ink-soft">
              古いモデル・シャフト折れ・ヘッド単体・レフティ・レディースなどに関する条件は、公式サイト上で明確な記載を確認できませんでした。該当する品物を持ち込む場合は事前に店舗へ確認してください。
            </p>
          )}
        </div>
      </section>

      {/* 特徴・確認できなかったこと */}
      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="serif rule-green text-2xl text-ink">公式サイトで確認できた特徴</h2>
              <ul className="mt-6 space-y-4">
                {r.facts.map((f) => (
                  <li key={f} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                    <span className="text-green shrink-0">■</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {r.unconfirmed.length > 0 && (
              <div>
                <h2 className="serif rule-green text-2xl text-ink">確認できなかったこと</h2>
                <p className="mt-6 text-[0.9rem] leading-relaxed text-ink-soft mb-4">
                  以下の項目は、確認日時点で公式サイト上に記載を見つけられませんでした。該当する条件が気になる場合は、持ち込み前に直接お問い合わせください。
                </p>
                <ul className="space-y-2">
                  {r.unconfirmed.map((u) => (
                    <li key={u} className="flex items-baseline gap-3 text-[0.92rem] text-ink-soft">
                      <span className="text-muted shrink-0">—</span>
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 口コミの掲載状況（第三者サイトの評点・2026-11-17） */}
      <section className="mx-auto max-w-6xl px-5 pt-12 md:pt-14">
        <div className="max-w-3xl">
          <h2 className="serif rule-green text-2xl text-ink">口コミの掲載状況</h2>
          {HIKAKAKU[r.slug] ? (
            <>
              <p className="mt-6 text-[0.9rem] leading-relaxed text-ink-soft mb-5">
                第三者サイトに掲載されている評点を、確認日つきで掲載します（当サイト確認日: {HIKAKAKU_CHECKED_AT}）。
                {HIKAKAKU_BASIS[r.slug]}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-line text-left text-ink">
                      <th className="py-2 pr-4 font-bold">出典</th>
                      <th className="py-2 pr-4 font-bold">対象</th>
                      <th className="py-2 pr-4 font-bold">口コミの評価</th>
                      <th className="py-2 pr-4 font-bold">口コミ件数</th>
                      <th className="py-2 font-bold">出典ページの時点</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HIKAKAKU[r.slug].map((h) => (
                      <tr key={h.id} className="border-b border-line align-baseline">
                        <td className="py-3 pr-4">
                          <a
                            href={`https://hikakaku.com/company/${h.id}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            ヒカカク！
                          </a>
                        </td>
                        <td className="py-3 pr-4">{h.listing}</td>
                        <td className="py-3 pr-4">{h.score} / 5</td>
                        <td className="py-3 pr-4">{h.count.toLocaleString()}件</td>
                        <td className="py-3">{h.pageAsOf}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-5 text-[0.85rem] leading-relaxed text-muted">
                評点はヒカカク！の投稿者による評価で、当サイトの評価ではありません。買取価格そのものの高さを示すものでもありません。
                {HIKAKAKU[r.slug].some((h) => h.count < 10) &&
                  "口コミが10件未満のものは、評点を傾向として読めません。"}
                {" "}
                口コミの本文は著作権が投稿者にあるため、当サイトでは転載せず、評点・件数・出典リンクのみを掲載しています。出典のない口コミや、年代・地域を差し替えた体験談も作成しません。
              </p>
            </>
          ) : (
            <p className="mt-6 text-[0.9rem] leading-relaxed text-ink-soft">
              {HIKAKAKU_NONE[r.slug] ?? "第三者サイトに評点の掲載を確認できませんでした。"}
              {" "}
              当サイトは出典のない口コミや、年代・地域を差し替えた体験談を作成しません。このページでは、公式サイトで一次確認できた買取方法・費用・古物商許可などの事実のみを、確認日つきで掲載しています（確認日: {r.confirmedAt}）。
            </p>
          )}
        </div>
      </section>

      {/* 向き・事前チェック */}
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-club p-7">
            <p className="eyebrow mb-3">FIT</p>
            <h2 className="serif text-lg text-ink mb-3">確認できた事実から言える「向いているケース」</h2>
            <p className="text-[0.9rem] leading-relaxed text-ink-soft">{r.fitFor}</p>
          </div>
          <div className="card-club p-7">
            <p className="eyebrow mb-3">CHECK</p>
            <h2 className="serif text-lg text-ink mb-3">持ち込む前に確認しておきたい点</h2>
            <p className="text-[0.9rem] leading-relaxed text-ink-soft">{r.checkBefore}</p>
          </div>
        </div>
        <div className="notice-green mt-8 max-w-3xl p-6">
          <p className="font-bold text-ink mb-1">1社の提示額で即決しないでください</p>
          <p className="text-sm leading-relaxed text-ink-soft">
            ゴルフクラブは型番・年式・シャフト・状態で価値が決まり、専門店と総合店では評価の観点が異なります。実売相場で物差しを持ち、2〜3社の相見積もりで比べてから売り先を決めるのが基本です。
          </p>
        </div>
        {r.affiliateHtml && (
          <div className="mt-8 max-w-3xl rounded-lg border border-line bg-cream p-6">
            <p className="text-[0.78rem] font-bold text-ink-soft mb-2">PR</p>
            <p className="text-[0.9rem] leading-relaxed text-ink mb-4">
              {r.name}の買取は公式サイトから申し込めます。このページに載せた買取方法・手数料・買取条件は、
              当サイトが公式サイトで確認した{r.confirmedAt}時点の内容です。条件やキャンペーンは変わりますので、
              申し込みの前に公式サイトで最新の内容をご確認ください。
            </p>
            <div
              className="text-[0.95rem] font-bold [&_a]:text-green [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: r.affiliateHtml }}
            />
          </div>
        )}
        {r.affiliateUrl && (
          <div className="mt-8">
            <a href={r.affiliateUrl} rel="sponsored nofollow noopener" target="_blank" className="btn-green text-sm">
              {r.name}の公式サイトで最新条件を確認する（PR）
            </a>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12 md:pb-14">
        <div className="max-w-3xl">
          <h2 className="serif rule-green text-2xl text-ink">よくある質問</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-line pb-5">
                <dt className="font-bold text-ink">Q. {f.q}</dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">A. {f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">あわせて読みたい</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="/reviews/" className="btn-green text-sm">買取業者の検証一覧</a>
            <a href="/hikaku/" className="btn-outline text-sm">3つの売り先の違い</a>
            <a href="/souba/" className="btn-outline text-sm">実売相場データ</a>
          </div>
        </div>
      </section>

      <RelatedLinks
        title="他の買取業者の検証・関連ガイド"
        items={[
          ...(() => {
            // 自社を除いた他社を、自社の次から6社(循環)=全社が均等に被リンクを得る
            const i = REVIEW_LINKS.findIndex((l) => l.href === `/reviews/${r.slug}/`);
            const others = [...REVIEW_LINKS.slice(i + 1), ...REVIEW_LINKS.slice(0, i)];
            return others.slice(0, 6);
          })(),
          HUB_LINKS.souba,
          GUIDE_LINKS[0],
          GUIDE_LINKS[1],
          GUIDE_LINKS[3],
        ]}
      />
    </main>
  );
}
