// TAYARI backend: saves users in PostgreSQL and serves the dashboard data.
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import express from "express";
import pg from "pg";
import { createClient } from "redis";
import { getDashboardDataForExam } from "./src/data/dashboard.js";

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const app = express();

// The cache is optional: without REDIS_URL, or if Redis is down, the app still works.
const cache = process.env.REDIS_URL
  ? createClient({ url: process.env.REDIS_URL, disableOfflineQueue: true })
  : null;
cache?.on("error", (err) => console.error("Cache:", err.message));
cache?.connect().catch(() => {});
app.use(express.json());

await db.query(`CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL
)`);

const hash = (password, salt) => scryptSync(password, salt, 32);

// Sends unexpected errors to the error handler at the bottom.
const safe = (fn) => (req, res, next) => fn(req, res).catch(next);

app.get("/api/health", safe(async (_req, res) => {
  await db.query("SELECT 1");
  res.json({ status: "ok", database: "connected" });
}));

app.get("/api/dashboard", safe(async (req, res) => {
  const key = `dashboard:${String(req.query.exam ?? "MDCAT").slice(0, 20)}`;
  const saved = await cache?.get(key).catch(() => null);
  res.set("X-Cache", saved ? "HIT" : "MISS").type("json");
  if (saved) return res.send(saved);
  const data = JSON.stringify(getDashboardDataForExam(req.query.exam));
  await cache?.set(key, data, { EX: 60 }).catch(() => {});
  res.send(data);
}));

app.post("/api/auth/signup", safe(async (req, res) => {
  const { fullName, email, password } = req.body ?? {};
  if (!fullName || !email || String(password ?? "").length < 8) {
    return res.status(400).send("Name, email and a password of 8+ characters are required");
  }
  const salt = randomBytes(16).toString("hex");
  const saved = `${salt}:${hash(String(password), salt).toString("hex")}`;
  const result = await db.query(
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING",
    [String(fullName), String(email).toLowerCase(), saved]
  );
  if (result.rowCount === 0) return res.status(409).send("This email is already registered");
  res.status(201).json({ success: true, message: "Account created" });
}));

app.post("/api/auth/login", safe(async (req, res) => {
  const { email, password } = req.body ?? {};
  const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [
    String(email ?? "").toLowerCase(),
  ]);
  const user = rows[0];
  const [salt, saved] = user ? user.password.split(":") : ["", ""];
  if (!user || !timingSafeEqual(hash(String(password ?? ""), salt), Buffer.from(saved, "hex"))) {
    return res.status(401).send("Wrong email or password");
  }
  // The frontend reads this token only for its expiry date. It is not signed,
  // so do not use it to protect private data.
  const token = Buffer.from(
    JSON.stringify({ id: user.id, exp: Date.now() + 86400000 })
  ).toString("base64");
  res.json({ token, user: { email: user.email, name: user.name } });
}));

app.post("/api/auth/logout", (_req, res) => res.json({ success: true }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).send("Server error");
});

app.listen(5000, () => console.log("Backend running on port 5000"));
