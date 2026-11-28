import net from "node:net";

export const SUPPORTED_TECHS = new Set([
  "cargo",
  "composer",
  "debian",
  "docker",
  "go",
  "npm",
  "pacman",
  "pypi",
  "ubuntu",
]);

export const SUPPORTED_TYPES = new Set(["status", "speed", "package", "version"]);

export function isPrivateOrLoopbackIp(ip) {
  const normalized = String(ip || "")
    .toLowerCase()
    .replace(/^\[|\]$/g, "");
  if (net.isIPv4(normalized)) {
    const parts = normalized.split(".").map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (net.isIPv6(normalized)) {
    if (
      normalized === "::1" ||
      normalized === "::" ||
      normalized.startsWith("fe80:") ||
      normalized.startsWith("fc") ||
      normalized.startsWith("fd")
    ) {
      return true;
    }
    if (normalized.startsWith("::ffff:")) {
      return isPrivateOrLoopbackIp(normalized.slice(7));
    }
    return false;
  }
  return false;
}

export function validateMirrorUrl(raw) {
  if (typeof raw !== "string" || raw.length > 512) return null;
  let parsed;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return null;
  }
  if (parsed.username || parsed.password) {
    return null;
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !hostname ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  ) {
    return null;
  }
  if (net.isIP(hostname) && isPrivateOrLoopbackIp(hostname)) {
    return null;
  }
  return parsed.toString();
}

export function cleanStr(val, maxLen = 180) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

export function buildCheckPayload(raw = {}) {
  const tech = cleanStr(raw.tech, 32).toLowerCase();
  const rawType = cleanStr(raw.type, 32).toLowerCase();
  const type = rawType === "version" ? "package" : rawType;

  if (!SUPPORTED_TECHS.has(tech)) {
    return {
      status: 404,
      error: {
        code: "unknown_registry",
        message: `unknown registry ${tech || "(empty)"}`,
      },
    };
  }
  if (!SUPPORTED_TYPES.has(rawType)) {
    return {
      status: 400,
      error: {
        code: "validation_error",
        message: "type must be one of: status, speed, package",
      },
    };
  }

  const mirror = validateMirrorUrl(raw.mirror);
  if (!mirror) {
    return {
      status: 400,
      error: {
        code: "invalid_mirror",
        message: "mirror must be a valid public http(s) URL",
      },
    };
  }

  const payload = { tech, type, mirror };
  const name = cleanStr(raw.name, 200);
  const release = cleanStr(raw.release, 64);
  const component = cleanStr(raw.component, 64);
  const arch = cleanStr(raw.arch, 32);
  const version = cleanStr(raw.version, 100);

  if (name) payload.name = name;
  if (release) payload.release = release;
  if (component) payload.component = component;
  if (arch) payload.arch = arch;
  if (version) payload.version = version;

  if (raw.timeout !== undefined && raw.timeout !== "") {
    const parsedTimeout = Number.parseInt(String(raw.timeout), 10);
    if (!Number.isNaN(parsedTimeout)) {
      payload.timeout = Math.min(120, Math.max(1, parsedTimeout));
    }
  }

  return { payload };
}

export const DEFAULT_UPSTREAM_CHECK_URL =
  "https://check.miravaorg.ir/api/v1/check";

export function resolveUpstreamCheckUrl(raw) {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) return DEFAULT_UPSTREAM_CHECK_URL;
  try {
    const parsed = new URL(trimmed);
    if (!parsed.pathname || parsed.pathname === "/") {
      parsed.pathname = "/api/v1/check";
    }
    return parsed.toString();
  } catch {
    return DEFAULT_UPSTREAM_CHECK_URL;
  }
}
