import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";

function vitePluginStorageProxy(): Plugin {
  const decodePercentOnce = (value: string) =>
    value.replace(/%[0-9a-fA-F]{2}/g, (match) => String.fromCharCode(parseInt(match.slice(1), 16)));

  const isStorageGatewayKeyAllowed = (rawKey: string): boolean => {
    if (!rawKey) return false;
    const once = decodePercentOnce(rawKey);
    const twice = decodePercentOnce(once);
    const forms = [rawKey, once, twice];
    for (const form of forms) {
      if (/[\x00-\x1f\x7f\\]/.test(form)) return false;
      const segments = form.replace(/^\/+/, "").split("/");
      if (segments.some((segment) => segment === "." || segment === "..")) return false;
      if (segments[0] === "private") return false;
    }
    const mode = (process.env.MANUS_STORAGE_GATEWAY_MODE || "").trim();
    if (mode === "" || mode === "legacy_all") return true;
    if (mode !== "strict_public_only") return false;
    return forms.every((form) => {
      if (form.startsWith("/")) return false;
      const segments = form.split("/");
      return segments.length >= 2 && segments[0] === "public" && !segments.some((segment) => segment === "");
    });
  };

  return {
    name: "manus-storage-proxy",
    configureServer(server: ViteDevServer) {
      server.middlewares.use("/manus-storage", async (req, res) => {
        const key = (req.url || "").split("?")[0].replace(/^\//, "");
        if (!key) {
          res.writeHead(400, { "Content-Type": "text/plain" });
          res.end("Missing storage key");
          return;
        }
        if (!isStorageGatewayKeyAllowed(key)) {
          res.writeHead(404, { "Content-Type": "text/plain", "Cache-Control": "no-store" });
          res.end("Not Found");
          return;
        }

        const forgeBaseUrl = (process.env.BUILT_IN_FORGE_API_URL || "").replace(/\/+$/, "");
        const forgeKey = process.env.BUILT_IN_FORGE_API_KEY;
        if (!forgeBaseUrl || !forgeKey) {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Storage proxy not configured");
          return;
        }

        try {
          const forgeUrl = new URL("v1/storage/presign/get", forgeBaseUrl + "/");
          forgeUrl.searchParams.set("path", key);
          const forgeResponse = await fetch(forgeUrl, { headers: { Authorization: `Bearer ${forgeKey}` } });
          if (!forgeResponse.ok) {
            res.writeHead(502, { "Content-Type": "text/plain" });
            res.end("Storage backend error");
            return;
          }
          const { url } = (await forgeResponse.json()) as { url: string };
          if (!url) {
            res.writeHead(502, { "Content-Type": "text/plain" });
            res.end("Empty signed URL");
            return;
          }
          res.writeHead(307, { Location: url, "Cache-Control": "no-store" });
          res.end();
        } catch {
          res.writeHead(502, { "Content-Type": "text/plain" });
          res.end("Storage proxy error");
        }
      });
    },
  };
}

export default defineConfig({
  root: "client",
  plugins: [react(), vitePluginStorageProxy()],
  server: {
    allowedHosts: true,
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
