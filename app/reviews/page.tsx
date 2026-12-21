import type { Metadata } from "next";
import { SITE_URL } from "../lib/site";
import { REVIEWS, SILO_LABELS, type SiloKey } from "../lib/reviews";
import { HIKAKAKU, HIKAKAKU_CHECKED_AT } from "../lib/hikakaku";
import Breadcrumbs from "../components/Breadcrumbs";
import { JsonLd } from "../components/JsonLd";
import { TYPE_LINKS } from "../lib/links";

export const metadata: Metadata = {
  title: "ゴルフクラブ買取はどこがいい？10社を比較｜買取方法・手数料・店舗数を公式情報で検証",
  description:
    "ゴルフクラブを売るならどこがいいか、ゴルフパートナー・ゴルフドゥ・GDO・ゴルフ5・二木ゴルフ・つるやなどの専門店と、セカンドストリート・ハードオフの総合店の計10社を比較。買取方法（店頭・宅配）・送料や振込手数料・店舗数を各社の公式サイトで確認し、確認日つきの一覧表にしました。",
  alternates: { canonical: `${SITE_URL}/reviews/` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "買取業者の検証レビュー", item: `${SITE_URL}/reviews/` },
  ],
};

const principles = [
  {
    tag: "OFFICIAL",
    title: "公式サイトで確認した事実だけ",
    body: "買取対象ジャンル・買取方法・古物商許可番号などは、各社の公式サイトで直接確認できたものだけを掲載します。伝聞やまとめ記事からの孫引きはしません。",
  },
  {
    tag: "BY GENRE",
    title: "ジャンル別に「明記の有無」を切り分け",
    body: "クラブ単品・クラブセット・ウェアや小物それぞれについて「買取対象と公式に書かれているか」を分けて確認します。書かれていない場合は「明記を確認できず」と表示します。",
  },
  {
    tag: "NO FAKE",
    title: "架空の口コミゼロ",
    body: "当サイトは架空の口コミ・体験談を一切作成しません。広告（PR）の有無は評価に影響しません。すべての情報に確認日を添え、古くなった情報は確認日ごと更新します。",
  },
];

const SILO_KEYS: SiloKey[] = ["clubs", "sets", "wear"];

