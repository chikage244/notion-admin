# Notion Certified Admin 学習アプリ

Notion Certified Admin 認定試験の対策用に作られた、ビルド不要のバニラ HTML/CSS/JS (ES Modules) 製オフライン学習 PWA です。クイズ・SRS ベースの弱点復習・フラッシュカード・タイマー付き模擬試験の4モードを備え、8つの出題ドメイン（共有と権限 / メンバーとゲスト / チームスペース / 認証とプロビジョニング / セキュリティと監査 / ワークスペース管理 / 連携とAPI / プランと請求）を横断して学習できます。外部依存やビルドステップは一切なく、静的ファイルをそのまま配信するだけで動作し、Service Worker によりオフラインでも全機能が使えます。

**公開URL**: https://chikage244.github.io/notion-admin/ （ホーム画面に追加するとアプリのように起動します）

表示は日本語主体（`questionJa`/`choicesJa`/`termJa` が主表示）+ 英語併記（`question`/`choices`/`term` が補助表示）です。

## 試験仕様（前提）

- **問題数**: 50問（シナリオ形式の4択）
- **合格ライン**: 80%（40/50問）
- **制限時間**: 90分 — **公式未公表の仮定値**です（`js/exam.js` の `DURATION_SEC` 1箇所に隔離）
- 2026年3月から日本語受験対応

試験のドメイン配分（各ドメインからの出題数）は公式非公開のため、以下は本アプリの**推定値**です。`js/data.js` の `DOMAINS` 配列の `examCount` を編集するだけで再調整できます。

| ドメイン (id) | 名称 | 想定問題プール数 | 模試内訳 |
|---|---|---|---|
| `sharing` | 共有と権限 | 45 | 9 |
| `members` | メンバーとゲスト | 35 | 7 |
| `teamspaces` | チームスペース | 35 | 7 |
| `identity` | 認証とプロビジョニング | 35 | 7 |
| `security` | セキュリティと監査 | 40 | 8 |
| `workspace` | ワークスペース管理 | 30 | 6 |
| `integrations` | 連携とAPI | 15 | 3 |
| `plans` | プランと請求 | 15 | 3 |

合計: 問題プール250問 / 模試50問。

試験情報は notion.com/help 2026-07 時点の内容を参考にしています。プラン階層（SAML SSOはBusiness以上、SCIM/監査ログ/組織レベル管理はEnterpriseのみ等）は変動しやすいため、学習の際は必ず公式ドキュメントで最新情報を確認してください。

## 機能

- **ホーム** (`#/`) — 復習due件数、ドメイン別正答率、直近の模試スコア、「今日の復習」への導線
- **学習** (`#/quiz`) — ドメインを絞り込んで1問ずつ即時採点+解説
- **復習** (`#/review`) — 6段階 Leitner SRS による弱点優先の復習キュー (10問セッション区切り)
- **カード** (`#/cards`) — 用語⇄定義のフラッシュカード (タップでめくる、知ってる/知らない)
- **模試** (`#/exam`) — 50問・90分（想定）のタイマー付き模擬試験 (フラグ・問題ジャンプ・途中リロード再開対応)、結果画面でドメイン別内訳と全問レビュー
- **履歴** (`#/history`) — 過去の模試結果一覧・詳細
- **設定** (`#/settings`) — テーマ切替、選択肢シャッフル、復習セッション件数、進捗のリセット/エクスポート/インポート
- **PWA** — ホーム画面インストール、オフライン動作、アップデート通知トースト

## ディレクトリ構成

```
notion-admin/
├── index.html            # アプリシェル、タブバー、SW登録、iOS用meta
├── manifest.webmanifest  # PWAマニフェスト
├── sw.js                 # Service Worker (cache-first, CACHE_VERSIONで管理)
├── 404.html              # GitHub Pages用SPAフォールバック
├── css/style.css         # 全スタイル (CSS変数、ダークモード、safe-area対応)
├── js/                   # ES Modules (app/router/store/data/util/srs/各画面)
├── data/                 # 問題JSON (ドメイン別) + flashcards.json
├── icons/                # icon.svg 原本 + 各サイズのラスタライズ済みPNG
├── scripts/validate.mjs  # コンテンツ・SWプリキャッシュの検証スクリプト
└── README.md
```

## データスキーマ

### 問題スキーマ (`data/questions-<domain>.json`)

