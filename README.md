# withcare-support

WithCare のサポート・プライバシーポリシー・利用規約の静的サイト（https://withcare-app.com/ ）。

## アクセス解析

GA4（プロパティ「記事サイト（aio-writer）」`556990736`、測定 ID `G-JPVTMQNGNM`）を 各ページの `<head>`（記事は aio-writer が同じタグを入れて書き出す） で入れている。
Google シグナルと広告のパーソナライズは切っている。プライバシーポリシーにも書いてある。
記事ごとの閲覧数は `~/asc-insight` が毎日取り込み、週次の改善提案に使う。

## 公開のしかた（2026-12-29 に独自ドメインへ移転）

- 本番は Vercel の `withcare-support`。main に push すると `bash tools/build.sh` で公開用の dist を作る。DNS は AWS Route 53。新ドメインの登録・自動更新も Route 53。
- `withcare.process-craft-ai.com` と `www.withcare-app.com` は Vercel のドメイン設定で同一パスへ 301 転送する。配信済みのアプリが法務ページを開くので、旧ドメインの DNS と転送は維持する。
- GitHub Pages の CNAME は従来のまま。古い `taro1025.github.io/withcare-support/` のリンクから旧ドメインを経由できるように残す。新しい記事と Search Console の設定は `~/aio-writer`。
- 公開前の確認は `node --test tools/*.test.mjs` と `bash tools/build.sh`。

GitHub Pages 用のコピーも Actions（`.github/workflows/pages.yml`）で同じ手順でビルドする。
`tools/enhance.mjs` が公開用のコピーに次のものを足してから公開する。記事 HTML・記事一覧・`articles/article.css`・`sitemap.xml` は
aio-writer が公開のたびに書き直すため、リポジトリのファイルではなく公開の直前に足している（何度流しても同じ結果になる）。

- 記事: 結論のすぐ下にアプリの紹介と App Store へのボタン（`data-placement="article_top"`）、末尾に同じサイトの関連記事 3 本
  （キーワードの語が多く重なる順、同点なら新しい順）。末尾のボタンは `article_bottom`、ヘッダーのボタンは `header`。見た目は `articles/extra.css`
- トップ: `index.html` の `<!-- latest-articles -->` 〜 `<!-- /latest-articles -->` を新しい記事 6 本で書き直す（公開のたびに作り直すので、手で直さなくてよい）
- 全ページ: App Store へのリンク（`apps.apple.com`）が押されたら GA4 に `store_click` を送る。パラメータは `article_slug`・`placement`・`link_url`。`~/asc-insight` は記事ごとの App Store へのクリックをこのイベントで数える
- GA4 はイベントを数秒ためてから送り、ページが隠れたときは送るが、同じタブで別のページへ移ると送らずに捨てる（2026-11-07 に GA4 のリアルタイムで確かめた）。そこで iPhone・iPad 以外では App Store へのリンクを新しいタブで開き、元のページを残す（ポップアップが止められたら同じタブで移る）。iPhone・iPad は App Store アプリに切り替わってページが隠れるだけなので、リンクの動きは変えていない
- `sitemap.xml`: lastmod を記事の更新日に直す（トップと記事一覧はいちばん新しい記事の日付、ほかのページは git の最終コミット日）。aio-writer は全部を公開した日にしている
- IndexNow の鍵ファイル `c65a37c56704841a81632679afb7bb9d.txt` をルートに置いている（中身は鍵の文字列だけ）

## 他アプリとの比較記事（`articles/period-sharing-app-compare.html`）

aio-writer ではなく手で書いている。**公平な比較記事ではなくセールス用の LP**（2026-11-25 本人の指示）。WithCare の強み（広告なし・基本無料・気圧の共有・学会と公的機関の医療情報・ワンタップの反応など）を見せ、嘘は書かない。部品は `extra.css` の `.lp-*`、画像は `articles/img/`（App Store の画像）。

