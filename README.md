# My OpenNext App

Next.js + OpenNext on Cloudflare Workers のスケルトンプロジェクト。

## セットアップ

### 前提条件

- Node.js 20+
- pnpm 10+
- Cloudflare アカウント (デプロイ時)

### 初期セットアップ

```bash
# 依存インストール
pnpm install

# 環境変数の設定
cp .env.example .env.local
# .env.local を編集して値を設定

# 開発サーバー起動
pnpm dev
```

### スクリプト一覧

| コマンド              | 説明                          |
| --------------------- | ----------------------------- |
| `pnpm dev`            | Next.js 開発サーバー起動      |
| `pnpm build`          | Next.js プロダクションビルド  |
| `pnpm build:opennext` | OpenNext (Cloudflare) ビルド  |
| `pnpm preview`        | OpenNext ローカルプレビュー   |
| `pnpm deploy`         | Cloudflare Workers へデプロイ |
| `pnpm lint`           | ESLint 実行                   |
| `pnpm test`           | Vitest (watch mode)           |
| `pnpm test:run`       | Vitest (single run)           |
| `pnpm typecheck`      | TypeScript 型チェック         |
| `pnpm format`         | Prettier フォーマット         |
| `pnpm format:check`   | Prettier フォーマットチェック |

## プロジェクト構成

```
├── app/                    # Next.js App Router
│   ├── api/                # Route Handlers
│   │   └── health/         # ヘルスチェック API
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx            # トップページ
│   ├── loading.tsx         # ローディング UI
│   ├── error.tsx           # エラー UI
│   ├── not-found.tsx       # 404 UI
│   └── globals.css         # グローバルスタイル
├── components/             # 再利用可能な UI コンポーネント
│   └── common/             # 共通コンポーネント
├── hooks/                  # カスタムフック
├── lib/                    # ユーティリティ・共通ロジック
│   └── server/             # サーバー専用ロジック
├── types/                  # 型定義
│   └── cloudflare-env.d.ts # Cloudflare バインディング型
├── tests/                  # テスト
│   ├── mocks/              # テスト用モック
│   └── setup.ts            # テストセットアップ
├── docs/                   # ナレッジベース
│   ├── tech-guidelines.md  # 技術ガイドライン
│   ├── architecture.md     # アーキテクチャ概要
│   ├── implementation.md   # 実装ログ
│   ├── troubleshooting.md  # トラブルシューティング
│   ├── adr/                # Architecture Decision Records
│   └── research/           # タスクごとの調査メモ
├── .taskmaster/            # Task Master 設定
│   └── docs/
│       └── prd.txt         # PRD テンプレート
├── public/                 # 静的ファイル
├── patches/                # パッチファイル
├── AGENTS.md               # AI エージェント指示書
├── prompt.md               # PRD テンプレート説明
├── next.config.ts          # Next.js 設定
├── open-next.config.ts     # OpenNext 設定
├── wrangler.toml           # Cloudflare Workers 設定
├── tsconfig.json           # TypeScript 設定
├── vitest.config.ts        # Vitest 設定
├── eslint.config.mjs       # ESLint 設定
└── .prettierrc             # Prettier 設定
```

## 開発ワークフロー

### Task Master によるタスク管理

1. `.taskmaster/docs/prd.txt` にプロジェクト要件を記述
2. Task Master の `parse_prd` でタスクを自動生成
3. `next_task` で次のタスクを確認
4. 実装前に `docs/research/` にリサーチ結果をまとめる
5. テストファースト で実装
6. `docs/implementation.md` に実装サマリーを記録
7. タスクステータスを `done` に更新

### Cloudflare デプロイ

1. `wrangler.toml` のプロジェクト名・バインディングを設定
2. `wrangler login` で Cloudflare にログイン
3. 必要なリソースを作成 (`wrangler d1 create`, etc.)
4. `wrangler.toml` の ID を更新
5. シークレットを設定 (`wrangler secret put KEY`)
6. `pnpm build:opennext && pnpm deploy`

## バージョン要件

- Next.js: ^16.1.5 (16.1.0〜16.1.4 は非対応)
- @opennextjs/cloudflare: ^1.16.5
- Wrangler: ^4.59.2
- React: ^19.0.0
