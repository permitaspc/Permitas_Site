"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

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
  const y = useTransform(scrollY, [0, 1000], [0, 400]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const yPos = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y: yPos });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden bg-black text-white flex items-center justify-center"
    >
      {/* Video Background Layer */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/45 z-10" />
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

      {/* Interactive Mouse Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.10), transparent 60%)`,
        }}
      />

      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Content Layer */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-gray-200 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            England-Wide Planning &amp; Building Control
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 uppercase leading-none">
            {typeof headline === "string" ? headline : textHeadline}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto uppercase tracking-widest font-mono">
            {textSubhead}
          </p>

          {/* Dual Interactive CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#project-checker"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-3.5 text-sm font-bold tracking-widest hover:bg-gray-200 transition-all duration-300 uppercase"
            >
              Check Your Project
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/80 px-8 py-3.5 text-sm font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 uppercase"
            >
              Free Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Cue */}
      <motion.a
        href="#project-checker"
        aria-label="Scroll to project checker"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}
