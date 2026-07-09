import { useState, type FormEvent } from "react";
import { X, CheckCircle2, Loader2 } from "lucide-react";
import Button from "./Button";

type Props = {
  open: boolean;
  onClose: () => void;
};

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function GetStartedModal({ open, onClose }: Props) {
  const [businessName, setBusinessName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  if (!open) return null;

  function reset() {
    setBusinessName("");
    setName("");
    setEmail("");
    setPhone("");
    setStatus("idle");
    setError("");
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!businessName.trim() || !name.trim() || !email.trim()) {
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
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: businessName.trim(),
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-4 top-4 text-muted hover:text-ink"
        >
          <X size={22} />
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 className="mb-4 text-primary" size={48} />
            <h3 className="text-xl font-bold text-ink">You're in!</h3>
            <p className="mt-2 text-sm text-muted">
              Thanks, {name.split(" ")[0]}. Our team will reach out to{" "}
              <span className="font-medium text-ink">{email}</span> shortly to get{" "}
              {businessName} set up.
            </p>
            <Button className="mt-6 w-full" onClick={handleClose}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <h3 className="mb-1 text-xl font-bold text-ink">Get started with Pinpoint</h3>
            <p className="mb-6 text-sm text-muted">
              Tell us about your business — we'll set up your account.
            </p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <Field
                label="Business Name"
                value={businessName}
                onChange={setBusinessName}
                placeholder="Enter your business name"
              />
              <Field label="Name" value={name} onChange={setName} placeholder="Enter your name" />
              <Field
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="Enter your email"
              />
              <Field
                label="Phone (optional)"
                type="tel"
                value={phone}
                onChange={setPhone}
                placeholder="Enter phone number"
                required={false}
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full"
                size="lg"
              >
                {status === "loading" ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-line px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}