- 「基本無料」のすぐ下に、無料の範囲とふたりプランの料金を必ず書く
- 年額の「45%OFF」は月額×12 か月との比較（切り捨て。アプリの `PlanDiscount` と同じ）。実際に払う年 3,800 円と比べ方の注記を必ず添える。価格を変えたら計算し直す
- アドバイスの根拠は学会・公的機関の資料（アプリの `MedicalCitation.swift`）。「論文ベース」とは書かない
- 気圧は「ペアケアの公式の説明に記載がない」と書き、「できない」とは断定しない（ケアミーには気圧の表示がある）
- 他社の事実は、App Store と各社の公式ページで確かめたものだけを書き、記事の「調べ方と出典」に URL を並べる。確かめられない項目は「無い」ではなく「公式ページに記載なし」とする（比較広告の表示。景品表示法）
- 「運営元が作成している」の断りは消さない
- 価格や広告・トラッキングの表示は変わるので、直すときは出典を開き直し、確認日と `dateModified` を更新する
- 比較表は `extra.css` の `.doc-compare`。スマホでは 1 アプリ 1 枚のカードになる（`td` の `data-label` が項目名）
- `store_click` は WithCare（`id6807024261`）のリンクだけを数える

## 検索結果の見え方（SEO）

- トップ（`index.html`）はアプリの紹介ページ。`WebSite` の JSON-LD（name=WithCare）と `og:site_name` で、Google のサイト名を「WithCare」にしている（無いと親ドメインの「Process Craft AI」が出る）。
- ファビコンはアプリアイコン（`~/WithCare/.../AppIcon-1024.png`）から作った `favicon.ico`（16/32/48）・`icon-192.png`・`icon-512.png`・`apple-touch-icon.png`。全ページの `<head>` に入れている。記事は aio-writer の `iconTags()` が書き出す。

## 英語・ドイツ語・フランス語のページ（2026-11-09 から。フランス語は 2026-12-18 から）

欧州向けに、法務・サポートの 4 ページ（`privacy` `terms` `support` `community`）の英語版を `en/`、ドイツ語版を `de/`、フランス語版を `fr/` に置いている。
アプリは表示言語に合わせて開くページを変える（日本語は今までのページ、ドイツ語は `de/`、フランス語は `fr/`、それ以外は `en/`）。App Store の fr-FR の掲載情報は `fr/privacy.html` と `fr/terms.html` を指す。

- 英独仏のプライバシーポリシーは日本語版の訳に、GDPR で求められる項目（管理者、法的根拠〔健康・性生活のデータは Art. 9(2)(a) の明示的な同意〕、提供先、国外移転、保存期間、権利、監督機関への苦情）を足したもの。**日本語版を変えたら英独仏も同じ内容に直す**
- 監督機関は、独は「州のデータ保護機関」、仏は CNIL（苦情の窓口 https://www.cnil.fr/fr/adresser-une-plainte ）を名指ししている
- 緊急時の相談先は国ごと。独は TelefonSeelsorge など、仏は 3114（フランス）・0800 32 123（ベルギー）・143（スイス。通話料は電話会社によりかかるので「無料」とは書いていない）
- フランス語版は丁寧語（vous）で、記号まわりの空白は仏式（`:` の前と `« »` の内側は U+00A0、`; ? !` の前は U+202F）。手で直すときも崩さない
- フランス語版に出てくるアプリの画面名は、アプリのフランス語の表示（`~/WithCare/WithCare/Resources/Localizable.xcstrings` の `fr`）と同じ語にしている。アプリ側の訳を変えたらここも直す。
  ふたりプラン＝« Abonnement Duo »（文中は l’abonnement Duo、年額・月額は « Annuel » / « Mensuel »）、記録する人＝« Je note mon cycle »、見守る人＝« J’accompagne quelqu’un »、
  設定＝Réglages → Supprimer le compte、ヘルスケアへの書き出し＝« Ajouter les jours de règles à Santé »（Apple Santé）、通報・ブロック＝« Signaler » / « Bloquer cette personne »、
  記録＝entrée、ペア連携＝comptes reliés、通院記録＝notes de consultation、おりもの＝pertes blanches
