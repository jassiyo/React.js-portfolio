// Run: npm test (inside server/). Uses an in-memory store, no database needed.
import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "./app.js";

test("login, auth and content round-trip", async () => {
  let saved = null;
  const store = { get: async () => saved, set: async (d) => void (saved = d) };
  const app = createApp(store, { password: "pw", secret: "x".repeat(32), origins: [] });
  const server = app.listen(0);
  const base = `http://localhost:${server.address().port}/api`;
  const json = (method, path, body, token) =>
    fetch(base + path, {
      method,
      headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    });

  try {
    assert.equal((await fetch(`${base}/content`)).status, 404); // nothing saved yet
    assert.equal((await json("POST", "/login", { password: "nope" })).status, 401);
    assert.equal((await json("PUT", "/content", { profile: {} })).status, 401); // no token
    assert.equal((await json("PUT", "/content", { profile: {} }, "forged.token.here")).status, 401);

    const { token } = await (await json("POST", "/login", { password: "pw" })).json();
    assert.ok(token);
    assert.equal((await json("PUT", "/content", [1, 2], token)).status, 400); // must be an object with profile
    assert.equal((await json("PUT", "/content", { profile: { name: "A" } }, token)).status, 200);
    assert.deepEqual(await (await fetch(`${base}/content`)).json(), { profile: { name: "A" } });

    // throttle: 5 failures lock the IP out, even for the right password
    for (let i = 0; i < 5; i++) await json("POST", "/login", { password: "bad" });
    assert.equal((await json("POST", "/login", { password: "pw" })).status, 429);
  } finally {
    server.close();
  }
});
