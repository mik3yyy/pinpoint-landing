import { Building2, MapPinned, ShieldCheck, type LucideIcon } from "lucide-react";

type Solution = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const SOLUTIONS: Solution[] = [
  {
    icon: Building2,
    title: "Branded Delivery Experience",
    description:
      "Give your business a professional edge with custom tracking pages, logos, and real-time updates that reinforce trust and loyalty at every touchpoint.",
  },
  {
    icon: MapPinned,
    title: "Live, Reliable Tracking",
    description:
      "Empower your customers and dispatch team with accurate GPS tracking, status updates, and ETAs — all refreshed in real-time and visible without logging in.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Delivery & Rider Transparency",
    description:
      "Customers can verify completed deliveries, view rider details, and leave feedback — driving transparency, accountability, and a smooth last-mile experience.",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="bg-surface px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl">
            Solutions for every delivery
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-primary" />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-[0_8px_24px_-8px_rgba(74,144,226,0.25)] transition-transform hover:-translate-y-1"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Icon className="text-primary" size={30} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
