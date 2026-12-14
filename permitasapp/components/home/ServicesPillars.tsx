"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const defaultServices = [
  {
    title: "Planning Applications",
    description:
      "Planning drawings, building regulations advice and complete council submissions for extensions, loft conversions and change of use.",
    linkUrl: "/services/planning-applications",
  },
  {
    title: "Building Regulations Drawings",
    description:
      "Detailed technical drawings ensuring structure, fire safety, and insulation meet all UK building regulations approval standards.",
    linkUrl: "/services/building-regulations",
  },
  {
    title: "Permitted Development",
    description:
      "Expert assessment of your property rights to fast-track extensions and conversions without full planning permission requirements.",
    linkUrl: "/services/permitted-development",
  },
  {
    title: "Change of Use",
    description:
      "Strategic advice and statements for commercial-to-residential conversions and other usage class changes.",
    linkUrl: "/services/change-of-use",
  },
];

interface ServiceItem {
  title: string;
  description: string;
  linkUrl?: string;
}

interface ServicesPillarsProps {
  services?: readonly ServiceItem[];
}

export default function ServicesPillars({ services }: ServicesPillarsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const displayServices =
    services && services.length > 0 ? services : defaultServices;

  return (
    <section className="bg-neutral-950 text-white py-14 md:py-20 px-5 sm:px-6 md:px-12 border-t border-white/10">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter">
            We handle the paperwork.
            <br />
            You focus on the build.
          </h3>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
          >
            View All Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex flex-col">
          {displayServices.map((service, index) => {
            const id = `0${index + 1}`;
            const isActive = activeIndex === index;
            const href = service.linkUrl || "/services";

            return (
              <Link
                key={index}
                href={href}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className="group block border-t border-white/20 py-5 md:py-7 relative overflow-hidden focus:outline-none"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
                  <div className="flex items-baseline gap-6 md:w-1/2">
                    <span
                      className={`font-mono text-sm transition-colors duration-300 ${
                        isActive ? "text-white" : "text-gray-500"
                      }`}
                    >
                      {id}
                    </span>
                    <h4
                      className={`text-2xl md:text-4xl font-bold uppercase tracking-tight transition-transform duration-300 ${
                        isActive ? "translate-x-3 text-white" : "text-gray-200"
                      }`}
                    >
                      {service.title}
                    </h4>
                  </div>

                  <div className="md:w-1/2 flex items-center justify-between gap-6">
                    <div className="flex-1 overflow-hidden">
                      <div className="hidden md:block">
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                            >
                              <p className="text-gray-300 max-w-lg text-sm leading-relaxed">
                                {service.description}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <p className="md:hidden text-gray-400 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 border transition-all duration-300 shrink-0 ${
                        isActive
                          ? "border-white bg-white text-black rotate-0"
                          : "border-white/20 text-gray-400 group-hover:border-white"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div
                  className={`absolute inset-0 bg-white/[0.04] transition-opacity duration-300 pointer-events-none ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
          <div className="border-t border-white/20" />
        </div>
      </div>
    </section>
  );
}
