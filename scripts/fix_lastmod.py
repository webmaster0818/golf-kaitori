#!/usr/bin/env python3
"""sitemap の lastmod を「中身が変わった日」にする（2026-12-31 tomomi-2 決定・案A）。

対象 = /reviews/（ハブ）・/reviews/<業者>/・/guide/<各ページ>/（共通データ reviews.ts を使うページ）。
これらは sitemap.ts の「ソースの最終コミット日」だと、どこか1社の確認日を直すだけで全部の日付が変わる。

やり方: デプロイ用リポジトリの履歴から各ページの本文（script/style・タグ除去）を取り出し、
日付（2026年12月31日・2026-12-31・12月31日・2026年12月 など）を消して比べ、
最後に「日付以外が変わった」デプロイの日をそのページの lastmod にする。
今回のビルド（out/）がデプロイ HEAD と日付以外で違えば、今日の日付にする。
使い方: npx next build のあと  python3 scripts/fix_lastmod.py  （out/sitemap.xml を書き換える）
"""
import re, subprocess, html, sys, datetime, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
DEPLOY = ROOT.parent / "golf-kaitori-deploy"
OUT = ROOT / "out"
SITE = "https://golf-sell.com"
DATE = re.compile(r"20\d\d年\d{1,2}月(\d{1,2}日)?|20\d\d[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}月\d{1,2}日|\d{1,2}/\d{1,2}")

def norm(h: str) -> str:
    h = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", h, flags=re.S)
    m = re.search(r"<title>(.*?)</title>", h, re.S)
    t = (m.group(1) if m else "") + "|" + re.sub(r"<[^>]+>", " ", h)
    t = html.unescape(t)
    t = DATE.sub("", t)
    return re.sub(r"\s+", "", t)

def git(*a):
    return subprocess.run(["git", "-C", str(DEPLOY), *a], capture_output=True, text=True).stdout

def history_date(rel: str):
    commits = [l.split(" ", 1) for l in git("log", "--format=%h %cI", "--", rel).strip().split("\n") if l]
    commits.reverse()  # 古い順
    last, prev = None, None
    for h, iso in commits:
        n = norm(git("show", f"{h}:{rel}"))
        if n != prev:
            last = iso[:10]
        prev = n
    return last, prev

def targets():
    sm = (OUT / "sitemap.xml").read_text(encoding="utf-8")
    locs = re.findall(r"<loc>([^<]+)</loc>", sm)
    return [u for u in locs if re.match(rf"{re.escape(SITE)}/(reviews|guide)/[^/]+/$", u) or u == f"{SITE}/reviews/"]

def main():
    today = datetime.date.today().isoformat()
    sm_path = OUT / "sitemap.xml"; sm = sm_path.read_text(encoding="utf-8")
    result = []
    for u in targets():
        rel = u[len(SITE) + 1:] + "index.html"
        d, head_norm = history_date(rel)
        cur = OUT / rel
        if cur.exists() and head_norm is not None and norm(cur.read_text(encoding="utf-8", errors="ignore")) != head_norm:
            d = today
        if d is None:
            d = today  # まだ一度もデプロイしていないページ
        result.append((u, d))
        sm = re.sub(rf"(<loc>{re.escape(u)}</loc>\s*<lastmod>)[^<]+(</lastmod>)", rf"\g<1>{d}\g<2>", sm)
    sm_path.write_text(sm, encoding="utf-8")
    for u, d in result:
        print(d, u)
    print(f"{len(result)}ページの lastmod を中身が変わった日にしました", file=sys.stderr)

if __name__ == "__main__":
    main()
