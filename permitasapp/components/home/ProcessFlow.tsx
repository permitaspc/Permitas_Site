"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const defaultSteps = [
  {
    title: "Consultation",
    description:
      "Share your address and idea. Get clear feedback on viability, timeline, and fixed fees.",
  },
  {
    title: "Survey & Brief",
    description:
      "We capture a detailed brief and accurate site measurements to start on solid ground.",
  },
  {
    title: "Design Strategy",
    description:
      "We prepare layouts and elevations balancing your goals with local planning policy.",
  },
  {
    title: "Drawing Pack",
    description:
      "Complete, scaled planning and building control drawings checked against regulations.",
  },
  {
    title: "Submission",
    description:
      "We submit via the Planning Portal and act as your agent for all council queries.",
  },
  {
    title: "Approval & Next Steps",
    description:
      "We explain the decision and guide you smoothly into Building Regulations or build.",
  },
];

interface StepItem {
  title: string;
  description: string;
}

interface ProcessFlowProps {
  steps?: readonly StepItem[];
}

export default function ProcessFlow({ steps }: ProcessFlowProps) {
  const displaySteps = steps && steps.length > 0 ? steps : defaultSteps;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-black text-white py-14 md:py-20 px-5 sm:px-6 md:px-12 border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 md:mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
            Our Process
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter leading-[1.08]">
            From concept to approval,{" "}
            <span className="text-gray-500">we handle every step.</span>
          </h3>
        </div>

        {/* Mobile: Interactive Step Tabs + Active Card */}
        <div className="md:hidden space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {displaySteps.map((step, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`px-3 py-2.5 text-left border transition-colors ${
                  activeStep === i
                    ? "bg-white text-black border-white"
                    : "bg-neutral-950 text-gray-400 border-white/15"
                }`}
              >
                <span className="block text-[10px] font-mono">0{i + 1}</span>
                <span className="block text-xs font-bold truncate">
                  {step.title}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border border-white/20 bg-neutral-950 p-6"
            >
              <span className="text-xs font-mono text-gray-400 block mb-2">
                STEP 0{activeStep + 1} OF 0{displaySteps.length}
              </span>
              <h4 className="text-2xl font-bold uppercase tracking-tight mb-2">
                {displaySteps[activeStep]?.title}
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {displaySteps[activeStep]?.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop: Compact 3x2 Interactive Grid */}
        <div className="hidden md:grid grid-cols-3 gap-5">
          {displaySteps.map((step, i) => (
            <div
              key={i}
              onMouseEnter={() => setActiveStep(i)}
              className={`border p-6 transition-colors ${
                activeStep === i
                  ? "border-white bg-neutral-950"
                  : "border-white/15 bg-black hover:border-white/40"
              }`}
            >
              <span className="text-xs font-mono text-gray-500 block mb-3">
                STEP 0{i + 1}
              </span>
              <h4 className="text-xl font-bold uppercase tracking-tight mb-2">
                {step.title}
              </h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
