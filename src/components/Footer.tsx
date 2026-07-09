import { Smartphone } from "lucide-react";
import logo from "../assets/main-logo.svg";
import instagramIcon from "../assets/instagram.svg";
import tiktokIcon from "../assets/tiktok.svg";
import linkedinIcon from "../assets/linkedin.svg";
import { APP_STORE_URL, NAV_LINKS, SOCIAL_LINKS } from "../lib/constants";

const SOCIALS = [
  { icon: instagramIcon, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { icon: tiktokIcon, href: SOCIAL_LINKS.tiktok, label: "TikTok" },
  { icon: linkedinIcon, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-white px-5 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <img src={logo} alt="Pinpoint" className="h-8 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              The best delivery tracking platform for modern businesses.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full bg-surface transition-colors hover:bg-primary"
                >
                  <img
                    src={icon}
                    alt=""
                    className="h-[18px] w-[18px] transition-[filter] group-hover:brightness-0 group-hover:invert"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold text-ink">Company</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted hover:text-primary">
                    {link.label === "Home" ? "Get Started" : link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-semibold text-ink">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#contact" className="text-sm text-muted hover:text-primary">
                  Message Us
                </a>
              </li>
              <li>
                <a href="#faq" className="text-sm text-muted hover:text-primary">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-muted hover:text-primary"
                >
                  <Smartphone size={14} /> Download Driver App
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-8 text-center text-sm text-muted">
          ©{new Date().getFullYear()}, Pinpoint. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
