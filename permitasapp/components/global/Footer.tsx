"use client";

import Link from "next/link";

interface FooterProps {
  contactEmail?: string;
  contactPhone?: string;
  socialInstagram?: string;
  socialFacebook?: string;
  whatsappNumber?: string;
  footerText?: string;
  siteTitle?: string;
  designedByText?: string;
  designedByLink?: string;
}

export default function Footer({
  contactEmail,
  contactPhone,
  socialInstagram,
  socialFacebook,
  whatsappNumber,
  footerText,
  siteTitle,
  designedByText,
  designedByLink,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappDigits = whatsappNumber?.replace(/\D/g, "");
  console.log(
    "[Debug] Rendering Global Footer, socialFacebook:",
    socialFacebook,
  );
  console.log("[Debug] Designed By Text:", designedByText);
  console.log("[Debug] Designed By Link:", designedByLink);

  return (
    <footer className="relative z-50 bg-black text-white px-5 sm:px-6 md:px-12 py-14 md:py-20 border-t border-white/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-14 md:mb-20">
          {/* Left: Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest text-gray-500 mb-6">
              MENU
            </h3>
            <nav className="flex flex-col gap-2 text-2xl md:text-3xl font-bold">
              <Link href="/" className="hover:text-gray-400 transition-colors">
                Home
              </Link>
              <Link
                href="/services"
                className="hover:text-gray-400 transition-colors"
              >
                Services
              </Link>
              <Link
                href="/guides"
                className="hover:text-gray-400 transition-colors"
              >
                Guides
              </Link>
              <Link
                href="/projects"
                className="hover:text-gray-400 transition-colors"
              >
                Work
              </Link>
              <Link
                href="/about"
                className="hover:text-gray-400 transition-colors"
              >
                About
              </Link>
              <Link
                href="/faq"
                className="hover:text-gray-400 transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="hover:text-gray-400 transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Right: Contact Info */}
          <div className="md:text-right space-y-12">
            <div>
              <h3 className="text-sm font-bold tracking-widest text-gray-500 mb-6">
                CONTACT
              </h3>
              <a
                href={`mailto:${contactEmail || "planning@permitas.co.uk"}`}
                className="block text-xl md:text-2xl hover:underline mb-2"
              >
                {contactEmail || "planning@permitas.co.uk"}
              </a>
              <a
                href={`tel:${contactPhone || "+447482789852"}`}
                className="block text-xl md:text-2xl hover:underline"
              >
                {contactPhone || "+44 7482 789852"}
              </a>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-widest text-gray-500 mb-6">
                SOCIAL
              </h3>
              <div className="flex md:justify-end gap-6 text-lg">
                {socialInstagram && (
                  <a
                    href={socialInstagram}
                    target="_blank"
                    className="hover:text-gray-400"
                  >
                    Instagram ↗
                  </a>
                )}
                {socialFacebook && (
                  <a
                    href={socialFacebook}
                    target="_blank"
                    className="hover:text-gray-400"
                  >
                    Facebook ↗
                  </a>
                )}
                {whatsappDigits && (
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-400"
                  >
                    WhatsApp ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Massive Footer Logo */}
        <div className="border-t border-white/20 pt-12">
          <h1 className="text-[15vw] leading-[0.8] font-bold tracking-tighter text-center md:text-left select-none">
            {siteTitle || "PERMITAS"}
          </h1>
          <div className="flex flex-col gap-3 md:flex-row md:justify-between text-[10px] sm:text-xs md:text-sm font-mono text-gray-500 mt-8 uppercase text-center md:text-left">
            <span className="leading-relaxed">
              © {currentYear} {footerText || "Permitas. All Rights Reserved."}
            </span>
            <div className="flex items-center justify-center md:justify-end gap-6">
              <Link
                href="/legal/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                className="hover:text-white transition-colors"
              >
                Terms
              </Link>
              <span>
                {designedByLink ? (
                  <a
                    href={designedByLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {designedByText || "Designed by Permitas"}
                  </a>
                ) : (
                  designedByText || "Designed by Permitas"
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
