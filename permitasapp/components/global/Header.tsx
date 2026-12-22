"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import MobileMenu from "./MobileMenu";

interface HeaderProps {
  siteTitle?: string;
  logo?: string | null;
  navItems?: readonly { readonly label: string; readonly link: string }[];
}

export default function Header({ siteTitle, logo, navItems }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // The mobile menu follows page contrast.
  const isHome = pathname === "/";
  const mobileTheme = isHome ? "dark" : "light";

  const title = siteTitle || "Permitas";
  const menu = navItems?.length
    ? navItems
    : [
        { label: "Services", link: "/services" },
        { label: "Guides", link: "/guides" },
        { label: "Work", link: "/projects" },
        { label: "About", link: "/about" },
        { label: "FAQ", link: "/faq" },
        { label: "Contact", link: "/contact" },
      ];

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[70] text-white transition-all duration-300 ${
          isHome
            ? "bg-black/40 backdrop-blur-md"
            : "bg-black/90 backdrop-blur-md border-b border-white/10"
        }`}
      >
        <div className="glass-header">
          <div className="glass-header-content">
            <div className="flex justify-between items-center gap-4">
              {/* Brand / Logo */}
              <Link href="/" className="relative z-[70] shrink-0">
                {logo ? (
                  <div className="relative w-24 h-6 md:w-36 md:h-9">
                    <Image
                      src={logo}
                      alt={title}
                      fill
                      className="origin-left scale-200 object-contain object-left"
                      priority
                    />
                  </div>
                ) : (
                  <span className="text-base md:text-2xl font-bold tracking-tight uppercase">
                    {title}
                  </span>
                )}
              </Link>

              {/* Desktop Navigation (lg+ to prevent 768px tablet overflow) */}
              <nav className="hidden lg:block">
                <ul className="flex gap-6 xl:gap-8 text-base xl:text-lg font-medium tracking-wide uppercase">
                  {menu.map((item) => (
                    <li key={item.link}>
                      <Link
                        href={item.link}
                        className="hover:underline underline-offset-4 decoration-1 whitespace-nowrap"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Mobile / Tablet Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden relative z-[70] w-7.5 h-7.5 flex flex-col justify-center items-center gap-1 focus:outline-none"
                aria-label="Toggle Menu"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    // Open State: Solid Box (Square)
                    <motion.div
                      key="close"
                      initial={{ scale: 0, opacity: 0, rotate: -90 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0, opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.3 }}
                      className="w-4.5 h-4.5 bg-white"
                    />
                  ) : (
                    // Closed State: Equal Sign (Two lines)
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col gap-1"
                    >
                      <span className="block w-6 h-[2px] bg-white"></span>
                      <span className="block w-6 h-[2px] bg-white"></span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full Screen Mobile Menu Overlay */}
      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navItems={menu}
        theme={mobileTheme}
      />
    </>
  );
}
