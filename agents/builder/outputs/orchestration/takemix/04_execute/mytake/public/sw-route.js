export const SHELL = [
  "/",
  "/help",
  "/help.js",
  "/app.js",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/intake.js",
  "/manifest.webmanifest",
  "/reel.js",
  "/style.css",
  "/strings.js",
  "/sw-route.js"
];

export function routeFor(method, path) {
  const pathname = String(path).split("?")[0].split("#")[0];
  if (
    pathname === "/api" ||
    pathname.startsWith("/api/") ||
    pathname === "/plus" ||
    pathname.startsWith("/plus/") ||
    pathname === "/p" ||
    pathname.startsWith("/p/") ||
    pathname === "/media" ||
    pathname.startsWith("/media/")
  ) {
    return "pass";
  }
  if (method === "POST" && pathname === "/share") return "share";
  if (method === "GET" && SHELL.includes(pathname)) return "shell";
  return "pass";
}
