// Cloudflare Workers のバインディング型定義
// wrangler.toml で定義したバインディングに対応する型をここに追加する。
// 例:
//   interface CloudflareEnv {
//     DB: D1Database;
//     KV: KVNamespace;
//     R2: R2Bucket;
//     ASSETS: Fetcher;
//   }

interface CloudflareEnv {
  ASSETS: Fetcher;
}
