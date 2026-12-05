import type { Metadata } from "next";
import { SITE_URL } from "../../lib/site";
import GuideShell from "../../components/GuideShell";

export const metadata: Metadata = {
  title: "ゴルフクラブ・ゴルフバッグの処分方法｜粗大ごみの出し方と買取業者の引取り【2026年12月確認】",
  description:
    "ゴルフクラブとゴルフバッグ（キャディバッグ）を手放す方法を、自治体の粗大ごみの出し方と、値段が付かないときに引取り・処分を選べる買取業者に分けて整理します。横浜市・杉並区・川崎市・神戸市の公式ページの記載を確認日つきで掲載。",
  alternates: { canonical: `${SITE_URL}/guide/shobun/` },
};

const cities = [
  {
    name: "横浜市",
    body: "ゴルフクラブは「ドライバー・アイアンなどの種類によらず最大15本まで1組で」粗大ごみとして出せます。1組ごとにビニール紐などでまとめます。ゴルフバッグも粗大ごみで、中は空にして出します。クラブとバッグを同時に出しても、それぞれ手数料がかかります。",
    sources: [
      { label: "ゴルフクラブ", href: "https://www.sodai-faq.city.yokohama.lg.jp/faq/show/380" },
      { label: "ゴルフバック", href: "https://www.sodai-faq.city.yokohama.lg.jp/faq/show/382" },
    ],
  },
  {
    name: "杉並区",
    body: "ゴルフクラブは粗大ごみで、14本まで400円です。ゴルフバッグも粗大ごみで400円ですが、クラブは含まれないため品目「ゴルフクラブ」として別に申し込みます。",
    sources: [
      { label: "ゴルフクラブ", href: "https://www.city.suginami.tokyo.jp/gomibunbetsu/ko/00295.html" },
      { label: "ゴルフバッグ", href: "https://www.city.suginami.tokyo.jp/gomibunbetsu/ko/00296.html" },
    ],
  },
  {
    name: "川崎市",
    body: "「ゴルフバッグとゴルフクラブ」「ゴルフクラブセット（クラブ14本まで）」を1組として扱う品目一覧があります。ゴルフクラブは最長辺50cm以上180cm未満の区分（600円）の品目例に入っていますが、大きさ・材質によって手数料が異なるため、申込時に確認するよう案内しています。",
    sources: [{ label: "粗大ごみの出し方", href: "https://www.city.kawasaki.jp/300/page/0000005445.html" }],
  },
  {
    name: "神戸市",
    body: "ゴルフクラブは「大型ごみ」で、事前申込制（有料）です。インターネットか電話・FAXで神戸市大型ごみ受付センターに申し込みます。1回に出せる大型ごみは5点までです。",
    sources: [{ label: "ゴルフクラブ", href: "https://faq.city.kobe.lg.jp/faq/show/2988?site_domain=default" }],
  },
];

const dealers = [
  {
    name: "ゴルフエース",
    href: "/reviews/golf-ace/",
    body: "10年以上前のクラブも買取の対象で、値段が付かない場合は無料処分を選べると公式に記載しています。キャディバッグは2026年4月27日付のお知らせで、クラブと同梱しなくてもバッグだけで査定する形に変わりました（発売から3年以上たったモデルや対象外メーカーの品は不可という条件は2026年11月3日確認のまま）。",
  },
  {
    name: "GDO",
    href: "/reviews/gdo/",
    body: "シャフト折れなどで使用できないクラブは買取不可で、返送かGDOでの引取りを選ぶ形です（2026年10月24日確認。その後は該当ページを特定できず再確認できていません）。キャディバッグは単品では査定しませんが、査定希望のクラブと一緒に送れば査定の対象になります（値が付かない場合あり）。",
  },
];

const steps = [
  "まず落札相場を見て、値が付きそうなクラブとそうでないものを分ける",
  "値が付きそうなものは買取業者に出す。付かなかったときに無料処分・引取りを選べるかを申込前に確認する",
  "残ったものは住んでいる自治体の粗大ごみ（大型ごみ）として申し込む。クラブとバッグを1組で扱うか、別々に手数料がかかるかは自治体ごとに違う",
  "粗大ごみに出すクラブはひもでまとめ、バッグの中は空にする（横浜市の案内）",
];

