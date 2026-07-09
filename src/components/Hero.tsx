import { Sparkles, Smartphone } from "lucide-react";
import Button from "./Button";
import heroImage from "../assets/hero-image.png";
import { APP_STORE_URL } from "../lib/constants";

type Props = {
  onGetStarted: () => void;
};

export default function Hero({ onGetStarted }: Props) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface pb-16 pt-32 sm:pt-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--color-primary)_12%,transparent),transparent)]"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary sm:text-sm">
          <Sparkles size={14} /> We're live! Pinpoint has officially launched
        </span>

        <h1 className="mt-6 text-3xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
          Ensure safe delivery of your goods{" "}
          <span className="text-primary">by easy tracking</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base text-muted sm:text-lg">
          Stay updated in real time. Secure, fast, and reliable delivery tracking
          from dispatch to doorstep.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" onClick={onGetStarted}>
            Get Started
          </Button>
          <Button
            size="lg"
            variant="secondary"
            icon={<Smartphone size={18} />}
            onClick={() => window.open(APP_STORE_URL, "_blank", "noopener,noreferrer")}
          >
            Download the Driver App
          </Button>
        </div>

        <div className="mt-14 w-full overflow-hidden rounded-2xl border border-line shadow-xl">
          <img src={heroImage} alt="Pinpoint delivery tracking" className="w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
