import { LunoClient } from "@luno-cms/sdk";

function env(name: string): string | undefined {
  const v = import.meta.env[name as keyof ImportMetaEnv] as string | undefined;
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

/** LUNO フォームセット slug（`LUNO_FORM_SET_SLUG` / `PUBLIC_LUNO_FORM_SET_SLUG`。旧 `*_BLOG_*` も可） */
export const formSetSlug =
  env("PUBLIC_LUNO_FORM_SET_SLUG") ??
  env("LUNO_FORM_SET_SLUG") ??
  env("PUBLIC_LUNO_BLOG_FORM_SET_SLUG") ??
  env("LUNO_BLOG_FORM_SET_SLUG") ??
  "blog";

export function createLunoClient(): LunoClient {
  const apiUrl = env("LUNO_API_URL");
  if (!apiUrl) throw new Error("Missing LUNO_API_URL");
  const apiKey = env("LUNO_PUBLIC_API_KEY");
  return new LunoClient({ apiUrl, apiKey: apiKey || undefined });
}
