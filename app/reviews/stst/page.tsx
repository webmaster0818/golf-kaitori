import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import { REVIEW_LINKS, GUIDE_LINKS, HUB_LINKS } from "../../lib/links";
import Breadcrumbs from "../../components/Breadcrumbs";
import RelatedLinks from "../../components/RelatedLinks";
import { BreadcrumbJsonLd, JsonLd } from "../../components/JsonLd";

// ストスト（ゴルフウェア専門の宅配買取）。公式2サイト（stst-kaitori.jp／www.stst-used.jp）を 2026-12-03 に直接確認した記載のみ。
// クラブの比較（REVIEWS 10社）とは区分が違うため個別ページにしている。CTA・計測リンクは設置しない（受領後に検討）。
export const metadata: Metadata = {
  title: "ストスト買取を公式情報で検証｜ゴルフウェアの宅配買取の対象・費用・流れ【2026年12月確認】",
  description:
    "ストスト（STST・株式会社一条）のゴルフウェア宅配買取を公式サイトで確認。買取対象（ウェア・シューズ・ヘッドカバー・キャディバッグなど）、送料や返送料などの費用、査定と振込の日数、年齢条件の記載の違い、確認できなかった項目を整理します。",
  alternates: { canonical: `${SITE_URL}/reviews/stst/` },
};

const AT = "2026年12月3日";
const SRC = {
  top: "https://stst-kaitori.jp/golfwear/",
  flow: "https://stst-kaitori.jp/golfwear/flow/",
  faq: "https://stst-kaitori.jp/golfwear/faq/",
  company: "https://stst-kaitori.jp/golfwear/company/",
  group: "https://stst-kaitori.jp/",
  used: "https://www.stst-used.jp/golfwear/",
};

const points = [
  "ゴルフウェアを中心にした宅配買取で、公式サイトに店頭買取・出張買取の案内は確認できませんでした",
  "宅配キット・送料・査定料・キャンセル料・返送料・振込手数料は無料と案内しています",
  "査定結果は荷物の到着後、通常3営業日以内。成立後は2営業日以内に振込と案内しています",
  "ゴルフクラブやキャディバッグも買取対象と書かれていますが、クラブの年式や状態の条件は確認できませんでした",
];

const info: { th: string; td: string; href: string }[] = [
  { th: "運営会社", td: "株式会社一条（和歌山市湊紺屋町2丁目30番地・設立1984年11月）", href: SRC.company },
  { th: "古物商許可", td: "和歌山県公安委員会 651050003525", href: SRC.group },
  { th: "買取方法", td: "宅配（1点から査定可）", href: SRC.used },
  { th: "対象", td: "メンズ・レディースのゴルフウェア、シューズ、アクセサリー。ヘッドカバー・ベルト・キャップ・バッグなどの小物。「ゴルフクラブやキャディバッグのようなアイテムも買取しております」との記載あり", href: SRC.top },
  { th: "費用", td: "「送料・査定料・振込手数料など すべて無料」。梱包キット、キャンセル時の返送料も無料", href: SRC.top },
  { th: "査定と振込", td: "荷物の到着後3営業日以内に査定結果を連絡。商談成立後2営業日以内に振込。振込先は本人名義のみ", href: SRC.used },
  { th: "品物ごとの選択", td: "アイテムごとに買取・返却・引き取りを選択できる", href: SRC.flow },
  { th: "状態の条件", td: "汚れやほつれは、通常使用に問題がなければ査定対象。やや古いモデル、付属品がない品物も対象", href: SRC.used },
  { th: "発送できる住所", td: "原則として身分証に記載の住所。単身赴任などは3か月以内の公共料金の領収書をあわせて提示", href: SRC.used },
];

const differ = [
  "年齢：よくあるご質問は「宅配買取のご利用は18歳以上に限られております」、買取の流れは「18歳未満の方は親権者の同意書を同梱してください」、別の公式サイト（stst-used.jp）は「20歳未満の方は親権者の同意書を同梱してください」と書かれています",
  "住所：公式の2サイトで、和歌山市西浜875-2、紀三井寺544-17、今福4丁目66番地3の3つが記載されています。送り先は届いた宅配キットの送り状で確認してください",
];

const unconfirmed = [
  "店頭買取・出張買取の有無",
  "ゴルフクラブの年式・傷・シャフト折れ・レフティの条件",
  "買取できない品物の具体的な一覧",
  "値段が付かなかった品物の処分にかかる費用",
  "申込みから入金までの最短日数",
];

