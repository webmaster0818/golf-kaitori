import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";
import DealerPolicyList from "../../components/DealerPolicyList";

export const metadata: Metadata = {
  title: "10年以上前の古いゴルフクラブは売れる？年式の目安と買取業者の公式条件",
  description:
    "10年前のゴルフクラブは売れるのか。2014〜2017年の5モデルの落札相場（ドライバーで平均5千〜1万円前後）、買取業者が公式に示す年式の目安、古いモデルを受け付ける業者、値が付かないときの処分方法をまとめました。",
  alternates: { canonical: `${SITE_URL}/guide/old-clubs/` },
};

// ヤフオク落札一覧の「180日間の落札相場」と個別の落札価格（2026年12月28日取得）
const oldSales = [
  { model: "テーラーメイド M2 ドライバー", year: "2016年・2017年", count: "336件", avg: "10,117円", max: "20,000円", note: "2016年と2017年の2モデルが混ざります", url: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%83%86%E3%83%BC%E3%83%A9%E3%83%BC%E3%83%A1%E3%82%A4%E3%83%89%20M2%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%90%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81%20-%E3%82%B7%E3%83%A3%E3%83%95%E3%83%88%E3%81%AE%E3%81%BF%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%E3%81%8D%20-%E7%94%A8%20-%E6%9C%AC%20-M4%20-M6/0/" },
  { model: "ゼクシオ ナイン ドライバー", year: "2016年", count: "47件", avg: "8,616円", max: "16,980円", note: "クラブセット1件を除いて当サイトで計算", url: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%82%AF%E3%82%B7%E3%82%AA%20%E3%83%8A%E3%82%A4%E3%83%B3%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%90%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81%20-%E3%82%B7%E3%83%A3%E3%83%95%E3%83%88%E3%81%AE%E3%81%BF%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%E3%81%8D%20-%E7%94%A8%20-%E6%9C%AC/0/" },
  { model: "ゼクシオ エイト ドライバー", year: "2014年", count: "30件", avg: "7,075円", max: "15,400円", note: "ユーティリティ1件を除いて当サイトで計算", url: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%82%AF%E3%82%B7%E3%82%AA%20%E3%82%A8%E3%82%A4%E3%83%88%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%90%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81%20-%E3%82%B7%E3%83%A3%E3%83%95%E3%83%88%E3%81%AE%E3%81%BF%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%E3%81%8D%20-%E7%94%A8%20-%E6%9C%AC/0/" },
  { model: "キャロウェイ XR16 ドライバー", year: "2016年", count: "69件", avg: "5,240円", max: "11,947円", note: "ヘッドだけの出品を含みます", url: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%AD%E3%83%A3%E3%83%AD%E3%82%A6%E3%82%A7%E3%82%A4%20XR16%20%E3%83%89%E3%83%A9%E3%82%A4%E3%83%90%E3%83%BC%20-%E3%82%BB%E3%83%83%E3%83%88%20-%E3%81%BE%E3%81%A8%E3%82%81%20-%E3%82%B7%E3%83%A3%E3%83%95%E3%83%88%E3%81%AE%E3%81%BF%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%20-%E3%82%B9%E3%83%AA%E3%83%BC%E3%83%96%E4%BB%98%E3%81%8D%20-%E7%94%A8%20-%E6%9C%AC/0/" },
  { model: "ゼクシオ ナイン アイアン", year: "2016年", count: "70件", avg: "21,750円", max: "44,435円", note: "4〜8本のセット。最高値は8本の左用。ウッドを含むセットも平均に一部含みます", url: "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E3%82%BC%E3%82%AF%E3%82%B7%E3%82%AA%20%E3%83%8A%E3%82%A4%E3%83%B3%20%E3%82%A2%E3%82%A4%E3%82%A2%E3%83%B3%20-%E3%83%89%E3%83%A9%E3%82%A4%E3%83%90%E3%83%BC%20-%E3%82%A6%E3%83%83%E3%83%89/0/" },
];

const bands = [
  {
    tag: "現行〜発売5年以内",
    title: "ほぼ全ての業者で査定対象",
    body: "型番別の実売相場が成り立つ帯で、専門店のオンライン買取も対象年式に収まります。ゴルフドゥはオンライン買取の目安を「ドライバー（1W）は発売時期が現在から５年前までのモデルが対象」と公式に示しています。",
  },
  {
    tag: "発売5〜8年",
    title: "ドライバーは対象外になる業者が出始める",
    body: "ゴルフドゥのオンライン買取の目安は「アイアンセット、パター等は発売時期が現在から７～８年前までのモデルが対象」で、ドライバーより長く対象になります（同社のよくあるご質問では「７〜10年前」と書かれており、公式の中で記載が異なります）。この帯からは業者ごとの線引きが分かれるため、対象モデル一覧を公開している業者で先に確認してください。",
  },
  {
    tag: "10年以上前",
    title: "受け付ける業者を選ぶ段階",
    body: "ゴルフエースは「10年以上前の古いモデルも5本までなら1点100円以上で買取」、GDOは「古いクラブでも査定可（価格保証なし）」と公式に記載しています。総合リユース店は「年式・使用により劣化しているもの」を不可とするため、状態次第です。",
  },
  {
    tag: "値が付かない場合",
    title: "無料処分を選べる業者がある",
    body: "ゴルフエースは値段が付かない場合の無料処分、GDOは査定0円時の引取り、ゴルフ5のONLINE買取は買取不可クラブの破棄を選べると公式に記載しています。2016年前後の人気モデルには落札例があるので（上の表）、自治体の粗大ごみに出す前に相場を確認し、値が付かなければ宅配買取の「処分」オプションを検討してください。",
  },
];

const steps = [
  "ソールやホーゼルの刻印からモデル名を特定し、発売年を調べる（調べ方は「モデル名・年式の調べ方」ガイド）",
  "発売年から、ゴルフドゥの目安（1W=5年・アイアン／パター=7〜8年）に収まるかを見る",
  "収まらない場合は、古いモデルを公式に受け付ける業者（ゴルフエース・GDO）を候補にする",
  "実売相場データで同じモデルの落札例があるか確認する。落札例が少ないモデルは、処分も選択肢に入れる",
  "5本以上ある場合はまとめて宅配に出さず、値が付きそうなものと処分するものを分ける（本数上限を設ける業者がある）",
];

const faqs = [
  {
    q: "15年前のドライバーでも買い取ってもらえますか？",
    a: "業者によります。ゴルフエースは10年以上前のモデルも5本までなら1点100円以上で買い取ると公式に明記しており、GDOも古いクラブを査定対象としています（価格保証なし）。一方、ゴルフドゥのオンライン買取は1Wで発売5年前までが目安です。",
  },
  {
    q: "古いクラブは何円くらいになりますか？",
    a: "Yahoo!オークションの直近180日の落札では、2016年のゼクシオ ナイン ドライバーが平均8,616円、2014年のゼクシオ エイト ドライバーが平均7,075円でした（2026年12月28日取得）。これは個人間を含む落札価格で、業者の買取額は販売の経費と利益を引いた、これより低い金額になるのが一般的です。値段が付きにくいモデルでは、ゴルフエースの「1点100円以上」が公式に示された下限の例です。",
  },
  {
    q: "値が付かないと言われたらどうすればよいですか？",
    a: "ゴルフエースやGDOは値が付かない場合の無料処分・引取りを公式に案内しています。宅配で送った先で処分してもらえれば、粗大ごみの手配が不要です。",
  },
  {
    q: "古いパターやウェッジは別扱いですか？",
    a: "ゴルフドゥの年式目安ではパターはアイアンと同じ7〜8年で、ドライバーより長く対象です。スコッティキャメロンのように年式にかかわらず相場が成り立つパターもあるため、モデル名を確認してから実売相場を見てください。",
  },
];

export default function OldClubsPage() {
  return (
    <GuideShell
      path="/guide/old-clubs/"
      eyebrow="GUIDE — OLD CLUBS"
      crumb="古いクラブを売る"
      title="10年以上前の古いゴルフクラブは売れる？年式の目安と買取業者の公式条件"
      lead="押し入れから出てきた10年前のドライバー、譲り受けた古いアイアンセット。2016年前後の人気モデルなら、オークションではドライバーが平均5千〜1万円前後で落札されています。一方、発売5年までを目安にする買取業者もあり、売り先選びで結果が変わります。落札相場、買取業者が公式に示している年式の目安、古いモデルを受け付ける業者、値が付かないときの選択肢を整理しました。"
      faqs={faqs}
      related={[
        { href: "/guide/find-model/", label: "モデル名・年式の調べ方", primary: true },
        { href: "/guide/damaged-club/", label: "傷あり・シャフト折れのクラブ" },
        { href: "/reviews/", label: "買取業者の検証一覧" },
      ]}
    >
      <section id="jissoku" className="mx-auto max-w-6xl px-5 pt-12 md:pt-14">
        <h2 className="serif rule-green text-2xl text-ink">10年前のゴルフクラブはいくらで売れているか</h2>
        <p className="mt-6 max-w-3xl text-[0.92rem] leading-relaxed text-ink-soft">
          Yahoo!オークションで直近180日に落札された、2014〜2017年の5モデルを集計しました。
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm text-ink-soft">
            <thead>
              <tr className="border-b border-line bg-cream-deep text-left text-ink">
                <th className="px-3 py-3">モデル</th>
                <th className="px-3 py-3">年式</th>
                <th className="px-3 py-3">落札件数</th>
                <th className="px-3 py-3">平均</th>
                <th className="px-3 py-3">最高</th>
                <th className="px-3 py-3">見るときの注意</th>
              </tr>
            </thead>
            <tbody>
              {oldSales.map((o) => (
                <tr key={o.model} className="border-b border-line align-top">
                  <th scope="row" className="px-3 py-3 text-left font-semibold text-ink">
                    <a href={o.url} target="_blank" rel="noopener noreferrer nofollow" className="underline">{o.model}</a>
                  </th>
                  <td className="px-3 py-3 whitespace-nowrap">{o.year}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{o.count}</td>
                  <td className="px-3 py-3 whitespace-nowrap font-semibold text-ink">{o.avg}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{o.max}</td>
                  <td className="px-3 py-3">{o.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-ink-soft">
          出典：Yahoo!オークション落札相場（2026年12月28日取得）。「セット」「まとめ」「シャフトのみ」などを除く条件で検索しています。年式は出品の表記によります。落札価格は買取業者の査定額ではなく、買取額はこれより低くなるのが一般的です。
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">年式の帯別 — 業者の受け付け方</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {bands.map((b) => (
            <div key={b.title} className="card-club p-6">
              <span className="club-tag mb-4">{b.tag}</span>
              <h3 className="serif text-lg text-ink">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">買取業者の公式サイトに書かれた条件</h2>
          <DealerPolicyList intro="年式の目安・古いモデルの扱い・処分の可否など、クラブの状態に関する条件を各社の公式サイトから要約したものです。" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">古いクラブを売る前の手順</h2>
        <ul className="mt-6 max-w-3xl space-y-3">
          {steps.map((c) => (
            <li key={c} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
              <span className="text-green text-[0.7rem] shrink-0">◆</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="/souba/" className="btn-green text-sm">実売相場データを見る</a>
          <a href="/hikaku/" className="btn-outline text-sm">買取業者の選び方</a>
        </div>
      </section>
    </GuideShell>
  );
}
