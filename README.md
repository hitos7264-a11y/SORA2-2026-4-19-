# SORA2の終焉 — 2026年4月19日

> 6か月で消えたOpenAIの動画生成アプリが映し出した、AI産業の素顔。
> 本編13章・追補13章・用語30選・訂正ノート34項目を、スマホ完全特化のモダンUIに凝縮。

---

## プロジェクト概要

**タイトル**：SORA2の終焉  
**日付**：2026年4月19日  
**目的**：提供された4本のテキスト資料（本編・追補・用語集・訂正レポート）の内容を完全に吸収し、**訂正レポートの情報を最優先の真実**として反映した、スマホ完全特化のモダンUIウェブサイトを構築する。

### 設計方針

- **スマホ完全特化**：max-width 640px、48pxタップターゲット、safe-area-inset対応、固定下部ナビ
- **モダンダークUI**：obsidian base + crimson/cyan アクセント、グラスモーフィズム、グラデーション、Noto Serif JP × Noto Sans JP
- **訂正レポート最優先**：原稿中の誤った日付・数値・固有名詞は全て訂正後の値を採用。各章ページには該当箇所に「訂正ノート」ボックスを配置
- **画像不使用・進捗バー非導入**：ユーザー要件に完全準拠
- **ピュア静的サイト**：HTML/CSS/JSのみ、ライブラリCDNはGoogle Fontsのみ

---

## 完了済みの機能

### ✅ メインページ (`index.html`)
- ヒーローセクション（告別ツイート引用、KPI 8項目、タイムライン誘導CTA）
- 主要KPIグリッド（訂正済み数値のみ）：6か月 / 960万DL / 140万ドル支出 / 100万ドル/日 / 10億ドル / <1h通知 / 8,520億ドル評価額 / 140億ドル赤字
- 告別ツイートハイライトボックス
- 半年の完全タイムライン（28件、訂正済み）
- 本編13章カードグリッド
- 追補13章カードグリッド
- クイックリンクセクション（プロローグ／エピローグ／用語／訂正／参考資料）
- ドロワーメニュー（階層化）、固定下部ナビ
- スクロール時のフェードイン（IntersectionObserver）

### ✅ 本編 13章（`pages/main/`）
01. 爆発的な起ち上がり、そして不可解な失速
02. AI動画は「金を焼却する炉」である
03. 著作権の壁、そして日本という特異点
04. 10億ドルが一夜にして蒸発した瞬間
05. OpenAI内部の権力シフトと「スーパーアプリ」
06. 動画生成AI市場の覇権、Googleと中国勢の完勝
07. 「AIスロップ」という公共財の汚染
08. Soraの墓標の上に建つ「物理経済を自動化する」旗
09. Sora停止が告げる「AI産業、より厳しい季節」への入り口
10. AIベンダーリスクという、新しい経営語彙
11. ユーザー体験と「友達の顔」という逆説
12. 日本の「オプトイン外交」が勝ち取ったもの
13. IPO前の身じまい、すなわち「大人になるAI」

### ✅ 追補 13章（`pages/appendix/`）
A01. Sam Altmanの「Terrible」、その夜の電話線  
A02. ピーク100万→50万未満：WSJが暴いた「沈没のS字曲線」  
A03. Diffusion Transformerという「重力」、そしてClaude Codeに食われた台所  
A04. ジブリ・バンダイ・スクエニ、そして9月1日に動いた中国  
A05. ビル・ピーブルズの最後のツイート、そしてPrismの灯が消えた金曜日  
A06. Wan 2.6・Vidu・Hedra：Soraが消えた市場で開いた数々の扉  
A07. 「玄関の蛇」、「投票箱の偽手」、首を絞められる女性たち  
A08. 「Spud」、世界モデルが芋の皮の下から芽吹く  
A09. NO FAKES / EU AI Act / 中国ラベリングの三段重ね  
A10. Cameo社の二度の勝利：商標訴訟と「Cameo」名称の差止  
A11. クランストン、バーニス・キング、ゼルダ、カーリン遺族 ―抗議の鎖  
A12. Public Citizenの「撤回要求書」、4月14日付封書の重み  
A13. Anthropic「Mythos」流出事件 ― ライバルもまた『大人になれていない』

