import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import Button from "./Button";

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill all required fields.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email.");
      return;
    }
    setError("");
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: fullName.trim(), email: email.trim(), message: message.trim() }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setFullName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="bg-surface px-5 py-24">
      <div className="mx-auto max-w-lg text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Send Us a Message</h2>
        <p className="mt-4 text-sm text-muted sm:text-base">
          Have questions or feedback? We'd love to hear from you
        </p>

        <form className="mt-10 space-y-4 text-left" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">Full Name</span>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help you..."
              rows={5}
              className="w-full resize-none rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {status === "success" && (
            <p className="text-sm font-medium text-primary">Message sent successfully!</p>
          )}

          <Button type="submit" size="lg" disabled={status === "loading"} className="w-full">
            {status === "loading" ? <Loader2 className="animate-spin" size={18} /> : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
