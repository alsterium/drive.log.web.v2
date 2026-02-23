# Architecture Overview

## Purpose

アーキテクチャの概要と重要な判断事項を記録する。

## System Context

- Next.js App Router (フロントエンド + API) を OpenNext 経由で Cloudflare Workers にデプロイ。
- Cloudflare D1 / KV / R2 等のバインディングは必要に応じて追加。
- Workers ランタイムは `nodejs_compat` で Node.js 互換。

## Components

- `app/` は Server Components をデフォルトとする。Client Components はインタラクティブUIのみ。
- `app/api/**/route.ts` で Route Handlers を提供。
- `lib/` に共通ロジック、`hooks/` にクライアントサイドフック。
- `types/` に型定義を集約。

## Data Flow

（プロジェクト固有のデータフローをここに記載する）

## Security Posture

（プロジェクト固有のセキュリティ方針をここに記載する）

## Key Decisions

- Router: App Router (Next.js)
- Runtime: Cloudflare Workers (Node.js compatibility via OpenNext)
- CSS: CSS Modules + グローバルスタイル
- Package Manager: pnpm
- Testing: Vitest + React Testing Library

（詳細な判断は `docs/adr/` にADRとして記録する）