const faqs = [
  { q: "ゴルフクラブは燃えないごみで出せますか？", a: "当サイトが確認した横浜市・杉並区・川崎市・神戸市では、いずれも粗大ごみ（神戸市は大型ごみ）の扱いでした。分け方は自治体ごとに異なるため、住んでいる自治体のごみ分別のページで品目「ゴルフクラブ」を確認してください。" },
  { q: "クラブとゴルフバッグは1つの粗大ごみとして出せますか？", a: "自治体によって異なります。川崎市はゴルフバッグとゴルフクラブを1組として扱う一覧があります。横浜市は同時に出してもそれぞれ手数料がかかり、杉並区もゴルフバッグにクラブは含まれないため別に申し込む必要があります。" },
  { q: "粗大ごみに出すと何本まで1点になりますか？", a: "横浜市は最大15本まで1組、杉並区は14本まで400円、川崎市はゴルフクラブセットを14本までとしています。本数の上限は自治体ごとに違います。" },
  { q: "値段が付かないクラブを業者に引き取ってもらえますか？", a: "ゴルフエースは値段が付かない場合の無料処分を公式に記載しています。GDOは使用できないクラブについて返送か引取りを選ぶ形です。条件は各社の検証ページで確認してください。" },
];

export default function ShobunPage() {
  return (
    <GuideShell
      path="/guide/shobun/"
      eyebrow="GUIDE — DISPOSAL"
      crumb="ゴルフクラブ・ゴルフバッグの処分方法"
      title="ゴルフクラブ・ゴルフバッグの処分方法｜粗大ごみの出し方と買取業者の引取り"
      lead="使わなくなったゴルフクラブやゴルフバッグ（キャディバッグ）は、自治体の粗大ごみに出す方法と、買取業者に出して値が付かなければ引取りや処分を頼む方法があります。自治体の公式ページと買取業者の公式の記載を確認して整理しました。"
      faqs={faqs}
      related={[
        { href: "/souba/", label: "実売相場データを見る", primary: true },
        { href: "/guide/old-clubs/", label: "古いクラブを売る" },
        { href: "/guide/set-bag-ball/", label: "セット・キャディバッグは売れる？" },
      ]}
    >
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">自治体の粗大ごみでの出し方</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          自治体の公式ページの記載です（いずれも2026年12月6日確認）。料金・本数の上限・クラブとバッグを1組で扱うかは自治体ごとに異なります。
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {cities.map((c) => (
            <div key={c.name} className="card-club p-6">
              <h3 className="serif text-lg text-ink">{c.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.body}</p>
              <p className="mt-4 text-xs text-muted">
                公式サイト確認日：2026年12月6日 ／ 出典：
                {c.sources.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && "・"}
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
          <h2 className="serif rule-green text-2xl text-ink">値段が付かないときに引取り・処分を選べる買取業者</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
            当サイトの検証ページで確認した公式の記載です。確認日と出典は各検証ページに載せています。
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {dealers.map((d) => (
              <div key={d.name} className="card-club p-6">
                <h3 className="serif text-lg text-ink">{d.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.body}</p>
                <p className="mt-4 text-xs text-muted">
                  <a href={d.href} className="font-bold text-green underline">検証ページ</a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-14">
        <h2 className="serif rule-green text-2xl text-ink">手放すときの順番</h2>
        <ul className="mt-6 max-w-3xl space-y-3">
          {steps.map((c) => (
            <li key={c} className="flex items-baseline gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
              <span className="text-green text-[0.7rem] shrink-0">◆</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-soft">
          値が付くかどうかは、<a href="/souba/driver/" className="font-bold text-green underline">ドライバー</a>・
          <a href="/souba/iron/" className="font-bold text-green underline">アイアン</a>・
          <a href="/souba/putter/" className="font-bold text-green underline">パター</a>の落札相場で同じモデルの落札例があるかを見て判断できます。買い替えの予定があるなら
          <a href="/guide/shitadori/" className="font-bold text-green underline">下取り</a>も候補です。
        </p>
      </section>
    </GuideShell>
  );
}
