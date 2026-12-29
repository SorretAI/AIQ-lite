import { allows, type SiteConfig } from "./access";
import { error } from "./http";

export async function serveStatic(
  request: Request,
  env: Env,
  user: { level: string; userId: string | null },
  site: SiteConfig
): Promise<Response> {
  const path = new URL(request.url).pathname;
  let feature = "admin";
  if (path.startsWith("/plus/looks")) feature = "all_looks";
  else if (path === "/plus/editor.js") feature = "page_edit";
  else if (path === "/plus/voices.js") feature = "voices";
  if (!allows(user.level, feature, site)) return error("forbidden", 403);
  return env.ASSETS.fetch(request);
}
