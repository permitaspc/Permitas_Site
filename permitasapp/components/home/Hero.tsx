"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface HeroProps {
  headline?: string;
  subhead?: string;
  videoFile?: string | null;
  videoUrl?: string;
  fallbackImage?: string | null;
}

export default function Hero({
  headline,
  subhead,
  videoFile,
  videoUrl,
}: HeroProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const textHeadline = headline || (
    <>
      Bringing Your <br />
      <span className="text-gray-400">Vision to Life.</span>
    </>
  );
  const textSubhead =
    subhead || "Expert Planning & Building Control Support Across England";
  const videoSrc =
    videoFile ||
    videoUrl ||
    "https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4";

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const yPos = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y: yPos });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[82svh] md:h-[92vh] w-full overflow-hidden bg-black text-white flex items-center justify-center pt-20 pb-14"
    >
      {/* Video Background Layer */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-60" : "opacity-0"
          }`}
          src={videoSrc}
        />
        {!videoLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />
        )}
      </motion.div>

      {/* Interactive Mouse Spotlight (Desktop) */}
      <div
        className="pointer-events-none absolute inset-0 z-10 hidden md:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.10), transparent 60%)`,
        }}
      />

      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Content Layer */}
      <div className="relative z-20 container mx-auto px-5 sm:px-6 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 sm:mb-6 uppercase leading-[1.05]">
            {typeof headline === "string" ? headline : textHeadline}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {textSubhead}
          </p>

          {/* Dual Interactive CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href="#project-checker"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3.5 text-xs sm:text-sm font-bold tracking-widest hover:bg-gray-200 transition-all duration-300 uppercase"
            >
              Check Your Project
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/80 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 uppercase"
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