### ✅ プロローグ・エピローグ
- `pages/prologue.html`：「さよならSora」、たった6か月の饗宴
- `pages/epilogue.html`：Soraが消えて、見えてきた風景

### ✅ 特集ページ
- `pages/terms.html`：必須専門用語30選（カテゴリフィルタ / 検索 / アコーディオン展開）
- `pages/errata.html`：訂正ノート34項目（ステータスフィルタ付き、誤り/要注意/正確のサマリー）
- `pages/sources.html`：参考資料・一次ソース一覧（カテゴリ別、外部リンク）

---

## 機能別URI（パスと主要パラメータ）

| パス | 機能 |
|---|---|
| `index.html` | メインランディング |
| `index.html#timeline` | 半年のタイムライン |
| `index.html#main-chapters` | 本編13章リスト |
| `index.html#appendix-chapters` | 追補13章リスト |
| `pages/prologue.html` | プロローグ |
| `pages/epilogue.html` | エピローグ |
| `pages/main/XX-slug.html` | 本編各章 (01〜13) |
| `pages/appendix/aXX-slug.html` | 追補各章 (a01〜a13) |
| `pages/terms.html` | 用語30選（フィルタ / 検索対応） |
| `pages/errata.html` | 訂正ノート（status=wrong/caution/correct/all でフィルタ） |
| `pages/sources.html` | 参考資料・一次ソース一覧 |

---

## 訂正レポート反映ポリシー（本サイトの"真実"）

訂正レポート（`source/errata.txt`）に基づき、以下を最優先の真実として採用：

| 項目 | 原稿記述 | 訂正後（本サイト採用） |
|---|---|---|
| Android版リリース | 2025年10月（翌月） | **2025年11月4日** |
| App Store首位 | 2025年12月 | **2025年10月3日（ローンチ4日後）** |
| 推論コスト | 1日1,500万ドル | **約100万ドル/日 (WSJ)** |
| SAG-AFTRA合意日 | 10月21日 | **米国時間10月20日** |
| MPA当事者扱い | 共同声明に並列 | **当事者はSAG-AFTRA+CAA+UTA+WME+Cranston** |
| Veo 3.1シェア | 94〜96% | **約96%（Genra.aiの96.4%単一値）** |
| Anthropic企業シェア | 約4分の1 | **37%で首位 (Menlo/Ramp)、新規案件73%** |
| Seedance 2.0 Elo | 首位 | **2026年3月時点でHappyHorse-1.0が首位、Seedance 2.0は2位** |
| Oracleデータセンター | 取り下げた | **複数報道、ただしOracleは公式否定（両論併記）** |
| Character.AI開始日 | 2025年11月 | **2025年11月24日開始〜11月25日撤廃** |
| ChatGPT比倍率 | 約1,400倍 | **約1,350倍（厳密計算）** |

---

## データモデル・構造

### `js/data.js` - 全データ集約モジュール
```
window.SORA_DATA = {
  meta: {...},           // メタデータ
  kpis: [...],           // KPIカード (8項目)
  timeline: [...],       // タイムライン (28項目)
  mainChapters: [...],   // 本編13章のメタ
  appendixChapters: [...], // 追補13章のメタ
  errata: [...],         // 訂正ノート (34項目)
  terms: [...],          // 用語 (30項目)
}
```

### ファイル構造
```
├── index.html
├── README.md
├── css/
│   ├── design-system.css  (デザイントークン・リセット・ユーティリティ)
│   └── components.css     (ヘッダー/ドロワー/ヒーロー/章カード/他)
├── js/
│   ├── data.js            (全データ集約)
│   ├── app.js             (トップページ用)
│   └── chapter-renderer.js (章ページ共通)
├── pages/
│   ├── prologue.html
│   ├── epilogue.html
│   ├── terms.html
│   ├── errata.html
│   ├── sources.html
│   ├── main/
│   │   ├── 01-meteoric-rise.html
│   │   ├── 02-gpu-incinerator.html
│   │   ├── ... (全13章)
│   │   └── 13-growing-up.html
│   └── appendix/
│       ├── a01-terrible-call.html
│       ├── a02-sinking-curve.html
│       ├── ... (全13章)
│       └── a13-anthropic-mythos-leak.html
└── source/ (元テキストアーカイブ)
    ├── main.txt
    ├── appendix.txt
    ├── terms.txt
    └── errata.txt
```

