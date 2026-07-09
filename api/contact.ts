import type { VercelRequest, VercelResponse } from "@vercel/node";

// Stub handler: validates the payload and returns 200 so the UI has a real
// success path. Wire this up to your CRM/email/DB of choice (e.g. Resend,
// Firestore, Airtable) before relying on it for real messages.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { fullName, email, message } = req.body ?? {};

  if (!fullName || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  console.log("[contact]", { fullName, email, message, at: new Date().toISOString() });

  return res.status(200).json({ ok: true });
}
