"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: readonly { readonly label: string; readonly link: string }[];
  theme: "dark" | "light";
}

export default function MobileMenu({
  isOpen,
  onClose,
  navItems,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] w-full min-h-screen overflow-y-auto flex flex-col justify-between p-6 pt-24 pb-10 bg-neutral-950 text-white"
        >
          {/* Navigation Links */}
          <nav className="flex-grow flex flex-col justify-center items-start my-6">
            <ul className="space-y-4 w-full">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.link}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                >
                  <Link
                    href={item.link}
                    onClick={onClose}
                    className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase block py-1 text-white hover:text-gray-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Footer / Legal */}
          <div className="flex flex-col gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 border-t border-white/15 pt-6">
            <div className="flex gap-6">
              <Link
                href="/legal/privacy"
                onClick={onClose}
                className="hover:text-white hover:underline"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                onClick={onClose}
                className="hover:text-white hover:underline"
              >
                Terms
              </Link>
            </div>
            <p>
              &copy; {new Date().getFullYear()} Permitas. All Rights Reserved.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
