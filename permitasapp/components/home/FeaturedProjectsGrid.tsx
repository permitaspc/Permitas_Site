"use client";

import Link from "next/link";
import NextImage from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CustomProjectCursor from "@/components/global/CustomProjectCursor";

interface FeaturedProjectData {
  slug: string;
  entry: {
    title: string;
    category: string;
    status: string;
    coverImage: string | null;
    location?: string;
    year?: string;
  };
}

interface FeaturedProjectsGridProps {
  projects: FeaturedProjectData[];
}

const cardPalettes = [
  "bg-[#1C1F22] text-white", // Deep architectural charcoal
  "bg-[#B84F2D] text-white", // Warm terracotta
  "bg-[#13464C] text-white", // Deep slate teal
];

export default function FeaturedProjectsGrid({
  projects,
}: FeaturedProjectsGridProps) {
  const [isCursorActive, setIsCursorActive] = useState(false);

  if (projects.length === 0) {
    return (
      <div className="text-center py-14 border border-dashed border-white/20">
        <p className="text-gray-500 text-sm">No projects found.</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <CustomProjectCursor isActive={isCursorActive} />
      <div className="flex flex-col gap-5 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            palette={cardPalettes[index % cardPalettes.length]}
            onHoverChange={setIsCursorActive}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  palette,
  onHoverChange,
}: {
  project: FeaturedProjectData;
  index: number;
  palette: string;
  onHoverChange: (isHovered: boolean) => void;
}) {
  const metaParts = [
    project.entry.category,
    project.entry.location,
    project.entry.year,
  ].filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className="relative"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group grid grid-cols-1 md:grid-cols-12 border border-white/15 hover:border-white/50 transition-colors overflow-hidden"
      >
        {/* Left: Solid Architectural Colour Block */}
        <div
          className={`md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 ${palette}`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/80">
              • {project.entry.status || "Project"}
            </span>
            <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 shrink-0">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-tight mb-2">
              {project.entry.title}
            </h3>
            {metaParts.length > 0 && (
              <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-white/75">
                {metaParts.join(" · ")}
              </p>
            )}
          </div>
        </div>

        {/* Right: Full-Bleed Architectural Render */}
        <div className="md:col-span-7 relative aspect-[16/10] md:aspect-auto md:min-h-[260px] bg-neutral-900 overflow-hidden">
          {project.entry.coverImage ? (
            <NextImage
              src={project.entry.coverImage}
              alt={project.entry.title}
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-tr from-neutral-800 to-neutral-900 group-hover:scale-105 transition-transform duration-700" />
          )}
        </div>
      </Link>
    </motion.div>
  );
}
