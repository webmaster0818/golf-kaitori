import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";

export const metadata: Metadata = {
  title: "ゴルフクラブの下取りと買取の違い｜店舗別の条件と選び方【2026年12月確認】",
  description:
    "ゴルフクラブの下取りは、査定額を次の買い物の支払いに充てる方法です。現金で受け取る買取との違いと、二木ゴルフ・つるやゴルフ・第一ゴルフ・GDOが公式に示す条件（使い道・現金買取の可否・本数の制限）を確認日つきで整理します。",
  alternates: { canonical: `${SITE_URL}/guide/shitadori/` },
};

const diff = [
  { label: "受け取り方", a: "次に買う商品の代金から査定額を差し引く", b: "現金・振込・ポイントで受け取る" },
  { label: "買い物が必要か", a: "必要（何を買えば対象になるかは店舗による）", b: "不要" },
  { label: "売り先の選び方", a: "新しいクラブを買う店に限られる", b: "買う店と別の業者を選べる" },
  { label: "比べる金額", a: "下取り額を引いたあとの支払総額", b: "査定額から手数料や送料を引いた手取り" },
];

const shops = [
  {
    name: "二木ゴルフ",
    href: "/reviews/niki-golf/",
    body: "ゴルフクラブの下取りとポイント買取りは全店舗、現金買取りは8店舗（藤沢・木更津・宇都宮北・新潟・伊勢崎・博多麦野・中古センターアメ横・中古センター美女木）。下取りの使い道は「シューズ・キャディバッグ・ウェア・ボールなど下取り時にお買い物いただくものは何でもOKです。」と案内しています。手続きの完了後は返却を受け付けません。",
    source: "https://www.nikigolf.co.jp/service/buyback/",
    at: "2026年12月3日",
  },
  {
    name: "第一ゴルフ（オンラインショップ）",
    href: null,
    body: "新品クラブを購入する人に限った下取りサービスで、「クラブの現金買取はいたしかねます」と明記しています。1本の購入につき下取りは1本まで。モデルや状態、他社での加工・改造によっては価格が付かない場合があります。",
    source: "https://www.golf-shop.jp/c/shitadori",
    at: "2026年12月3日",
  },
  {
    name: "つるやゴルフ",
    href: "/reviews/tsuruya/",
    body: "公式サイトでは「買取」ではなく「下取り」として案内しています。オンラインショップにドライバーの事前査定フォーム（11ブランド・状態ランクA/B/C）があります。下取り以外の単独の買取は、常設の案内を確認できていません。",
    source: null,
    at: "2026年11月29日",
  },
  {
    name: "GDO（ゴルフガレージ）",
    href: "/reviews/gdo/",
    body: "ゴルフガレージのポイントカード会員特典として「通常査定額の5%ＵＰで買取いたします。」「お買い替えの場合、10%ＵＰで買取いたします。」と案内しています（他のキャンペーンとの併用不可）。宅配のクラブ買取は、代金をGDOポイントで受け取ると査定額に10%のポイントが付きます。",
    source: null,
    at: "2026年11月28日",
  },
];

const steps = [
  "買いたいクラブを決め、店ごとの販売価格を控える",
  "その店の下取り額を聞き、「販売価格 − 下取り額」の支払総額を出す",
  "別の業者の買取査定額を聞き、「いちばん安い販売価格 − 手取り額」を出す",
  "2つの支払総額を比べる。差が小さければ、手間と受け取りの早さで選ぶ",
  "下取りに出す前に、手続き後に返却できるか、買い替えの対象商品は何かを確認する",
];

const faqs = [
  { q: "ゴルフクラブの下取りと買取はどちらが得ですか？", a: "どちらが高いかは店舗と時期で変わるため、金額だけでは決まりません。下取り額を引いたあとの支払総額と、別の業者に売って最も安い店で買う場合の支払総額を計算して比べてください。" },
  { q: "下取りだけで、買い物をしなくても売れますか？", a: "下取りは買い物の支払いに充てる方法です。第一ゴルフのオンラインショップは新品クラブを購入する人に限ると明記しています。買い物をしない場合は、現金やポイントでの買取を行う店舗を選んでください。二木ゴルフはポイント買取りを全店舗、現金買取りを8店舗で行っています。" },
  { q: "下取りで買えるのは新品クラブだけですか？", a: "店舗によって異なります。二木ゴルフはシューズ・キャディバッグ・ウェア・ボールなど何でも対象と案内しています。第一ゴルフのオンラインショップは新品クラブの購入時に限られます。" },
  { q: "下取りに本人確認書類は必要ですか？", a: "二木ゴルフは、査定の総額が1万円を超える場合に古物営業法上の本人確認が必要と案内しています。未成年は保護者の同伴が必要です。持ち物は店舗ごとに確認してください。" },
];

export default function ShitadoriPage() {
  return (
    <GuideShell
      path="/guide/shitadori/"
      eyebrow="GUIDE — TRADE-IN"
      crumb="下取りと買取の違い"
      title="ゴルフクラブの下取りと買取の違い｜店舗別の条件と選び方"
      lead="下取りは、査定額を次の買い物の支払いに充てる方法です。買い替えの予定がある人は下取り、買い物の予定がない人や売り先を選びたい人は買取が候補になります。店舗が公式に示す条件を確認して整理しました。"
      faqs={faqs}
      related={[
        { href: "/reviews/", label: "買取業者の検証一覧", primary: true },
        { href: "/souba/", label: "実売相場データを見る" },
        { href: "/guide/old-clubs/", label: "古いクラブを売る" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">下取りと買取の違い</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="table-spec min-w-[600px] max-w-4xl">
            <thead>
              <tr><th>項目</th><th>下取り</th><th>買取</th></tr>
            </thead>
            <tbody>
              {diff.map((d) => (
                <tr key={d.label}>
                  <td className="font-bold text-ink">{d.label}</td>
                  <td>{d.a}</td>
                  <td>{d.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">店舗が公式に示す下取りの条件</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {shops.map((s) => (
              <div key={s.name} className="card-club p-6">
                <h3 className="serif text-lg text-ink">{s.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                <p className="mt-4 text-xs text-muted">
                  公式サイト確認日：{s.at}
                  {s.source && (
                    <>
                      {" ／ "}
                      <a href={s.source} target="_blank" rel="noopener noreferrer" className="underline">出典</a>
                    </>
                  )}
                  {s.href && (
                    <>
                      {" ／ "}
                      <a href={s.href} className="font-bold text-green underline">検証ページ</a>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
            キャロウェイの公式オンラインストアにも下取りのページがありますが、2026年12月3日は内容を取得できなかったため条件を掲載していません。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">下取りと買取を比べる手順</h2>
        <ul className="mt-6 max-w-3xl space-y-3">
          {steps.map((c) => (
            <li key={c} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
              <span className="text-green text-[0.7rem] shrink-0">◆</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
          査定額の妥当性は、<a href="/souba/driver/" className="font-bold text-green underline">ドライバー</a>・
          <a href="/souba/iron/" className="font-bold text-green underline">アイアン</a>・
          <a href="/souba/putter/" className="font-bold text-green underline">パター</a>の落札相場と見比べて判断できます。ウェアを手放す場合は
          <a href="/reviews/stst/" className="font-bold text-green underline">ストスト（ゴルフウェアの宅配買取）の検証ページ</a>も参考にしてください。
        </p>
      </section>
    </GuideShell>
  );
}