- フランス語のプライバシーポリシーだけ、フランスの法律（loi Informatique et Libertés 第 85 条）にある「死後のデータの扱いを指示できる権利」を 7 章に 1 段落で書いている（案内だけで、こちらの義務は足していない）
- 最終更新日は中身が変わったときだけ動かす。訳語の直しだけなら動かさない。2026-12-18 にフランス語のプライバシーポリシーだけ第 85 条の段落を足したので、その最終更新日は 2026-12-18（ほかの言語と仏語の規約・ガイドラインは今までの日付のまま）
- EU・英国の代理人（Art. 27）は置いていない。置いたら英独仏のプライバシーポリシーの 1 章に書く
- 日本語の 4 ページは、ブラウザの第一言語が日本語でない人を `en/`（ドイツ語なら `de/`、フランス語なら `fr/`）へ移す（`<head>` の先頭のスクリプト。GA より前に置いているので、移す人には Cookie を置かない）。
  言語の切り替えで「日本語」を選ぶと `?lang=ja` が付き、その端末では以後移さない（localStorage の `wc-lang`）。検索エンジンのクローラーは移さない
- どのページにも言語の切り替えと `hreflang`（ja / en / de / fr、x-default は en）を入れている
- 英独仏のページには GA を入れていない（EU の Cookie の同意を取らずに済ませるため）。GA を入れるなら同意のバナーが要る

## 生理の理解度テスト（`/test/`、2026-11-24）

**2026-12-28 から、このページへは誘導しない**（「市場に出せるレベルではない」という本人の判断）。トップの枠と sitemap の行を消し、ページは `noindex` にした。すでに送られたリンクのためにページだけ残している。記事・トップ・SNS からリンクを張り直さない。

彼女が 1 画面目からそのまま彼氏に送る（LINE・X・コピー。ニックネームの入力は 2026-11-24 に外した。手本のリカイドは「その人についてのクイズ」なので名前が要るが、このテストは全員同じ設問なので要らない）。彼氏はホント／ウソの 10 問に答え、全問に答えたあとに答え合わせ（出典つき）をまとめて見て、結果を LINE で彼女に返す（途中で正解を見せない・易しい問題は 1〜2 問まで。2026-12-06 本人の指示で作り直した）。結果画面から App Store へ送る（`data-placement="test_result"`、彼女が開く側は `test_result_shared`）。

- 流れと見た目はリカイド（rikaido.me）、設問の出し方はソフィ・美的の生理クイズを手本にした。調査は `~/WithCare/docs/research/2026-11-24_shindan/ui-research.md`
- 設問を変えたら `test/app.js` の `VERSION` を上げる。結果のリンクに `&v=` が入り、版の違うリンクでは答え合わせを出さず「新しい問題で解く」を出す（11-24〜12-05 の結果のリンクは版なし）
- 設問・答え・出典・称号は `test/data.js`。事実は `~/WithCare/docs/research/2026-11-24_shindan/period-facts.md`（12-06 の追記が今の設問）で確かめたものだけを使う。設問を足す・直すときは出典を開いて確かめ、同じファイルに記録する
- 画面の動きは `test/app.js`、見た目は `test/test.css`。結果（`?r=` に 10 桁の 0/1、`&v=` に設問の版）は URL にだけ入り、サーバーには保存しない。`?c=1` は彼女から届いたリンクの印、`&me=1` は解いた本人の画面。`?from=` は名前入りだったころのリンクのために読めるようにしてある
- GA4 のイベント: `test_start`（`invited` 1=届いたリンクから）・`test_complete`（`score`）・`test_share`（`method` line/x/copy、`step` send/result）・`test_result_view`（彼女が結果を開いた）
- OGP 画像は `python3 tools/test_ogp.py` で作り直す（`test/ogp.png`）
- sitemap には aio-writer が `.html` を拾って自動で載せるが、`noindex` のページは載せない
