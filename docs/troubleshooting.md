# Troubleshooting Guide

開発中に遭遇した問題とその解決策を記録する。

## Format

```
### 問題: <簡潔な説明>
- 症状: 具体的なエラーメッセージや挙動
- 原因: 根本原因
- 解決策: 修正方法
- 参考: 関連するissueやドキュメントのリンク
```

---

## OpenNext / Cloudflare Workers

### 問題: Next.js 16.1.x で setImmediate エラー

- 症状: `Cannot assign to read only property 'setImmediate'`
- 原因: Next.js 16.1.0〜16.1.4 の setImmediate 実装が workerd ランタイムと衝突する
- 解決策: Next.js 16.1.5 以上 + Wrangler 4.59.2 以上を使用する
- 参考: https://github.com/opennextjs/opennextjs-cloudflare/issues/1049

### 問題: `getCloudflareContext()` が開発時に動作しない

- 症状: バインディングにアクセスできない、undefined が返る
- 原因: `initOpenNextCloudflareForDev()` が `next.config.ts` で呼ばれていない
- 解決策: `next.config.ts` の先頭で開発環境時に `initOpenNextCloudflareForDev()` を呼び出す
- 参考: https://opennext.js.org/cloudflare

---

（新しい問題を発見した際にここに追記する）
