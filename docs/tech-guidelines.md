# Tech Guidelines

## Purpose

このプロジェクトで使用する技術のガイドラインを提供する。

## Package Manager

- すべての依存管理・スクリプト実行に `pnpm` を使用する。

## Frontend (Next.js + TypeScript)

- Next.js + TypeScript で、すべてのAPIレスポンスとフォームに厳密な型付けを行う。
- App Router を使用する（Pages Router は使わない）。
- `app/` に `layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx` を適切に配置する。
- Route Handlers は `app/api/**/route.ts` で作成する。
- Server Components をデフォルトとし、`"use client"` は必要な場合のみ付与する。
- サーバー専用ロジックはクライアントバンドルに含めない（`server-only` を使用）。
- データフェッチ・状態管理はカスタムフックで実装する:
  - キーベースのキャッシュストレージ
  - `data`, `error`, `isLoading`, `mutate` を公開
  - stale-while-revalidate パターン
- フォームバリデーション:
  - HTML5バリデーションを優先
  - カスタムバリデーションで名前長、許容文字、必須フィールドを制御
- UIコンポーネント:
  - 再利用可能なコンポーネント (Button, Modal, Table, Input, Spinner)
  - WAI-ARIA属性を適切に設定

## Backend (Next.js Route Handlers on Workers)

- Next.js Route Handlers (`app/api/**/route.ts`) でサーバーエンドポイントを提供する。
- 共通ヘルパーで横断的関心事を処理する (CORS, auth, errors, validation)。
- 入力 (body, params, query) を必ずバリデーションし、標準化されたエラーを返す。
- D1クエリにはパラメータ化SQLを使用する（ユーザー入力の文字列補間は禁止）。
- アトミック操作にはトランザクションまたはバッチ書き込みを使用する。
- 開発者向けログは英語、ユーザー向けエラーは日本語。

## OpenNext (Cloudflare)

- `@opennextjs/cloudflare` を使用し、Workers上のNode.jsランタイムをターゲットとする。
- Wrangler `>= 4.59.2` を使用する（Next.js 16.1+ の setImmediate 修正のため）。
- `wrangler.toml` に以下を設定:
  - `main = ".open-next/worker.js"`
  - `compatibility_flags = ["nodejs_compat", "global_fetch_strictly_public"]`
- バインディングは `getCloudflareContext()` でアクセスする。
- `.dev.vars` でローカルシークレットを管理する。

## Environment Variables

- `.env.local` を開発用、`.env.production` を本番用に使用する。
- `NEXT_PUBLIC_` プレフィックスのみパブリック公開。
- それ以外はすべてサーバー専用として扱う。

## Testing

- Vitest + React Testing Library でフロントエンドのクリティカルフローをテストする。
- APIロジックにはハンドラーとバリデーションユーティリティのユニットテストを追加する。
- 各タスクスコープでテストを実装前に書く。

## Docs

- `docs/implementation.md` にタスクサマリーを記録する。
- `docs/architecture.md` はアーキテクチャやデータフローの変更時に更新する。
- 重要な判断は `docs/adr/` にADRとして記録する。