const faqs = [
  { q: "ストストの送料や返送料はかかりますか？", a: `公式サイトでは、宅配キット・送料・査定料・キャンセル料・返送料・振込手数料を無料と案内しています（確認日: ${AT}）。` },
  { q: "ストストはゴルフクラブも買い取りますか？", a: "公式サイトに「ゴルフウェア以外にも、ゴルフクラブやキャディバッグのようなアイテムも買取しております」と書かれています。年式や状態の条件は確認できなかったため、クラブは申込前に問い合わせるか、クラブ専門の業者と比べてください。" },
  { q: "汚れやほつれがあるゴルフウェアも売れますか？", a: "公式サイトでは、汚れやほつれなどのダメージも通常使用に問題がなければ査定すると案内しています。事前に手入れをすると査定が上がる場合があるとも書かれています。" },
  { q: "未成年でも利用できますか？", a: "公式の記載がページによって異なります。よくあるご質問では18歳以上に限るとされ、別のページでは18歳未満、または20歳未満は親権者の同意書を同梱するよう案内しています。該当する場合は申込前に確認してください。" },
];

export default function StstPage() {
  return (
    <main>
      <BreadcrumbJsonLd items={[{ label: "買取業者の検証レビュー", href: "/reviews/" }, { label: "ストスト" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:pb-16">
          <Breadcrumbs items={[{ label: "買取業者の検証レビュー", href: "/reviews/" }, { label: "ストスト" }]} />
          <p className="eyebrow mt-8 mb-4">REVIEW — GOLF WEAR</p>
          <h1 className="serif text-3xl md:text-4xl leading-snug text-ink">ストスト（STST）のゴルフウェア買取を公式情報で検証</h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-loose text-ink-soft">
            ストストは、ゴルフウェアを中心にした宅配買取サービスです。公式サイトを当サイトが直接確認し（確認日: {AT}）、対象・費用・流れと、確認できなかった項目を整理しました。口コミは掲載せず、公式サイトの条件だけを載せています。
          </p>
          <div className="mt-8 max-w-3xl card-club p-6">
            <h2 className="serif text-xl text-ink">ストスト買取の要点</h2>
            <ul className="mt-4 space-y-2">
              {points.map((q) => (
                <li key={q} className="text-[0.92rem] leading-relaxed text-ink-soft">・{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">公式サイトで確認できた条件</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="table-spec min-w-[640px] max-w-4xl">
            <tbody>
              {info.map((i) => (
                <tr key={i.th}>
                  <th className="w-40 text-left">{i.th}</th>
                  <td>{i.td}</td>
                  <td className="whitespace-nowrap text-xs">
                    <a href={i.href} target="_blank" rel="noopener noreferrer" className="font-bold text-green underline">出典</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[0.8rem] text-muted">
          古物商許可番号は、同じ所在地と電話番号を記載したグループの買取サイト一覧ページで確認しました。当サイト確認日: {AT}。内容は変更される場合があります。
        </p>
      </section>

      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="serif rule-green text-2xl text-ink">公式の中で記載が異なる点</h2>
              <ul className="mt-6 space-y-4">
                {differ.map((f) => (
                  <li key={f} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                    <span className="text-green shrink-0">■</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="serif rule-green text-2xl text-ink">確認できなかったこと</h2>
              <ul className="mt-6 space-y-2">
                {unconfirmed.map((u) => (
                  <li key={u} className="flex items-baseline gap-3 text-[0.92rem] text-ink-soft">
                    <span className="text-muted shrink-0">—</span>
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">向いているケースと、申込み前に確認したい点</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-soft">
          <p>ゴルフウェアやシューズ、小物をまとめて自宅から送りたい人に向いています。費用の負担がないと公式に書かれているため、査定額を見てから売るかどうかを決められます。</p>
          <p>クラブが中心の場合は、年式や状態の条件を公式に示している<a href="/reviews/" className="font-bold text-green underline">クラブ買取の業者</a>と比べてください。ウェアを店舗で手放したい場合は、二木ゴルフが3店舗でゴルフウェアの下取りを行っています（<a href="/reviews/niki-golf/" className="font-bold text-green underline">二木ゴルフの検証ページ</a>）。</p>
          <p>公式サイトには他社との買取金額の比較や「買取数が日本一」などの表現がありますが、根拠となる資料を確認できなかったため、当サイトでは採用していません。</p>
        </div>
        <h2 className="serif rule-green mt-12 text-2xl text-ink">口コミの掲載状況</h2>
        <p className="mt-6 max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft">
          公式サイトには「お客様の声」がありますが、公式が選んで載せた内容のため転載していません。ヒカカク！の会社一覧ページ（{AT}確認）にストストの掲載は見つかりませんでした。当サイトは出典のない口コミや体験談を作成しません。
        </p>
        <h2 className="serif rule-green mt-12 text-2xl text-ink">よくある質問</h2>
        <div className="mt-6 max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card-club p-5">
              <summary className="cursor-pointer font-bold text-ink">{f.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedLinks title="あわせて確認したいページ" items={[HUB_LINKS.reviews, ...REVIEW_LINKS.slice(0, 4), GUIDE_LINKS[3], GUIDE_LINKS[5]]} />
    </main>
  );
}
