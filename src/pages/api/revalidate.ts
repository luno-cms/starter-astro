import type { APIRoute } from "astro";
import { verifyLunoWebhookSignature } from "../../lib/verify-luno-webhook.ts";

export const POST: APIRoute = async ({ request }) => {
  const secret = (import.meta.env.LUNO_REVALIDATE_SECRET as string | undefined)?.trim();
  const raw = await request.text();
  const sig = request.headers.get("x-luno-signature");
  if (!(await verifyLunoWebhookSignature(raw, sig, secret))) {
    return new Response("invalid signature", { status: 401 });
  }
  try {
    JSON.parse(raw);
  } catch {
    return new Response("invalid json", { status: 400 });
  }
  /** サーバー実行のため毎リクエストで LUNO へフェッチ。CDN 前段のキャッシュはプロバイダ側の Purge / デプロイフックで対応してください。 */
  return new Response(JSON.stringify({ ok: true, receivedAt: Date.now() }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
