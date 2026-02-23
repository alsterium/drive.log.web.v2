import { defineCloudflareConfig } from "@opennextjs/cloudflare/config";

export default defineCloudflareConfig({
  // キャッシュ戦略はプロジェクト要件に応じて設定する。
  // 例: R2バックエンドISR、Static Assetsのみ、等。
});
