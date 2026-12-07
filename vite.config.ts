import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import dotenv from "dotenv";
import { spawn, type ChildProcess } from "child_process";
import { componentTagger } from "lovable-tagger";
import { handleContactSubmission } from "./api/contact";

function startCeleryServicesIfNeeded(celeryApiUrl: string): ChildProcess[] {
  const children: ChildProcess[] = [];
  if (!celeryApiUrl) return children;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(celeryApiUrl);
  } catch {
    return children;
  }

  const isLocal = parsedUrl.hostname === "127.0.0.1" || parsedUrl.hostname === "localhost";
  if (!isLocal) return children;

  const port = parsedUrl.port || "8001";
  const host = parsedUrl.hostname;

  fetch(`${celeryApiUrl.replace(/\/+$/, "")}/api/health`)
    .then((res) => {
      if (res.ok) return;
      throw new Error("Health check failed");
    })
    .catch(() => {
      const apiProc = spawn(
        "python",
        ["-m", "uvicorn", "backend.app:app", "--host", host, "--port", port],
        { cwd: process.cwd(), stdio: "pipe" }
      );
      apiProc.stderr?.on("data", (d) => {
        const msg = d.toString().trim();
        if (msg) console.log(`[Celery API] ${msg}`);
      });

      const workerProc = spawn(
        "python",
        ["-m", "celery", "-A", "backend.celery_app", "worker", "--loglevel=info", "--pool=solo"],
        { cwd: process.cwd(), stdio: "pipe" }
      );
      workerProc.stderr?.on("data", (d) => {
        const msg = d.toString().trim();
        if (msg && msg.toLowerCase().includes("error")) {
          console.error(`[Celery Worker] ${msg}`);
        }
      });

      children.push(apiProc, workerProc);
    });

  return children;
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  Object.assign(process.env, env);
  // Ensure .env overrides any stale variables in process.env on config reload
  dotenv.config({ path: path.resolve(process.cwd(), ".env"), override: true });

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      {
        name: "api-contact-handler",
        configureServer(server) {
          const celeryUrl = process.env.CELERY_API_URL?.trim() || "";
          const spawnedProcs = startCeleryServicesIfNeeded(celeryUrl);

          server.httpServer?.once("close", () => {
            for (const proc of spawnedProcs) {
              if (!proc.killed) {
                proc.kill();
              }
            }
          });

          server.middlewares.use("/api/contact", async (req, res) => {
            if (req.method === "OPTIONS") {
              res.statusCode = 204;
              res.end();
              return;
            }

            if (req.method !== "POST") {
              res.statusCode = 405;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ success: false, message: "Method Not Allowed. Use POST." }));
              return;
            }

            try {
              const buffers: Buffer[] = [];
              for await (const chunk of req) {
                buffers.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
              }
              const dataStr = Buffer.concat(buffers).toString("utf-8");
              const body = JSON.parse(dataStr);
              const clientIp =
                (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
                req.socket?.remoteAddress ||
                "127.0.0.1";

              const result = await handleContactSubmission(body, clientIp);
              res.statusCode = result.status;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(result.body));
            } catch (err: unknown) {
              const msg = err instanceof Error ? err.message : "Invalid JSON request.";
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ success: false, message: msg }));
            }
          });
        },
      },
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
