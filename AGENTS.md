# AGENTS.md

## Purpose

このプロジェクトは **Task Master (MCP)** によるタスク管理と、`docs/` 配下のナレッジベースで構造化されている。
すべての作業はTask Masterのタスクにスコープされ、変更はタスクに紐づけて行う。

## Task Management

- タスク管理には **Task Master MCP** (`task-master-ai`) を使用する。
- タスクファイル: `.taskmaster/tasks/tasks.json`
- PRD: `.taskmaster/docs/prd.txt`
- 新規プロジェクト開始時は `parse_prd` でPRDからタスクを生成する。
- タスクのステータス: `pending` / `in-progress` / `done` / `blocked` / `deferred` / `cancelled`
- `next_task` で次に着手すべきタスクを確認する。
- `set_task_status` でステータスを更新する。
- サブタスクへの分解は `expand_task` を使用する。

## Pre-Implementation Reads (scope-based)

- 必ず `AGENTS.md` を読む。
- `docs/tech-guidelines.md` を読む。
- タスクスコープに関連する `docs/` 配下のドキュメントを読む。
- 変更対象のソースファイルとその直接の依存を読む。

## Operating Rules

- Task Master で現在のタスク状態を確認してから実装を開始する。
- 新しい要件が出てきた場合はタスクを追加する（タスクリスト外の作業は行わない）。
- タスクは小さく、テスト可能で、ステータス駆動にする。
- 作業セッションごとにタスクステータスを更新する。
- タスク実装前にWebSearchツールで最新情報をリサーチし、Markdownでまとめてから実装する（`docs/research/<task-id>.md`）。
- タスクのレビュー完了後にコミット提案を行う（コミット自体は明示指示が必要）。

## Implementation Policy

1. **Research first**: タスクスコープについてWebSearchで調査し、`docs/research/<task-id>.md` にまとめる。
2. **Tests first**: タスクスコープのテストを追加・更新する。
3. **Implement**: 機能実装・バグ修正を行う。
4. **Verify**: テストを実行し、パスするまで修正する。
5. **Document**: 実装内容やアーキテクチャ変更を `docs/` に反映する。

## Knowledge Base Structure

```
docs/
├── tech-guidelines.md    # 技術ガイドライン・規約
├── architecture.md       # アーキテクチャ概要・データフロー
├── implementation.md     # 実装ログ・タスクサマリー
├── troubleshooting.md    # トラブルシューティングガイド
├── adr/                  # Architecture Decision Records
│   └── 000-template.md   # ADRテンプレート
└── research/             # タスクごとの調査メモ
```

## Architecture Decision Records (ADR)

重要なアーキテクチャ判断は `docs/adr/` にADRとして記録する。
- ファイル名: `NNN-title.md` (例: `001-use-app-router.md`)
- テンプレート: `docs/adr/000-template.md` を参照。
