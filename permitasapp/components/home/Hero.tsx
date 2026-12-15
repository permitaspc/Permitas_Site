"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface HeroProps {
  headline?: string;
  subhead?: string;
  videoFile?: string | null;
  videoUrl?: string;
  fallbackImage?: string | null;
}

export default function Hero({ headline, subhead }: HeroProps) {
  const textHeadline = headline || (
    <>
      Bringing Your <br />
      <span className="text-gray-400">Vision to Life.</span>
    </>
  );
  const textSubhead =
    subhead || "Expert Planning & Building Control Support Across England";

  return (
    <section className="relative w-full bg-black text-white pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-44 md:pb-28 px-5 sm:px-6 md:px-12">
      <div className="container mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-5 sm:mb-6 uppercase leading-[1.05]">
            {typeof headline === "string" ? headline : textHeadline}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {textSubhead}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href="#project-checker"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3.5 text-xs sm:text-sm font-bold tracking-widest hover:bg-gray-200 transition-colors uppercase"
            >
              Check Your Project
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/80 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-widest hover:bg-white hover:text-black transition-colors uppercase"
            >
              Free Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