```json
{
  "id": "sharing-001",
  "domain": "sharing",
  "difficulty": 2,
  "question": "English scenario question text",
  "questionJa": "日本語のシナリオ問題文（主表示）",
  "choices": ["Choice A", "Choice B", "Choice C", "Choice D"],
  "choicesJa": ["選択肢A", "選択肢B", "選択肢C", "選択肢D"],
  "answer": 1,
  "explanation": "日本語解説。正解の理由 + 各誤答がなぜ間違いかも書く",
  "tags": ["permissions"],
  "ref": "出典 (任意)"
}
```

- `id` は `{domain}-{連番3桁}` (例: `sharing-001`) で **一度割り当てたら変更しない** こと。SRS の学習状態はこの id をキーに保存されているため、変更すると学習履歴が失われます。
- `domain` は次のいずれか: `sharing` / `members` / `teamspaces` / `identity` / `security` / `workspace` / `integrations` / `plans`。ファイル名のドメインと一致させること。
- `choices`/`choicesJa` は必ず4つ、`answer` はその中の正解インデックス (0-3の整数、英語版・日本語版で共通のインデックス)。表示時にシャッフルされ、採点は元インデックスで行われます。
- `difficulty` は 1-3 の整数。
- **`questionJa`/`choicesJa` は必須**（このアプリは日本語主体表示のため、`scripts/validate.mjs` が常時検証します）。`question`/`choices`（英語）も必須で、副表示として使われます。
- `explanation` は日本語で正解根拠+誤答理由まで書く。

最終的な問題数の目標: sharing 45 / members 35 / teamspaces 35 / identity 35 / security 40 / workspace 30 / integrations 15 / plans 15（計250問）。

### フラッシュカードスキーマ (`data/flashcards.json`)

```json
{
  "id": "fc-sharing-004",
  "domain": "sharing",
  "term": "English term",
  "termJa": "日本語の用語（主表示）",
  "definition": "日本語の定義 (2-3文)",
  "tags": ["tag1"]
}
```

- `id` は `fc-{domain}-{連番3桁}`、こちらも一意である必要があります。
- **`termJa` は必須**（主表示）。`term`（英語）も必須で、副表示として使われます。
- 目標枚数: 80枚。

### 追加/編集後の検証

問題やカードを追加・編集したら、コミット前に必ず検証スクリプトを実行してください。

```bash
node scripts/validate.mjs          # スキーマ・ID一意性・SWプリキャッシュ整合を検証
node scripts/validate.mjs --full   # 上記に加え、最終目標の問題数/カード数も検証
```

`--full` は全250問+80カードが揃った状態でのみパスします (開発途中のシードデータでは意図的に失敗します)。

新しい JS/CSS/データファイルを追加した場合は `sw.js` の `PRECACHE_URLS` にも忘れずに追加してください。`validate.mjs` がファイルシステムとの整合性 (双方向) をチェックします。

## ローカルでの動作確認

```bash
python3 -m http.server 8124
# または .claude/launch.json の "preview" 設定を使って起動
```

`http://localhost:8124/` を開いて確認してください。Service Worker はオフラインキャッシュを行うため、コンテンツを更新した際はブラウザのハードリロード、またはアプリ内の更新通知トーストから反映してください。

## リリース手順

1. 問題/カード/コードを編集する
2. `node scripts/validate.mjs` (コンテンツが完成している場合は `--full` も) を実行してパスすることを確認する
3. **`sw.js` の `CACHE_VERSION` を1行バンプする** (例: `"notionadmin-v1"` → `"notionadmin-v2"`) — これを忘れるとユーザーは古いキャッシュのまま更新に気づけません
4. 変更をコミットする
5. `main` ブランチに push する — GitHub Pages が自動的に再デプロイします
6. 既にアプリを開いているユーザーには次回起動時に「新しいバージョンがあります」トーストが表示されます (模試中は自動更新を抑制し、模試終了後に表示されます)

## 技術的な制約・方針

- 依存ゼロ、ビルドステップなし。全ての `<script>`/`fetch`/アイコン参照は相対パス (`./...`)。
- 外部 CDN・フォント・API 呼び出しは一切なし (完全オフライン動作が要件)。
- ハッシュルーティング (`#/quiz` 等) を採用し、GitHub Pages のサブパスでのリロード404を回避。存在しないパスへの直接アクセスは `404.html` が `index.html` にハッシュを保持したままリダイレクトします。
- `localStorage` は `notionadmin.v1.` プレフィックス配下に `js/store.js` が一元管理します。
- 採点は素点+パーセント表示（例: `42 / 50 (84%)`）。1000点スケールは使用しません。
