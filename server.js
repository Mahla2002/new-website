import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SUPPORTED_TECHS,
  buildCheckPayload,
  resolveUpstreamCheckUrl,
} from "./lib/probe-utils.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const UPSTREAM_CHECK_URL = resolveUpstreamCheckUrl(
  process.env.MIRAVA_CHECK_API_URL,
);

app.use(express.json({ limit: "32kb" }));

app.get("/api/v1/registries", (_req, res) => {
  res.json({ registries: Array.from(SUPPORTED_TECHS).sort() });
});

async function handleCheck(req, res) {
  const input = req.method === "GET" ? req.query : req.body || {};
  const built = buildCheckPayload(input);
  if (built.error) {
    return res.status(built.status).json({ error: built.error });
  }

  const timeoutMs =
    built.payload.type === "speed"
      ? ((built.payload.timeout || 10) + 15) * 1000
      : 25000;

  try {
    const upstreamRes = await fetch(UPSTREAM_CHECK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(built.payload),
      signal: AbortSignal.timeout(timeoutMs),
    });

    const contentType = upstreamRes.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return res.status(502).json({
        error: {
          code: "upstream_error",
          message: `Upstream returned unexpected status ${upstreamRes.status}`,
        },
      });
    }

    const data = await upstreamRes.json();
    return res.status(upstreamRes.status).json(data);
  } catch (err) {
    const isTimeout =
      err && (err.name === "TimeoutError" || err.name === "AbortError");
    return res.status(isTimeout ? 504 : 502).json({
      error: {
        code: isTimeout ? "upstream_timeout" : "upstream_error",
        message: isTimeout
          ? "The mirror probe timed out."
          : "Unable to reach the Mirava check service.",
      },
    });
  }
}

app.get("/api/v1/check", handleCheck);
app.post("/api/v1/check", handleCheck);

app.use("/.well-known", express.static(path.join(__dirname, ".well-known")));
app.use(express.static(__dirname));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Mirava server listening on http://${HOST}:${PORT}`);
});
