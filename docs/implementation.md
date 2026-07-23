# Implementation Log

タスク完了時の実装サマリーを時系列で記録する。

## Format

```
### T<id> - <title>
- Date: YYYY-MM-DD
- Summary: 実装内容の簡潔な説明
- Files changed: 変更したファイルのリスト
- Notes: 補足事項
```

---

（タスク完了時にここに追記する）

### T19 - Project Setup: dependency maintenance

- Date: 2026-07-22
- Summary: Updated direct pnpm dependencies to the latest compatible releases and refreshed the lockfile. Updated test infrastructure and stale expectations so the current video-based hero and multi-image showcase are verified.
- Files changed: `package.json`, `pnpm-lock.yaml`, `docs/research/T19.md`, test files, and small lint-safe component cleanups.
- Notes: TypeScript 7, ESLint 10, and `@vitejs/plugin-react` 6 remain intentionally excluded because their current peer ranges conflict with the installed ESLint/TypeScript/Vite graph. All verification commands passed; lint has 11 non-failing warnings in existing `next/image` test mocks.

### FeatureShowcase Implementation

- Date: 2026-02-24
- Summary: Implemented FeatureShowcase component with alternating layout, responsive design, and tests. Fixed a test environment issue in LanguageProvider.
- Files changed:
  - `app/_components/FeatureShowcase/FeatureShowcase.tsx`
  - `app/_components/FeatureShowcase/FeatureShowcase.module.css`
  - `tests/featureShowcase.test.tsx`
  - `app/_lib/languageContext.tsx`
- Notes: LanguageProvider was updated to respect `initialLang` prop in test environment (NODE_ENV=test) to prevent localStorage pollution from affecting tests.
