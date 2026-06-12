# LUNO starter — Astro 5

`/blog`・`/blog/[slug]`・`POST /api/revalidate` を提供する Astro スターターです。

## Cloudflare Pages へのデプロイ

[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/luno-cms/starter-astro)

> デプロイ後、Cloudflare Pages のダッシュボードで環境変数を設定してください。

## セットアップ手順

### 1. LUNO 側（フォームセット + API キー）

詳細: [`luno/SETUP.md`](./luno/SETUP.md)

| 状況 | やること |
|------|----------|
| **既にフォームがある**（お客様の声、ニュース等） | slug を確認 → `.env` の `LUNO_FORM_SET_SLUG` に設定。新規作成不要 |
| **これから作る** | **フォームを作成** → テンプレート **「ブログ」** → 任意の **スラッグ** で作成 |
| **`blueprint.json` を使いたい** | 管理画面に JSON アップロードはない。上記テンプレートが同等。CLI は `hcms form apply` |

### 2. 公開 API キー

**設定 → 公開 API キー** で `luno_pub_…` を発行。

### 3. Webhook（本番キャッシュ更新）

- URL: `https://<サイト>/api/revalidate`
- イベント: `entry.published`
- signing secret → `LUNO_REVALIDATE_SECRET`

### 4. 環境変数

`.env.example` を `.env` にコピー:

```bash
LUNO_API_URL=https://your-api.luno.app
LUNO_PUBLIC_API_KEY=luno_pub_xxxxxxxx
LUNO_FORM_SET_SLUG=testimonials    # blog でなくて OK
LUNO_REVALIDATE_SECRET=
```

### 5. 起動

```bash
npm install && npm run dev
```

## 環境変数

| 変数 | 説明 |
|------|------|
| `LUNO_API_URL` | テナントの API URL |
| `LUNO_PUBLIC_API_KEY` | 公開 API キー（`luno_pub_…`） |
| `LUNO_FORM_SET_SLUG` | LUNO のフォームセット slug（旧 `LUNO_BLOG_FORM_SET_SLUG` も可。未設定時 `blog`） |
| `LUNO_REVALIDATE_SECRET` | Webhook の signing secret |

## Vercel へのデプロイ

Vercel 利用時は `astro.config.mjs` の adapter を `@astrojs/vercel` に変更してください。

## SDK

```ts
import { LunoClient } from '@luno-cms/sdk'

const luno = new LunoClient({ apiUrl: import.meta.env.LUNO_API_URL })
const { items } = await luno.entries.list(import.meta.env.LUNO_FORM_SET_SLUG ?? 'blog', { page: 1, limit: 10 })
```
