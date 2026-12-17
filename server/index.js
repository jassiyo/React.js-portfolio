import fs from "node:fs/promises";
import { MongoClient } from "mongodb";
import { createApp } from "./app.js";

const { PORT = 5000, MONGODB_URI, ADMIN_PASSWORD, JWT_SECRET, ALLOWED_ORIGINS = "" } = process.env;

if (!ADMIN_PASSWORD || !JWT_SECRET || JWT_SECRET.length < 32) {
  console.error("Set ADMIN_PASSWORD and JWT_SECRET (32+ chars) in server/.env. See .env.example.");
  process.exit(1);
}

// MongoDB in production; a local JSON file when MONGODB_URI is not set (dev only:
// most free hosts wipe the disk on restart).
async function makeStore() {
  if (MONGODB_URI) {
    const client = await new MongoClient(MONGODB_URI).connect();
    const col = client.db(process.env.DB_NAME || "portfolio").collection("content");
    console.log("Storage: MongoDB");
    return {
      get: async () => (await col.findOne({ _id: "portfolio" }))?.data ?? null,
      set: (data) => col.replaceOne({ _id: "portfolio" }, { _id: "portfolio", data, updatedAt: new Date() }, { upsert: true }),
    };
  }
  const file = new URL("./data.json", import.meta.url);
  console.log("Storage: local file server/data.json (set MONGODB_URI for production)");
  return {
    get: () => fs.readFile(file, "utf8").then(JSON.parse, () => null),
    set: (data) => fs.writeFile(file, JSON.stringify(data)),
  };
}

const app = createApp(await makeStore(), {
  password: ADMIN_PASSWORD,
  secret: JWT_SECRET,
  origins: ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean),
});
app.listen(PORT, (err) => {
  if (err) {
    console.error(err.code === "EADDRINUSE" ? `Port ${PORT} is already in use: stop the other API first.` : err);
    process.exit(1);
  }
  console.log(`API on http://localhost:${PORT}`);
});
