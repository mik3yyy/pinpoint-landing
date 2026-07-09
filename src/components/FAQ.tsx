import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How does real-time delivery tracking work?",
    answer:
      "Our platform uses GPS to update rider locations every few seconds. Customers and dispatchers can view live delivery progress on a shared map — no app or login required.",
  },
  {
    question: "Can I customize the delivery tracking page with my brand?",
    answer:
      "Yes. Pinpoint lets businesses add their logo, brand colors, and messaging to the customer tracking page for a seamless, on-brand experience.",
  },
  {
    question: "What types of businesses can use Pinpoint?",
    answer:
      "Pinpoint is perfect for any business that offers deliveries — from restaurants, pharmacies, and retail stores to logistics companies and e-commerce brands. If you need to track riders and keep customers informed in real time, Pinpoint is built for you.",
  },
  {
    question: "How do I get started with Pinpoint?",
    answer:
      'Just click "Get Started" and tell us a bit about your business. Our team will reach out to set up your account and get your deliveries tracked in no time.',
  },
  {
    question: "What is the Pinpoint Driver app?",
    answer:
      "Pinpoint Driver is our companion app for delivery personnel. It lets riders view their delivery schedule, navigate to recipients, and update delivery status in real time. It's available now on the App Store for authorized Pinpoint drivers.",
  },
  {
    question: "How does Pinpoint improve communication during deliveries?",
    answer:
      "Dispatchers can assign tasks instantly, riders can update order statuses, and customers receive accurate ETAs — all in real time, reducing confusion and missed deliveries.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            Get answers to common questions about Pinpoint
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-line"
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-ink">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`shrink-0 text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    size={20}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
