"use client";

import { motion } from "framer-motion";

interface MissionProps {
  line1?: string;
  line2?: string;
  line3?: string;
  body?: string;
}

export default function MissionStatement({
  line1,
  line2,
  line3,
  body,
}: MissionProps) {
  const pillars = [
    line1 || "Accurate Drawings",
    line2 || "Honest Guidance",
    line3 || "Better Outcomes",
  ];

  const missionCopy =
    body ||
    "From early feasibility to final submission, Permitas provides the drawings, planning insight and application support needed to give your project the best possible start.";

  return (
    <section className="bg-neutral-950 text-white py-14 md:py-20 px-5 sm:px-6 md:px-12 border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="border border-white/15 bg-black/50 p-5 sm:p-6"
            >
              <span className="block text-xs font-mono text-gray-500 mb-2">
                0{idx + 1}
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
                {pillar}
              </h2>
            </motion.div>
          ))}
        </div>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
          {missionCopy}
        </p>
      </div>
    </section>
  );
}
