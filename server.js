// Node server for platforms that host this as a Web Service rather than a
// static site (e.g. Render). Serves the Vite build and implements the same
// /api/lead and /api/contact endpoints as the Vercel functions in api/.
// On Vercel, this file is unused — api/*.ts is used instead.
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "dist")));

app.post("/api/lead", (req, res) => {
  const { businessName, name, email, phone } = req.body ?? {};
  if (!businessName || !name || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  console.log("[lead]", { businessName, name, email, phone, at: new Date().toISOString() });
  res.status(200).json({ ok: true });
});

app.post("/api/contact", (req, res) => {
  const { fullName, email, message } = req.body ?? {};
  if (!fullName || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  console.log("[contact]", { fullName, email, message, at: new Date().toISOString() });
  res.status(200).json({ ok: true });
});

app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Pinpoint landing running on port ${PORT}`);
});
