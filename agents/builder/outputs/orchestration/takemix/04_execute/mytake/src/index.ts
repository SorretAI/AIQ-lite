import { siteFor } from "./access";
import { currentUser, login, logout } from "./auth";
import { HttpError, error, json, sameOrigin } from "./http";
import { serveStatic } from "./plus";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (
        (request.method === "POST" || request.method === "PUT" || request.method === "DELETE") &&
        !sameOrigin(request)
      ) {
        return error("bad_origin", 403);
      }
      if (request.method === "GET" && url.pathname === "/api/health") {
        return Response.json({ ok: true, app: "mytake" });
      }
      if (request.method === "POST" && url.pathname === "/api/login") {
        return await login(request, env);
      }
      if (request.method === "POST" && url.pathname === "/api/logout") {
        return await logout(request, env);
      }
      if (request.method === "GET" && url.pathname === "/api/me") {
        const user = await currentUser(request, env);
        return json({ level: user.level, signed_in: user.userId !== null });
      }
      if (request.method === "GET" && url.pathname.startsWith("/plus/")) {
        const user = await currentUser(request, env);
        return await serveStatic(request, env, user, siteFor(env));
      }
      return error("not_found", 404);
    } catch (err) {
      if (err instanceof HttpError) return error(err.code, err.status);
      throw err;
    }
  }
} satisfies ExportedHandler<Env>;
