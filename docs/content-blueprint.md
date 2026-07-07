# Notion認定管理者(Certified Admin)試験 コンテンツブループリント

Phase 0 成果物。8体の設問作成エージェント・ファクトチェックエージェントが共通参照する一次資料。
最終更新: 2026-07-07 (JST基準)

---

## 1. 検証済み参照URL一覧

| # | トピック | URL | 内容概要 | 検証状態 |
|---|---|---|---|---|
| 1 | 共有と権限 | https://www.notion.com/help/sharing-and-permissions | 権限レベル6種、継承ルール、ゲスト共有、DB行レベル権限 | ✅検証済み |
| 2 | メンバー/ゲスト管理 | https://www.notion.com/help/add-members-admins-guests-and-groups | ロール定義、追加方法、ゲスト→メンバー変換、一時メンバー | ✅検証済み |
| 3 | チームスペース概要 | https://www.notion.com/help/intro-to-teamspaces | open/closed/private、デフォルトTS、オーナー/メンバー権限 | ✅検証済み |
| 4 | SAML SSO設定 | https://www.notion.com/help/saml-sso-configuration | Business/Enterprise対応、設定手順、enforcement、JIT | ✅検証済み |
| 5 | SCIMプロビジョニング | https://www.notion.com/help/provision-users-and-groups-with-scim | ※元スラッグ `provision-users-with-scim` は404。正しくは末尾 `-and-groups-` を含む。Enterprise限定、対応IdP | ✅検証済み(スラッグ修正) |
| 6 | ドメイン管理 | https://www.notion.com/help/domain-management | Enterprise限定、ドメイン確認手順、ワークスペース統合/claim | ✅検証済み |
| 7 | 監査ログ | https://www.notion.com/help/audit-log | Enterprise限定、6カテゴリのイベント、365日保持、CSV輸出 | ✅検証済み |
| 8 | ワークスペース分析 | https://www.notion.com/help/workspace-analytics | Enterprise限定、Members/Content/AI/Searchタブ | ✅検証済み |
| 9 | エンタープライズ管理 | https://www.notion.com/help/enterprise-admins | Organization Owner/Workspace Owner/Membership Adminの権限差 | ✅検証済み |
| 10 | ワークスペース設定 | https://www.notion.com/help/workspace-settings | 一般設定、エクスポート、セキュリティ設定のプラン別可否 | ✅検証済み |
| 11 | ワークスペースの人物と役割 | https://www.notion.com/help/whos-who-in-a-workspace | Member/Restricted Member(Enterprise)/Guest/Owner/Membership Admin/Temporary Member | ✅検証済み |
| 12 | 組織レベルの管理 | https://www.notion.com/help/organization-level-controls | Enterprise限定、Bulk apply、Security/Data & Compliance/Analytics/Peopleタブ | ✅検証済み |
| 13 | 料金プラン比較 | https://www.notion.com/pricing | Free/Plus/Business/Enterpriseの機能マトリクス全体 | ✅検証済み |
| 14 | チームスペースへのアクセス付与ガイド | https://www.notion.com/help/guides/grant-access-teamspaces | グループ+チームスペースの併用設計、権限優先順位 | ✅検証済み |
| 15 | Enterprise向けクイックスタートガイド | https://www.notion.com/help/guides/the-ultimate-quickstart-guide-to-notion-for-enterprise | SSO/SCIM設定順序、ロールアウトのベストプラクティス | ✅検証済み |
| 16 | 連携(コネクション)の追加・管理 | https://www.notion.com/help/add-and-manage-connections-with-the-api | 統合承認フロー、Enterprise限定の承認制御、トークン管理 | ✅検証済み |
| 17 | Business vs Enterprise比較ガイド | https://www.notion.com/help/guides/is-notions-business-or-enterprise-plan-right-for-you | ―（HTTP 500で本文取得不可） | ⚠取得失敗（プランマトリクスは#13の一次情報で代替済み） |

