import test from "node:test";
import assert from "node:assert/strict";
import {
  isPrivateOrLoopbackIp,
  validateMirrorUrl,
  buildCheckPayload,
  resolveUpstreamCheckUrl,
} from "./probe-utils.js";

test("isPrivateOrLoopbackIp identifies private, loopback, and link-local addresses", () => {
  assert.equal(isPrivateOrLoopbackIp("127.0.0.1"), true);
  assert.equal(isPrivateOrLoopbackIp("10.0.0.1"), true);
  assert.equal(isPrivateOrLoopbackIp("192.168.1.5"), true);
  assert.equal(isPrivateOrLoopbackIp("172.16.0.1"), true);
  assert.equal(isPrivateOrLoopbackIp("::1"), true);
  assert.equal(isPrivateOrLoopbackIp("::ffff:127.0.0.1"), true);
  assert.equal(isPrivateOrLoopbackIp("1.1.1.1"), false);
  assert.equal(isPrivateOrLoopbackIp("8.8.8.8"), false);
});

test("validateMirrorUrl accepts public http/https URLs and rejects local or credentialed URLs", () => {
  assert.equal(
    validateMirrorUrl("https://npm.liara.ir"),
    "https://npm.liara.ir/",
  );
  assert.equal(validateMirrorUrl("http://localhost:3000"), null);
  assert.equal(validateMirrorUrl("http://127.0.0.1:8080"), null);
  assert.equal(validateMirrorUrl("https://user:pass@example.com"), null);
  assert.equal(validateMirrorUrl("ftp://mirror.example.com"), null);
});

test("buildCheckPayload normalizes version->package and clamps speed timeouts", () => {
  const pkg = buildCheckPayload({
    tech: "NPM",
    type: "version",
    mirror: "https://npm.liara.ir",
    name: " react ",
  });
  assert.equal(pkg.error, undefined);
  assert.deepEqual(pkg.payload, {
    tech: "npm",
    type: "package",
    mirror: "https://npm.liara.ir/",
    name: "react",
  });

  const spd = buildCheckPayload({
    tech: "ubuntu",
    type: "speed",
    mirror: "https://repo.iut.ac.ir/ubuntu",
    timeout: "999",
  });
  assert.equal(spd.payload.timeout, 120);

  const badTech = buildCheckPayload({
    tech: "invalid",
    type: "status",
    mirror: "https://npm.liara.ir",
  });
  assert.equal(badTech.status, 404);
});

test("resolveUpstreamCheckUrl appends /api/v1/check when given a base origin", () => {
  assert.equal(
    resolveUpstreamCheckUrl(""),
    "https://check.miravaorg.ir/api/v1/check",
  );
  assert.equal(
    resolveUpstreamCheckUrl("https://check.miravaorg.ir"),
    "https://check.miravaorg.ir/api/v1/check",
  );
  assert.equal(
    resolveUpstreamCheckUrl("https://check.miravaorg.ir/"),
    "https://check.miravaorg.ir/api/v1/check",
  );
  assert.equal(
    resolveUpstreamCheckUrl("https://check.miravaorg.ir/api/v1/check"),
    "https://check.miravaorg.ir/api/v1/check",
  );
});
