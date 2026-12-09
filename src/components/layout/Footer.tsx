"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  HelpCircle,
  Instagram,
  Facebook,
  MessageSquare,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupportModal } from "@/components/support-modal";

/**
 * Fill these in with HK Roast Dynasty's real details.
 * Anything left empty ("") is hidden automatically, so no wrong info is shown.
 */
const CONTACT = {
  address: "",
  mapUrl: "", // optional: Google Maps link for the address
  phone: "",
  email: "",
};

const SOCIALS = {
  instagram: "",
  facebook: "",
};

const HOURS = ["Mon - Thu: 11AM - 2AM", "Fri - Sun: 11AM - 4AM"];

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About Us" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

const contactRowClass =
  "group flex items-start gap-3 text-sm text-neutral-700 transition-colors hover:text-black";
const iconBoxClass =
  "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-900 transition-colors group-hover:border-black";
const headingClass = "mb-5 text-base font-semibold text-neutral-900";

const Footer = () => {
  const pathname = usePathname();
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const socialLinks = [
    { href: SOCIALS.instagram, label: "Instagram", Icon: Instagram },
    { href: SOCIALS.facebook, label: "Facebook", Icon: Facebook },
  ].filter((s) => s.href);

  return (
    <>
      <footer className="border-t border-neutral-300 bg-neutral-100 text-neutral-800">
        <div className="container mx-auto px-4 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr] lg:gap-12">
            {/* Brand */}
            <div>
              <Link
                href="/"
                aria-label="HK Roast Dynasty home"
                className="inline-block"
              >
                <Image
                  src="/hk-roast-dynasty-logo.png"
                  alt="HK Roast Dynasty"
                  width={300}
                  height={200}
                  className="h-32 w-auto object-contain mix-blend-multiply md:h-40"
                />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-600">
                Hong Kong-style roast meats and Cantonese favorites. Order
                online, book a table, or send us a message.
              </p>

              {socialLinks.length > 0 && (
                <div className="mt-6 flex gap-3">
                  {socialLinks.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-black hover:bg-black hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quick links */}
            <nav aria-label="Footer">
              <h3 className={headingClass}>Quick links</h3>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-700 transition-colors hover:text-black hover:underline underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <h3 className={headingClass}>Contact</h3>
              <div className="space-y-4">
                {CONTACT.address &&
                  (CONTACT.mapUrl ? (
                    <a
                      href={CONTACT.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={contactRowClass}
                    >
                      <span className={iconBoxClass}>
                        <MapPin className="h-4 w-4" />
                      </span>
                      <span className="pt-2">{CONTACT.address}</span>
                    </a>
                  ) : (
                    <div className={contactRowClass}>
                      <span className={iconBoxClass}>
                        <MapPin className="h-4 w-4" />
                      </span>
                      <span className="pt-2">{CONTACT.address}</span>
                    </div>
                  ))}

                {CONTACT.phone && (
                  <a
                    href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}
                    className={contactRowClass}
                  >
                    <span className={iconBoxClass}>
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="pt-2">{CONTACT.phone}</span>
                  </a>
                )}

                {CONTACT.email && (
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className={contactRowClass}
                  >
                    <span className={iconBoxClass}>
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="pt-2">{CONTACT.email}</span>
                  </a>
                )}

                <Link href="/contact" className={contactRowClass}>
                  <span className={iconBoxClass}>
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <span className="pt-2">Send us a message</span>
                </Link>
              </div>
            </div>

            {/* Support + hours */}
            <div>
              <h3 className={headingClass}>Support</h3>
              <p className="text-sm leading-relaxed text-neutral-600">
                Need help with a reservation, an order or anything else? We're
                happy to help.
              </p>
              <Button
                onClick={() => setIsSupportModalOpen(true)}
                className="mt-4 h-11 w-full gap-2 rounded-xl bg-black font-semibold text-white shadow-md transition-colors hover:bg-neutral-800"
              >
                <HelpCircle className="h-5 w-5" />
                Get support
              </Button>

              <div className="mt-5 rounded-xl border border-neutral-300 bg-white p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-neutral-900">
                  <Clock className="h-4 w-4" />
                  Opening hours
                </p>
                {HOURS.map((line) => (
                  <p key={line} className="text-sm text-neutral-700">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 border-t border-neutral-300 pt-6 text-center text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} HK Roast Dynasty. All rights
            reserved.
          </div>
        </div>
      </footer>

      <SupportModal
        open={isSupportModalOpen}
        onOpenChange={setIsSupportModalOpen}
      />
    </>
  );
};

export default Footer;