**検証時の注記:**
- `notion.com/help/provision-users-with-scim` は404。正しいスラッグは `provision-users-and-groups-with-scim`。設問・解説で旧URLを引用しないこと。
- `notion.com/help/is-notions-business-or-enterprise-plan-right-for-you` はWebFetchでHTTP 500だったため本文未取得。ただしBusiness/Enterprise差異は pricing ページ(#13)と enterprise-admins(#9)/organization-level-controls(#12) の一次情報で裏付け済みなので、内容面の欠落はない。
- 設問・解説で参照URLを書く際は、**必ずこの表の「検証済み」列にあるURLのみ**を使用すること。

---

## 2. プラン階層マトリクス (Plan-tier feature matrix)

**最重要セクション。曖昧な場合は必ず ⚠要確認 と明記し、断定しないこと。**

凡例: ✗ = 提供なし / ✓(プラン名) = そのプラン以上で提供

| 機能 | Free | Plus | Business | Enterprise | 出典 |
|---|---|---|---|---|---|
| SAML SSO | ✗ | ✗ | ✓ (Business〜) | ✓ | pricing, saml-sso-configuration |
| SCIMプロビジョニング | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing, provision-users-and-groups-with-scim |
| ドメイン確認(SAML用の基本確認) | ✗ | ✗ | ✓ (Business〜、SAML設定目的) | ✓ | saml-sso-configuration, pricing("Domain Verification") |
| ドメイン管理(組織レベル・ワークスペース統合/claim等の高度な機能) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | domain-management, pricing("Domain Management") |
| 管理対象ユーザー(Managed Users)ダッシュボード | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing |
| 監査ログ(Audit Log) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | audit-log, pricing |
| ワークスペース分析 — 基本(ページ閲覧analytics) | ✓ | ✓ | ✓ | ✓ | workspace-settings("Analytics"トグル), pricing("Basic Page Analytics") |
| ワークスペース分析 — 高度(Advanced Page Analytics) | ✗ | ✗ | ✓ | ✓ | pricing |
| ワークスペース分析 — Workspace Analytics(Members/Content/AI/Searchタブ全体) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | workspace-analytics, pricing |
| 組織レベルの管理(Organization-level controls, Bulk apply等) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | organization-level-controls |
| チームスペース — Open/Closed | ✓ | ✓ | ✓ | ✓ | intro-to-teamspaces, pricing |
| チームスペース — Private(非公開) | ✗ | ✗ | ✓ | ✓ (Business〜) | intro-to-teamspaces, pricing |
| デフォルトチームスペース | ✓ | ✓ | ✓ | ✓ | intro-to-teamspaces |
| チームスペースのセキュリティ設定(公開・フォーム・エクスポート・ゲスト制限) | ✗ | ✗ | ⚠要確認(intro-to-teamspacesは"Enterpriseのみ"と明記/一部Business記述あり) | ✓ | intro-to-teamspaces |
| ゲスト数上限 | 10人 | 無制限 | 無制限 | 無制限 | pricing("External Guest Limit") |
| 権限グループ(Groups) | ✗ | ✗ | ✓ | ✓ | pricing("Permission Groups") |
| 高度なチームスペース権限/粒度の高いDB権限 | ✗ | ✗ | ✓ | ✓ | pricing |
| 粒度の高い管理者ロール(Membership Admin等) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing("Granular Admin Roles"), enterprise-admins, whos-who-in-a-workspace |
| Restricted Member(制限付きメンバー) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | whos-who-in-a-workspace |
| エクスポート — HTML/Markdown/CSV | ✓ | ✓ | ✓ | ✓ | pricing, workspace-settings |
| エクスポート — PDF | ✗ | ✓ | ✓ | ✓ | pricing |
| エクスポート — ワークスペース全体PDF・メンバーCSV輸出 | ✗ | ✗ | ✓ | ✓ | workspace-settings("Business & Enterprise Plans") |
| セキュリティ設定 — 公開サイト/フォーム/公開リンクの無効化 | ✗ | ✗ | ⚠要確認 | ✓ | workspace-settings, organization-level-controls(“Enterprise workspace owners can disable…”) |
| セキュリティ設定 — エクスポート無効化 | ✗ | ✗ | ⚠要確認 | ✓ (Enterpriseのみと明記) | workspace-settings("Enterprise Plans Only: Disable member export capabilities") |
| セキュリティ設定 — ゲスト招待の制限/承認制 | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | workspace-settings, add-members-admins-guests-and-groups |
| ページ履歴(バージョン履歴)保持期間 | 7日間 | 30日間 | 90日間 | 無制限 | pricing("Page History") |
| セキュリティ&コンプライアンス連携(DLP, SIEM等) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing |
| 連携(インテグレーション)承認制御・ページ単位アクセス制限 | ✗ | ✗ | ⚠要確認(一般追加は全プラン可能、承認制御はEnterprise限定と記載あり) | ✓ (承認リスト化・オーナー限定化はEnterpriseのみ) | add-and-manage-connections-with-the-api |
| Webhooks | ✗ | ✓ | ✓ | ✓ | pricing |
| データベース連携(Database Syncs) | ✗ | ✗ | ✓ | ✓ | pricing |
| コンテンツ検索(管理者による全社検索/Admin Content Search) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing, organization-level-controls("Data & Compliance"タブ) |
| 2段階認証(2-Step Verification) | ✓ | ✓ | ✓ | ✓ | pricing |
| Notion AI / Enterprise Search / Notion Agent | 試用版のみ | 試用版のみ | ✓ | ✓ | pricing |
| AIデータ保持(LLM) | 30日 | 30日 | 30日 | ゼロ保持 | pricing |
| カスタム/長期データ保持設定 | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing("Custom Data Retention Settings") |
| ワークスペース統合(組織化・複数ワークスペース統括) | ✗ | ✗ | ✗ | ✓ (Enterpriseのみ) | pricing("Workspace Consolidation"), enterprise-admins |

### ⚠要確認 項目の扱い方（設問作成者・ファクトチェッカー向け注意）

1. **「チームスペースのセキュリティ設定」の下限プラン**: `intro-to-teamspaces` の要約では「advanced security settings（sites/forms/public links/guests/exportsの無効化）はBusiness and Enterpriseのみ」と読める記述があった一方、`workspace-settings` は同種の設定を「Enterprise Plans Only」と明記していた。**この矛盾は未解決。設問では「チームスペース単位の公開・エクスポート・ゲスト制限はEnterpriseプランの機能」という保守的な前提で出題し、Business限定を断定する設問は作らないこと。** 出題する場合は "Enterprise" を正解とし、Businessを不正解の紛らわしい選択肢として使うのが安全。
2. **連携(インテグレーション)の承認制御**: 基本的な接続の追加・削除は全プランのメンバー/オーナーが可能。「承認済みリストへの制限」「ページ単位で誰が接続/切断できるかの制御」はEnterprise限定と明記されている。Businessでの細かい挙動は要確認。
3. 上記2点以外はいずれも一次情報(help記事またはpricing表)で明記された内容であり、確度は高い。

---

## 3. ドメイン別サブトピック設計

難易度配分の全体目標: **難易度1: 30% / 難易度2: 45% / 難易度3: 25%**（各ドメイン内でこの比率に近づけること。小ドメインでは四捨五入により多少のずれを許容）

### 3.1 sharing 共有と権限 — 45問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| 権限レベル6種の定義と違い（フルアクセス/編集可能/編集可能(内容のみ)/作成可能/コメント可能/読み取り専用） | 10問 | 4/4/2 | sharing-and-permissions |
| 権限の継承ルール（親ページ→子ページ、最も広い権限が優先される原則） | 8問 | 2/4/2 | sharing-and-permissions |
| ページ単位 vs チームスペース単位 vs ワークスペース単位の共有の違い | 8問 | 2/4/2 | sharing-and-permissions, grant-access-teamspaces |
| Web公開（Notion Sites/フォーム/公開リンク、リンク有効期限） | 6問 | 3/2/1 | sharing-and-permissions, organization-level-controls |
| ゲスト共有ルール（ページ単位のみ、招待方法、上限） | 7問 | 2/3/2 | sharing-and-permissions, add-members-admins-guests-and-groups |
| データベース行レベル権限（Business/Enterprise、person property基準） | 6問 | 1/3/2 | sharing-and-permissions |

合計: 45問（4/4/2+2/4/2+2/4/2+3/2/1+2/3/2+1/3/2 = 14/20/11 ≈ 31%/44%/24%、目標比率に近似）

### 3.2 members メンバーとゲスト — 35問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| ロール定義（Workspace Owner / Membership Admin / Member / Restricted Member / Guest） | 10問 | 4/4/2 | whos-who-in-a-workspace, enterprise-admins |
| メンバーの追加方法（メール招待、招待リンク、許可済みドメイン、SCIM） | 7問 | 3/3/1 | add-members-admins-guests-and-groups |
| グループとグループベースアクセス | 6問 | 2/3/1 | add-members-admins-guests-and-groups, grant-access-teamspaces |
| ゲスト→メンバー変換、一時メンバー(Temporary Member) | 6問 | 2/3/1 | add-members-admins-guests-and-groups, whos-who-in-a-workspace |
| メンバー/ゲストの削除とその影響（30日間の再参加猶予等） | 6問 | 1/3/2 | add-members-admins-guests-and-groups |

合計: 35問（10/16/7 ≈ 29%/46%/20%）

### 3.3 teamspaces チームスペース — 35問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| Open / Closed / Private の違いと可視性 | 10問 | 3/5/2 | intro-to-teamspaces |
| デフォルトチームスペースの仕組みと推奨数(3つ以内) | 6問 | 2/3/1 | intro-to-teamspaces |
| チームスペースオーナー vs メンバーの権限差 | 6問 | 2/3/1 | intro-to-teamspaces, grant-access-teamspaces |
| チームスペース設定カテゴリ（General/Members/Permissions/Security） | 6問 | 2/3/1 | intro-to-teamspaces |
| チームスペースのセキュリティ制限（公開/ゲスト/エクスポート無効化） | 4問 | 1/2/1 | intro-to-teamspaces（⚠プラン下限は要確認、第2章参照） |
| ページの移動（Move to）と権限への影響 | 3問 | 1/1/1 | intro-to-teamspaces, sharing-and-permissions |

合計: 35問（11/17/7 ≈ 31%/49%/20%）

### 3.4 identity 認証とプロビジョニング — 35問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| SAML SSO設定手順（Business/Enterpriseでの設定画面の違い） | 8問 | 3/3/2 | saml-sso-configuration |
| SAML SSO enforcement（強制ログアウト、bypassアクセス） | 6問 | 1/3/2 | saml-sso-configuration |
| JITプロビジョニングと許可済みドメインの関係 | 5問 | 2/2/1 | saml-sso-configuration, the-ultimate-quickstart-guide-to-notion-for-enterprise |
| SCIMプロビジョニング（できること、対応IdP、Enterprise限定） | 8問 | 2/4/2 | provision-users-and-groups-with-scim |
| ドメイン管理・確認（手順、待機期間、claim機能） | 6問 | 2/2/2 | domain-management |
| Managed Users（管理対象ユーザー）の概念 | 2問 | 1/1/0 | domain-management, pricing |

合計: 35問（11/15/9 ≈ 31%/43%/26%）

### 3.5 security セキュリティと監査 — 40問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| 監査ログのイベントカテゴリ6種と記録内容 | 10問 | 3/5/2 | audit-log |
| 監査ログのフィルタリング・保持期間・CSVエクスポート | 6問 | 2/3/1 | audit-log |
| 監査ログが記録しない/できないこと（ひっかけの宝庫） | 6問 | 1/3/2 | audit-log |
| ワークスペース分析（Members/Content/AI/Searchタブ、ロール別閲覧範囲） | 8問 | 3/3/2 | workspace-analytics |
| 組織レベルの管理（Bulk apply、5タブ構成） | 6問 | 2/3/1 | organization-level-controls |
| セキュリティ設定（公開無効化、エクスポート無効化、ゲスト制限） | 3問 | 1/1/1 | workspace-settings |
| コンプライアンス/管理者コンテンツ検索 | 1問 | 0/1/0 | organization-level-controls, pricing |

合計: 40問（12/19/9 ≈ 30%/48%/22%）

### 3.6 workspace ワークスペース管理 — 30問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| ワークスペース設定の全体構成（General/セキュリティ/許可ドメイン） | 8問 | 3/4/1 | workspace-settings |
| 階層構造（組織 > ワークスペース > チームスペース > ページ） | 6問 | 2/3/1 | organization-level-controls, enterprise-admins |
| エクスポート機能とプラン差（HTML/MD/CSV全プラン、PDF Plus〜、全体PDF Business/Enterprise〜） | 8問 | 2/4/2 | workspace-settings, pricing |
| メンテナンス・ガバナンスのベストプラクティス（オーナー数を絞る、IdP管理グループの活用等） | 8問 | 2/4/2 | the-ultimate-quickstart-guide-to-notion-for-enterprise |

合計: 30問（9/15/6 = 30%/50%/20%）

### 3.7 integrations 連携とAPI — 15問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| 統合の承認・制限の仕組み（誰が接続・切断できるか） | 6問 | 2/3/1 | add-and-manage-connections-with-the-api |
| Enterprise限定の承認済みリスト化・オーナー限定化 | 4問 | 1/2/1 | add-and-manage-connections-with-the-api |
| APIトークン・スコープの基本 | 3問 | 2/1/0 | add-and-manage-connections-with-the-api |
| Webhooks（プラン差、用途） | 2問 | 1/1/0 | pricing, add-and-manage-connections-with-the-api |

合計: 15問（6/7/2 = 40%/47%/13%、小ドメインのため難易度3をやや抑制）

### 3.8 plans プランと請求 — 15問

| サブトピック | 問題数 | 難易度配分目安 (1/2/3) | 出典 |
|---|---|---|---|
| Free/Plus/Business/Enterpriseの主要機能差（SSO/SCIM/監査ログ/分析等） | 8問 | 3/4/1 | pricing |
| ゲスト数上限・ページ履歴保持期間などプラン別数値 | 4問 | 2/2/0 | pricing |
| 請求・シート課金の仕組み（メンバー課金、一時メンバーは課金対象外） | 3問 | 1/1/1 | add-members-admins-guests-and-groups, pricing |

合計: 15問（6/7/2 = 40%/47%/13%）

### 全体合計チェック
45 + 35 + 35 + 35 + 40 + 30 + 15 + 15 = **250問**（指定の domain 合計と一致）

---

## 4. 設問スタイルガイド

### 4.1 基本フォーマット

- **シナリオベース4択形式**。本文冒頭は必ず状況設定から始める。
  - 日本語例: 「あなたは〇〇社のワークスペース管理者です。営業チームのチームスペースに外部のフリーランサーをゲストとして招待したいのですが、〇〇という制約があります。どうすべきですか？」
  - 英語原文を先に作成し、その後に日本語訳を作る（下記4.2参照）。
- 選択肢は4つ。正解は1つのみ。
- 選択肢の順序はランダム化前提でよいが、"すべて上記" "該当なし" のような選択肢は使わない。

### 4.2 バイリンガル要件

- **英語原文を先に作成**（試験本番が英語ベースであるため）。
- その後、日本語訳を用意する。日本語訳は直訳ではなく、日本語話者が読んで自然な業務シナリオになるよう調整可（固有名詞・UI文言は公式日本語UIの表記に合わせる。例: "Full access"→"フルアクセス"、"Can edit"→"編集可能"、"Can comment"→"コメント可能"、"Can view"→"閲覧可能"）。
- 出力データ構造は**アプリの実スキーマに厳密に従うこと**（validate.mjs で検証される）:
  ```json
  {
    "id": "sharing-001",            // {domain}-{3桁連番}、不変
    "domain": "sharing",            // sharing/members/teamspaces/identity/security/workspace/integrations/plans
    "difficulty": 2,                 // 1-3 の整数
    "question": "English scenario…", // 英語原文
    "questionJa": "日本語シナリオ…",  // 日本語訳（必須）
    "choices": ["A", "B", "C", "D"], // 英語選択肢4つ
    "choicesJa": ["…", "…", "…", "…"], // 日本語選択肢4つ（必須）
    "answer": 1,                     // 正解インデックス 0-3（シャッフル前）
    "explanation": "日本語解説…",     // 日本語のみ。4.4のフォーマットに従う
    "tags": ["permission-levels", "business-plus"],
    "ref": "sharing-and-permissions" // 第1章のスラッグのみ
  }
  ```
- `explanation` は日本語のみ（英語版フィールドは存在しない）。

### 4.3 ディストラクター(誤答選択肢)設計ルール

1. **もっともらしいが一意に誤りであること。** 「一部の条件では正しい」ような"条件付き正解"は禁止。誤答は必ずどの条件下でも明確に誤りでなければならない。
2. 誤答の誤りパターンは以下のいずれかに分類できるよう設計する（解説執筆時にこの分類を明記する）:
   - **プラン違い**（例: その機能はEnterpriseのみなのにBusinessと答えさせる）
   - **ロール違い**（例: Membership AdminにはできないことをWorkspace Ownerならできると誤認させる）
   - **スコープ違い**（例: ページ単位の設定をチームスペース単位・組織単位と混同させる）
   - **類似機能の混同**（例: SAML SSOとSCIMの役割を入れ替える、監査ログとワークスペース分析を混同する）
3. 4択のうち最低1つは「一見正解に見えるが実際には別の設定/別のロールの話」という強い紛らわしさを持たせる（ただし4.3-1のルールに違反しない範囲で）。
4. 数値（保持期間、ゲスト上限、猶予日数等）を問う設問では、他の近い数値をディストラクターに使う（例: 7日/30日/90日/365日を混在させる）。ただし正確な出典なしに数値を創作しない。

### 4.4 解説フォーマット

各設問の解説は必ず以下の構成にする（英日both）:

```
正解根拠: [なぜその選択肢が正しいかを1次情報に基づいて説明]
誤答A(不正解)が誤りの理由: [分類ラベル + 具体的理由]
誤答B(不正解)が誤りの理由: [分類ラベル + 具体的理由]
誤答C(不正解)が誤りの理由: [分類ラベル + 具体的理由]
出典: [ref_slugと、可能ならセクション名]
```

### 4.5 タグ規約

- ドメインタグ: `sharing` / `members` / `teamspaces` / `identity` / `security` / `workspace` / `integrations` / `plans`
- プラン階層タグ（必須。第2章のマトリクスに基づいて機械的に付与できるようにする）:
  - `free-tier`（Freeで利用可能な内容を扱う設問）
  - `plus-tier`（Plusで新規に利用可能になる内容）
  - `business-plus`（Business以上で利用可能。Business "以上"を意味し、Enterpriseでも当然利用可能）
  - `enterprise-only`（Enterprise限定機能を扱う設問）
- 難易度タグ: `difficulty-1` / `difficulty-2` / `difficulty-3`
- 不確実タグ: `needs-verification`（第2章で⚠要確認とされた事実に依拠する設問には必ず付与し、ファクトチェックエージェントが優先レビューできるようにする）

---

## 5. 頻出ひっかけポイント集

設問作成者は以下の"よくある誤解・混同"を積極的に出題に組み込むこと。特に難易度2〜3の設問のディストラクター設計に活用する。

1. **権限継承の例外**: 親ページの権限があっても、サブページ個別に権限が絞られていれば継承されない場合がある一方、"最も広いアクセスレベルが優先される"原則もあるため、「ワークスペース全体アクセス権を持つ人は、ページ個別の制限があっても閲覧できてしまう」という一見矛盾する挙動を混同させる問題が作れる。（出典: sharing-and-permissions）

2. **Open vs Closed チームスペースの可視性の違い**: Openは「誰でも参加・閲覧可能」。Closedは「存在は誰にでも見えるが、参加は招待制」。「Closedは存在自体が非表示になる」という誤解はPrivateの説明と混同したもの。Privateのみが「追加されていない人には見えない」。（出典: intro-to-teamspaces）

3. **Membership Adminにできないこと**: メンバーの追加・削除やグループ管理はできるが、ワークスペースオーナーやメンバーシップ管理者自体を任命することはできず、ワークスペース設定全般の変更権限もない。「Membership AdminはWorkspace Ownerを追加できる」という誤りの選択肢は頻出パターンにすべき。（出典: enterprise-admins, whos-who-in-a-workspace）

4. **SCIM vs SAML SSOの責任範囲の違い**: SAML SSOは「認証(誰がログインできるか)」を扱い、SCIMは「プロビジョニング(誰がユーザーとして自動作成・削除・更新されるか)」を扱う。SCIMはSAMLと同じドメイン確認を前提とするため「SCIMを使えばSAMLなしでも自動プロビジョニングできる」という誤解はひっかけとして有効。また「SCIMはゲストアカウントも管理できる」は誤り（ゲストはSCIM対象外）。（出典: provision-users-and-groups-with-scim, saml-sso-configuration）

5. **監査ログが記録しないこと**: 監査ログはEnterprise限定で、契約更新（Enterpriseへのアップグレード）日以降のイベントのみ記録し、それ以前の履歴は遡って記録されない。また直近2時間のデータはエクスポートに反映されないタイムラグがある。「監査ログは全期間のワークスペース履歴をすべて遡って記録する」という選択肢は誤り。（出典: audit-log）

6. **ゲスト vs メンバー(通常)vs Restricted Memberの能力差**: ゲストはページ単位でしか招待されずワークスペース全体アクセス権を持てず、権限グループにも参加できない。Restricted Member(Enterprise限定)は「メンバー」だが特定のチームスペース・ページに個別追加されない限りアクセスできず、チームスペースの新規作成や権限グループ外へのページ共有もできない。「Restricted Memberはゲストと同じ」という誤解、および「ゲストは権限グループに参加できる」という誤りが頻出パターン。（出典: whos-who-in-a-workspace, add-members-admins-guests-and-groups）

7. **チームスペースの「デフォルトチームスペース」誤解**: デフォルトチームスペースは「現在のメンバーだけでなく将来追加されるメンバーも自動的に参加する」設定。複数個設定できるが、公式ガイダンスは3つ以内を推奨。「デフォルトチームスペースは1ワークスペースにつき1つまで」という誤りに注意。（出典: intro-to-teamspaces）

8. **ドメイン確認(Domain Verification) vs ドメイン管理(Domain Management)の混同**: SAML設定に必要な基本的なドメイン確認はBusinessプランでも可能。しかし組織レベルのドメイン管理（未管理ワークスペースのclaim、ワークスペース作成権限の一括制御等）はEnterprise限定。「Businessプランでもドメイン管理機能(claim等)を使える」という選択肢は誤り。（出典: domain-management, saml-sso-configuration, pricing）

9. **Web公開のプラン別セキュリティ制御**: 「公開サイト・フォーム・公開リンクを無効化する」という組織/ワークスペース単位の強制的な制御はEnterprise（組織レベルの管理・セキュリティタブ）で提供される。個別ページの公開自体は下位プランでも可能なため、「公開機能そのものがEnterprise限定」という誤解と、「公開を禁止する管理者設定がBusinessから使える」という誤解の両方がひっかけになる。（出典: workspace-settings, organization-level-controls）

10. **権限設定の優先順位（組織 > ワークスペース > チームスペース > ページ）の逆転誤解**: organization-level-controlsの記述では「最も粒度の細かい設定が上位設定より優先される」（例: 組織全体でSites公開を禁止していても、特定チームスペースで公開を許可すればそのチームスペースでは公開可能になる）。「上位（組織）レベルの設定が常に下位を上書きする」という直感的だが誤った理解を狙った設問が作れる。（出典: organization-level-controls）

11. **一時メンバー(Temporary Member)と課金の関係**: 一時メンバーは最大1年間の期限付きアクセスを付与でき、有料シートを消費しない。「一時メンバーも通常メンバーと同様に課金対象になる」という誤りに注意。ただしRestricted Memberは通常メンバーと同様に課金対象になる点と区別すること。（出典: add-members-admins-guests-and-groups, whos-who-in-a-workspace）

12. **エクスポート無効化設定とプラン**: 「エクスポート全般を禁止する」管理者設定はEnterprise限定と明記されている（workspace-settingsの「Enterprise Plans Only: Disable member export capabilities」）。一方エクスポート機能自体（HTML/MD/CSV）は全プランで提供。「エクスポート禁止設定はBusinessから使える」という選択肢は誤り、と扱う（ただし第2章の⚠要確認参照。チームスペース単位のエクスポート制御との混同に注意）。（出典: workspace-settings）

13. **統合(インテグレーション)の承認制御の主体**: 通常のメンバーもワークスペースオーナーも接続の追加は可能だが、「接続の承認済みリスト化」「ページ単位で誰が接続/切断できるかを制御する」権限はEnterpriseでオーナーに限定できる。「メンバーはいかなる状況でも統合を追加できない」という過度に厳しい誤解に注意。（出典: add-and-manage-connections-with-the-api）

14. **ワークスペース分析の閲覧権限差**: Workspace Analytics(Enterprise限定)では、ワークスペースオーナーは全タブ（Members/Content/AI/Search）を閲覧できるが、オーナー以外はContentタブしか見られない。「Workspace Analyticsは全メンバーが同じ範囲を閲覧できる」という誤解に注意。（出典: workspace-analytics）

15. **ページ履歴保持期間とプランの数値混同**: Free 7日 / Plus 30日 / Business 90日 / Enterprise 無制限。この4段階の数値をシャッフルしたディストラクターは頻出パターンとして積極的に使う。（出典: pricing）

---

## 補足: ファクトチェッカー向け優先チェックリスト

以下は本ブループリント内で確度がやや低い、または一次資料間に軽微な表現差があった箇所。設問生成後、ファクトチェックエージェントは特にこれらのタグ(`needs-verification`)が付いた設問を優先的にNotion公式ページと突き合わせること。

1. チームスペースのセキュリティ設定（公開/ゲスト/エクスポート制限）の最低プランがBusinessかEnterpriseか（第2章参照）。
2. インテグレーション承認制御のBusinessプランでの詳細な挙動。
3. `is-notions-business-or-enterprise-plan-right-for-you` ガイドは本Phase 0では本文取得に失敗（HTTP 500）。追加のBusiness/Enterprise比較情報が必要な場合は再取得を試みること。