export default function ReviewsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "ゴルフクラブ買取業者の検証レビュー",
          numberOfItems: REVIEWS.length,
          itemListElement: REVIEWS.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: `${SITE_URL}/reviews/${r.slug}/` })),
        }}
      />

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:pb-16">
          <Breadcrumbs items={[{ label: "買取業者の検証レビュー" }]} />
          <p className="eyebrow mt-8 mb-4">REVIEWS — GOLF BUYERS</p>
          <h1 className="serif text-3xl md:text-4xl leading-snug text-ink">
            ゴルフクラブ買取はどこがいい？10社を公式情報で比較
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            「ゴルフパートナーとゴルフドゥはどちらが宅配に対応している？」「ハードオフでクラブは売れる？」といった疑問に、各社の公式サイトを直接確認して答えるページです。専門店と総合店で取扱いが分かれるため、クラブ単品・クラブセット・ウェアや小物の3区分で「公式に買取対象と明記されているか」を一社ずつ切り分けました。評判・口コミそのものは掲載せず、公式サイトで確認できる条件だけを載せています（各社の確認日は一覧に記載）。
          </p>
        </div>
      </section>

      {/* 結論（2026-12-21 成長ルーチン：「売るならどこがいい」10〜11位の受け皿・表と同じデータから描画） */}
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <div className="card-club p-6 md:p-7">
          <p className="eyebrow mb-2">ANSWER</p>
          <h2 className="serif text-xl text-ink">ゴルフクラブを売るならどこがいい？ — 売り方で候補が決まります</h2>
          <ul className="mt-4 space-y-2 text-[0.9rem] leading-relaxed text-ink-soft">
            <li>・<span className="font-bold text-ink">宅配で売る</span>：公式に宅配買取の記載がある{REVIEWS.filter((r) => r.methods.includes("宅配")).length}社から選ぶ（{REVIEWS.filter((r) => r.methods.includes("宅配")).map((r) => r.name).join("・")}）{REVIEWS.some((r) => r.methods.includes("宅配") && r.deliveryPaused) ? "。受付を一時停止している社があるため一覧の注記を確認" : ""}</li>
            <li>・<span className="font-bold text-ink">店舗に持ち込む</span>：店頭買取の記載がある{REVIEWS.filter((r) => r.methods.includes("店頭")).length}社のうち、近くに店舗がある社を選ぶ</li>
            <li>・<span className="font-bold text-ink">クラブ以外もまとめて売る</span>：総合店（セカンドストリート・ハードオフ）</li>
            <li>・どの社が高いかは品物と時期で変わるため、候補を2〜3社に絞って同じ品物の査定額を比べる</li>
          </ul>
          <p className="mt-4 text-[0.82rem] text-muted">
            各社の買取方法・費用・店舗網は下の<a href="#hayami" className="font-bold text-green underline">早見表</a>と<a href="#urikata" className="font-bold text-green underline">売り方別の絞り込み</a>で、公式サイトの確認日つきで比べられます。
          </p>
        </div>
      </section>

      {/* 一覧表 */}
      <section id="hayami" className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">ジャンル別の明記状況 — 早見表（{REVIEWS.length}社）</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          ○＝公式サイトに買取対象として明記あり／—＝確認日時点で明記を確認できず（買取不可の意味ではありません）。各社の詳細・確認日は個別ページをご覧ください。
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="table-spec min-w-[1040px]">
            <thead>
              <tr>
                <th className="text-left">店舗・サービス</th>
                {SILO_KEYS.map((k) => (
                  <th key={k}>{SILO_LABELS[k]}</th>
                ))}
                <th>買取方法</th>
                <th>費用（公式記載）</th>
                <th>店舗網</th>
                <th>確認日</th>
              </tr>
            </thead>
            <tbody>
              {REVIEWS.map((r) => (
                <tr key={r.slug}>
                  <td className="font-bold text-ink">
                    <a href={`/reviews/${r.slug}/`} className="underline decoration-safety/50 underline-offset-4 hover:text-green">
                      {r.name}
                    </a>
                  </td>
                  {SILO_KEYS.map((k) => (
                    <td key={k} className="text-center">
                      {r.silos[k] ? <span className="font-bold text-green">○</span> : <span className="text-muted">—</span>}
                    </td>
                  ))}
                  <td className="text-center">{r.methods.join("・")}</td>
                  <td className="text-[0.82rem] leading-relaxed">{r.feesShort ?? "—"}</td>
                  <td className="text-[0.82rem] leading-relaxed">{r.storesShort ?? "—"}</td>
                  <td className="text-center whitespace-nowrap">{r.confirmedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 目的別 */}
      <section id="urikata" className="mx-auto max-w-6xl px-5 pb-12 md:pb-14">
        <h2 className="serif rule-green text-2xl text-ink">売り方別：どこに売るかの絞り込み方</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          上の表を、売り方ごとに並べ替えたものです。どの業者が高く買い取るかは品物と時期で変わるため、ここでは「公式に書かれている買取方法と費用」だけで候補を絞ります。候補が決まったら、2〜3社で同じ品物の査定額を比べてください。
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { tag: "DELIVERY", title: "宅配で売りたい（近くに店がない）", list: REVIEWS.filter((r) => r.methods.includes("宅配")) },
            { tag: "STORE", title: "店舗に持ち込んで、その場で決めたい", list: REVIEWS.filter((r) => r.methods.includes("店頭")) },
            { tag: "MIXED", title: "クラブ以外の品物もまとめて売りたい（総合店）", list: REVIEWS.filter((r) => r.slug === "2ndstreet" || r.slug === "hardoff") },
          ].map((g) => (
            <div key={g.tag} className="card-club p-6">
              <span className="club-tag mb-4">{g.tag}</span>
              <h3 className="serif text-lg text-ink">{g.title}</h3>
              <ul className="mt-3 space-y-2 text-[0.85rem] leading-relaxed text-ink-soft">
                {g.list.map((r) => (
                  <li key={r.slug}>
                    <a href={`/reviews/${r.slug}/`} className="font-bold text-ink underline decoration-safety/50 underline-offset-4 hover:text-green">{r.name}</a>
                    ：{g.tag === "STORE" ? r.storesShort : r.feesShort}
                    {g.tag !== "STORE" && r.deliveryPaused ? <span className="block text-[0.8rem] font-bold text-leather">※{r.deliveryPaused}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[0.82rem] leading-relaxed text-muted">
          専門店（ゴルフパートナー・ゴルフドゥなど）はゴルフ用品に絞った店舗、総合店はジャンルの違う品物をまとめて持ち込める店舗です。違いは<a href="/hikaku/" className="font-bold text-green underline">買取業者の選び方</a>で整理しています。
        </p>
      </section>

      {/* 口コミの掲載状況（第三者サイトの評点一覧・2026-11-17） */}
      <section className="mx-auto max-w-6xl px-5 pb-12 md:pb-14">
        <h2 className="serif rule-green text-2xl text-ink">口コミの掲載状況</h2>
        <p className="mt-6 max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft">
          当サイトは出典のない口コミや、年代・地域を差し替えた体験談を作成しません。第三者サイト（ヒカカク！）に評点の掲載があり、
          かつ運営会社・古物商許可番号・公式サイトのリンク先で当サイト記載の運営会社と同一と確認できた
          {Object.keys(HIKAKAKU).length}社について、評点と件数を確認日つきで掲載します（当サイト確認日: {HIKAKAKU_CHECKED_AT}）。
          残り{REVIEWS.length - Object.keys(HIKAKAKU).length}社は、掲載がない・口コミ0件・運営会社の一致が確認できないなどの理由を各検証ページに記載しています。
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-[0.9rem]">
            <thead>
              <tr className="border-b border-line text-left text-ink">
                <th className="py-2 pr-4 font-bold">当サイトの検証ページ</th>
                <th className="py-2 pr-4 font-bold">出典（ヒカカク！）の対象</th>
                <th className="py-2 pr-4 font-bold">口コミの評価</th>
                <th className="py-2 font-bold">口コミ件数</th>
              </tr>
            </thead>
            <tbody>
              {REVIEWS.filter((r) => HIKAKAKU[r.slug]).flatMap((r) =>
                HIKAKAKU[r.slug].map((h, i) => (
                  <tr key={h.id} className="border-b border-line align-baseline">
                    <td className="py-3 pr-4">
                      {i === 0 ? <a href={`/reviews/${r.slug}/`}>{r.name}</a> : <span className="text-muted">同上</span>}
                    </td>
                    <td className="py-3 pr-4">
                      <a href={`https://hikakaku.com/company/${h.id}/`} target="_blank" rel="noopener noreferrer">
                        {h.listing}
                      </a>
                    </td>
                    <td className="py-3 pr-4">{h.score} / 5</td>
                    <td className="py-3">
                      {h.count.toLocaleString()}件{h.count < 10 && "（10件未満）"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-5 max-w-3xl text-[0.85rem] leading-relaxed text-muted">
          評点はヒカカク！の投稿者による評価で、当サイトの評価ではありません。買取価格そのものの高さを示すものでもありません。
          件数には大きな差があるため（
          {Math.min(...Object.values(HIKAKAKU).flat().map((h) => h.count))}件〜
          {Math.max(...Object.values(HIKAKAKU).flat().map((h) => h.count)).toLocaleString()}件）、件数が少ない社の評点は傾向として読めません。
          口コミの本文は著作権が投稿者にあるため転載せず、評点・件数・出典リンクのみを掲載しています。
        </p>
      </section>

      {/* 読み方 */}
      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">当サイトの検証の読み方</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="card-club p-6">
                <span className="club-tag mb-4">{p.tag}</span>
                <h3 className="serif text-lg text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 個別 */}
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">各社の検証ページ</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <a key={r.slug} href={`/reviews/${r.slug}/`} className="card-club p-6 block">
              <h3 className="serif text-lg text-ink">{r.name}</h3>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">
                {r.company} ／ {r.methods.join("・")}
              </p>
              <p className="mt-3 text-[0.8rem] text-muted">
                明記あり: {SILO_KEYS.filter((k) => r.silos[k]).map((k) => SILO_LABELS[k]).join("・") || "なし"}
              </p>
            </a>
          ))}
        </div>
        <h2 className="serif rule-green mt-12 text-2xl text-ink">ゴルフウェア専門の買取サービス</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <a href="/reviews/stst/" className="card-club p-6 block">
            <h3 className="serif text-lg text-ink">ストスト（STST）</h3>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">株式会社一条 ／ 宅配</p>
            <p className="mt-3 text-[0.8rem] text-muted">ウェア・シューズ・ヘッドカバー・キャディバッグなど。上の10社の比較表には含めていません。</p>
          </a>
        </div>
        <h2 className="serif rule-green mt-12 text-2xl text-ink">クラブの種類から買取相場を見る</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          業者を比べる前に、売りたいクラブの落札価格の目安を種類ごとに確認できます（公開オークションの落札データを当サイトで集計したもので、各社の買取価格ではありません）。
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TYPE_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="card-club p-6 block">
              <h3 className="serif text-lg text-ink">{l.label}</h3>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">{l.note}</p>
            </a>
          ))}
        </div>
        <div className="notice-info mt-10 max-w-3xl p-6">
          <p className="font-bold text-ink mb-1">総合店と専門業者は「役割」が違います</p>
          <p className="text-sm leading-relaxed text-ink-soft">
            総合店は「ジャンル混在をまとめて・すぐに」に強く、専門業者は「型番で価値が決まる品物」に強い傾向があります。売り先の3タイプの違いは
            <a href="/hikaku/" className="font-bold text-green underline">買取業者の選び方</a>
            で整理しています。
          </p>
        </div>
      </section>
    </main>
  );
}
