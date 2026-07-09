import {
  ShieldCheck,
  Truck,
  Target,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import deliveryMan from "../assets/delivery-man.png";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Improved Customer Confidence",
    description:
      "Keep your customers informed in real time with accurate delivery updates — no more missed or late orders.",
  },
  {
    icon: Truck,
    title: "Real-Time Delivery Tracking",
    description:
      "Track every delivery live on the map with updates refreshed every few seconds — from dispatch to doorstep.",
  },
  {
    icon: Target,
    title: "Enhanced Brand Experience",
    description:
      "Stand out from the competition by offering seamless, transparent delivery that builds trust and loyalty.",
  },
  {
    icon: BarChart3,
    title: "Actionable Insights & Analytics",
    description:
      "Make smarter business decisions with detailed delivery data, rider performance insights, and operational metrics.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary sm:text-sm">
            WHY CHOOSE US
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            THE <span className="text-primary">BEST</span> TRACKERS AROUND
          </h2>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={deliveryMan}
              alt="Pinpoint delivery rider"
              className="mx-auto max-h-[420px] w-full object-contain"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="text-primary" size={22} />
                </div>
                <h3 className="mb-2 text-sm font-bold tracking-wide text-ink">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
