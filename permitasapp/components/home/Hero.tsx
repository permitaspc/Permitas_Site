"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface HeroProps {
  headline?: string;
  subhead?: string;
  videoFile?: string | null;
  videoUrl?: string;
  fallbackImage?: string | null;
}

const scrollStages = [
  {
    num: "01",
    title: "Measured Survey",
    detail: "Accurate existing plans & site constraints",
  },
  {
    num: "02",
    title: "Planning Drawings",
    detail: "Council-ready proposals for extensions & lofts",
  },
  {
    num: "03",
    title: "Building Control",
    detail: "Technical structural, fire & thermal packs",
  },
  {
    num: "04",
    title: "Approval & Build",
    detail: "Full Planning Portal management across England",
  },
];

export default function Hero({
  headline,
  subhead,
  videoFile,
  videoUrl,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [videoLoaded, setVideoLoaded] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Fade initial hero intro out gently as user scrolls into the 3D render walkthrough
  const introOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.28], [0, -32]);
  const stagesOpacity = useTransform(scrollYProgress, [0.12, 0.28], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollPct(Math.round(latest * 100));
    const idx = Math.min(
      scrollStages.length - 1,
      Math.floor(latest * scrollStages.length),
    );
    setActiveStage(idx);

    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      targetTimeRef.current = latest * video.duration;
    }
  });

  // Smooth RAF lerp for buttery frame-by-frame video scrubbing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Pause autoplay once loaded so scroll controls the render cleanly
    const handleLoaded = () => {
      setVideoLoaded(true);
      video.pause();
    };
    video.addEventListener("loadeddata", handleLoaded);

    const tick = () => {
      if (
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const diff = targetTimeRef.current - video.currentTime;
        if (Math.abs(diff) > 0.015) {
          video.currentTime += diff * 0.18;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      video.removeEventListener("loadeddata", handleLoaded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const yPos = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y: yPos });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-[175svh] md:h-[210vh] w-full bg-black text-white"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Scroll-Scrubbed 3D Video Render */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10" />
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              videoLoaded ? "opacity-75" : "opacity-0"
            }`}
            src={videoSrc}
          />
          {!videoLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-black" />
          )}
        </div>

        {/* Interactive Mouse Spotlight (Desktop) */}
        <div
          className="pointer-events-none absolute inset-0 z-10 hidden md:block"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.09), transparent 60%)`,
          }}
        />

        {/* Intro Hero Content (0% -> 28% scroll) */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="relative z-20 container mx-auto px-5 sm:px-6 text-center max-w-5xl"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 sm:mb-6 uppercase leading-[1.05]">
            {typeof headline === "string" ? headline : textHeadline}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {textSubhead}
          </p>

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

        {/* Scroll-Synced Floating Architectural Milestones */}
        <motion.div
          style={{ opacity: stagesOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-8 sm:bottom-10 z-20 px-4 sm:px-8"
        >
          <div className="container mx-auto max-w-5xl space-y-3">
            {/* Active Stage Card */}
            <div className="max-w-sm bg-black/75 backdrop-blur-md border border-white/20 p-4 sm:p-5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-gray-400">
                Stage {scrollStages[activeStage].num} · {scrollPct}%
              </div>
              <div className="text-lg sm:text-xl font-bold tracking-tight mt-0.5">
                {scrollStages[activeStage].title}
              </div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">
                {scrollStages[activeStage].detail}
              </div>
            </div>

            {/* Stage Progress Bar */}
            <div className="grid grid-cols-4 gap-2">
              {scrollStages.map((stage, i) => (
                <div
                  key={stage.num}
                  className={`border-t-2 pt-2 transition-colors duration-300 ${
                    i <= activeStage
                      ? "border-white text-white"
                      : "border-white/25 text-gray-500"
                  }`}
                >
                  <span className="block text-[10px] font-mono">
                    {stage.num}
                  </span>
                  <span className="hidden sm:block text-xs font-semibold truncate">
                    {stage.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
