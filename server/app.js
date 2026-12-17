import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";

const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();

// ponytail: in-memory login throttle, resets on restart; fine for a single admin.
const fails = new Map(); // ip -> { count, until }
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;

/**
 * store: { get(): Promise<object|null>, set(data): Promise<void> }
 * opts:  { password, secret, origins: string[] }
 */
export function createApp(store, { password, secret, origins }) {
  const app = express();
  app.disable("x-powered-by");
  app.use(cors({ origin: origins.length ? origins : true }));
  // ponytail: uploads live inside the content document as data URLs; move to object storage if files grow past a few MB.
  app.use(express.json({ limit: "8mb" }));

  const auth = (req, res, next) => {
    const token = (req.headers.authorization || "").replace(/^Bearer /, "");
    try {
      jwt.verify(token, secret);
      next();
    } catch {
      res.status(401).json({ error: "Not logged in" });
    }
  };

  app.get("/api/health", (_req, res) => res.json({ ok: true }));

  app.post("/api/login", (req, res) => {
    const ip = req.ip;
    const f = fails.get(ip);
    if (f && f.count >= MAX_FAILS && f.until > Date.now())
      return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });

    if (!crypto.timingSafeEqual(sha(req.body?.password), sha(password))) {
      const count = f && f.until > Date.now() ? f.count + 1 : 1;
      fails.set(ip, { count, until: Date.now() + LOCK_MS });
      return res.status(401).json({ error: "Wrong password" });
    }
    fails.delete(ip);
    res.json({ token: jwt.sign({ role: "admin" }, secret, { expiresIn: "12h" }) });
  });

  app.get("/api/content", async (_req, res, next) => {
    try {
      const data = await store.get();
      if (!data) return res.status(404).json({ error: "No content saved yet" });
      res.set("Cache-Control", "no-cache").json(data);
    } catch (e) {
      next(e);
    }
  });

  app.put("/api/content", auth, async (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body) || typeof body.profile !== "object")
      return res.status(400).json({ error: "Content must be an object with a profile section" });
    try {
      await store.set(body);
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === "entity.too.large") return res.status(413).json({ error: "Content too large (max 8 MB)" });
    console.error(err);
    res.status(500).json({ error: "Server error" });
  });

  return app;
}
