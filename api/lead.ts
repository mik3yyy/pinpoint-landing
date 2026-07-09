import type { VercelRequest, VercelResponse } from "@vercel/node";

// Stub handler: validates the payload and returns 200 so the UI has a real
// success path. Wire this up to your CRM/email/DB of choice (e.g. Resend,
// Firestore, Airtable) before relying on it for real leads.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { businessName, name, email, phone } = req.body ?? {};

  if (!businessName || !name || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  console.log("[lead]", { businessName, name, email, phone, at: new Date().toISOString() });

  return res.status(200).json({ ok: true });
}