### ストレージサービス
- **使用なし**：全て静的ファイル。RESTful Table API等の外部データストアは不使用。
- **全データは `js/data.js` 内のJavaScriptオブジェクトに集約**

---

## デザインシステム要点

### カラーパレット
- **Background**: `#05060a` (void) → `#141724` (surface)
- **Accent (Primary)**: `#ff3d5a` (crimson) — Sora 2の"赤信号"を象徴
- **Accent (Info)**: `#4fd9ff` (cyan), `#9f7bff` (violet)
- **Status**: correct `#4ade80` / caution `#ffb547` / wrong `#ff3d5a`

### タイポグラフィ
- **Serif (見出し/引用)**: Noto Serif JP — 哀愁・格調
- **Sans (本文)**: Noto Sans JP — 可読性
- **Mono (数値/メタ)**: JetBrains Mono — テクニカル

### 主要コンポーネント
- `app-header` (sticky, blur backdrop)
- `drawer` (右側スライドイン、階層化メニュー)
- `bottom-nav` (固定5項目、HOME/年表/本編/用語/訂正)
- `kpi-card` (グラデーション上部ライン)
- `timeline` (縦線 + グロードット、milestone強調)
- `chapter-card` (アフォーダンス矢印、アクティブ時crimson)
- `fact-box` (info/correction/critical 3バリアント) — 訂正ノート表示用
- `quote` / `pullquote` / `highlight-box` — 引用・強調
- `term-item` (アコーディオン展開、カテゴリフィルタ、全文検索)
- `errata-item` (status別左ボーダー、フィルタ切替)

---

## 実装済みインタラクション

- **ドロワーメニュー**：タップでスライドイン、backdropタップで閉じる
- **スクロール連動フェードイン**：IntersectionObserver (`.reveal`)
- **用語集**：カテゴリタブ (ALL/技術/経済/戦略/社会) + 全文検索 + アコーディオン
- **訂正ノート**：status別フィルタ (ALL/誤り/要注意/正確) + サマリーカード
- **章間ナビ**：prev/next カードで前後章へ
- **safe-area-inset**：iPhoneノッチ・ホームバー対応

---

## 未実装 / 将来の拡張候補

- [ ] 検索機能のグローバル化（全章本文検索）
- [ ] 章ページのオフライン対応（Service Worker）
- [ ] PWA化（manifest.json、インストール対応）
- [ ] 追補終章「六つの問い」の独立ページ化（現状は追補13に内包）
- [ ] ダーク/ライトテーマ切替（現在ダークのみ）
- [ ] SNSシェア用OGP画像（画像不使用要件のため現在無し）
- [ ] 多言語対応（英訳）

---

## 技術スタック

| 領域 | 技術 |
|---|---|
| マークアップ | HTML5 (semantic) |
| スタイル | Pure CSS (CSS Custom Properties, Grid, Flexbox) |
| スクリプト | Vanilla JavaScript (ES6+) |
| フォント | Google Fonts (Noto Sans JP, Noto Serif JP, JetBrains Mono) |
| 外部ライブラリ | なし（CDN依存は Google Fonts のみ） |

---

## デプロイ

公開するには、**Publish タブ** を使用してワンクリックで配信できます。本プロジェクトは完全な静的サイトのため、いかなる静的ホスティング（Vercel / Netlify / GitHub Pages等）でも動作します。

---

## 制作メタ

**制作日**：2026年4月19日  
**元資料**：本編（41KB）・追補（31KB）・用語30選（11KB）・訂正レポート（25KB）の計4ファイル  
**総ページ数**：**33ページ**（トップ + プロローグ + エピローグ + 本編13 + 追補13 + 用語 + 訂正 + 参考資料 + 各種）  
**ファクトチェック方針**：訂正レポートの一次ソース照合結果を最優先の真実として全面採用
