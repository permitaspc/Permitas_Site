"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Home,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";

type PropertyType = "house" | "flat" | "commercial";
type ProjectScope =
  | "extension"
  | "loft"
  | "outbuilding"
  | "change-of-use"
  | "internal";
type Constraint = "standard" | "protected" | "unsure";

interface Recommendation {
  badge: string;
  title: string;
  summary: string;
  timeline: string;
  needsBuildingRegs: boolean;
  serviceHref: string;
  serviceLabel: string;
}

function getRecommendation(
  property: PropertyType,
  scope: ProjectScope,
  constraint: Constraint,
): Recommendation {
  if (scope === "internal") {
    return {
      badge: "Technical Compliance",
      title: "Building Regulations Drawings Required",
      summary:
        constraint === "protected"
          ? "Internal structural alterations generally do not need planning permission, unless your property is a Listed Building (which requires Listed Building Consent). Building Regulations approval is still required for structural, fire, or layout changes."
          : "Internal structural alterations (like removing load-bearing walls or reconfiguring layouts) typically do not need planning permission, but do require Building Regulations drawings and Building Control sign-off.",
      timeline: "2–3 weeks for technical drawings",
      needsBuildingRegs: true,
      serviceHref: "/services/building-regulations",
      serviceLabel: "Explore Building Regulations",
    };
  }

  if (scope === "change-of-use") {
    return {
      badge: "Change of Use / Prior Approval",
      title:
        property === "commercial"
          ? "Class MA Prior Approval or Full Planning"
          : "Change of Use Planning Assessment",
      summary:
        "Changing between residential, HMO, or commercial uses in England depends on Use Classes, Article 4 Directions, and floorspace rules. Many Class E to residential conversions qualify for Prior Approval (Class MA), while others require full planning.",
      timeline: "2–4 weeks drawings & statements · ~8 weeks council decision",
      needsBuildingRegs: true,
      serviceHref: "/services/change-of-use",
      serviceLabel: "Explore Change of Use",
    };
  }

  if (property === "flat" || property === "commercial" || constraint === "protected") {
    return {
      badge: "Full Planning Recommended",
      title: "Full Planning Application Likely Required",
      summary:
        property === "flat"
          ? "Flats and maisonettes do not benefit from standard residential Permitted Development rights in England, so extensions, roof alterations, and external changes normally require a Full Planning Application."
          : constraint === "protected"
            ? "Properties in Conservation Areas, National Parks, AONBs, or Listed Buildings have restricted Permitted Development rights. A Full Planning Application (and Heritage Statement if listed) is typically required."
            : "Commercial extensions and external alterations usually require a Full Planning Application tailored to local council policy.",
      timeline: "2–3 weeks for drawings · ~8 weeks council decision",
      needsBuildingRegs: true,
      serviceHref: "/services/planning-applications",
      serviceLabel: "Explore Planning Applications",
    };
  }

  return {
    badge:
      constraint === "unsure"
        ? "Eligibility Check Recommended"
        : "Likely Permitted Development",
    title: "Permitted Development + Lawful Development Certificate",
    summary:
      "Most standard single-storey rear extensions, rear dormer lofts, and garden outbuildings on houses in England fall under Permitted Development—provided size, height, and boundary limits are met. We recommend securing a Lawful Development Certificate (LDC) as legal proof.",
    timeline: "1–2 weeks for drawings · ~8 weeks for LDC",
    needsBuildingRegs: scope !== "outbuilding",
    serviceHref: "/services/permitted-development",
    serviceLabel: "Explore Permitted Development",
  };
}

export default function PlanningChecker() {
  const [property, setProperty] = useState<PropertyType | null>(null);
  const [scope, setScope] = useState<ProjectScope | null>(null);
  const [constraint, setConstraint] = useState<Constraint | null>(null);

  const step = !property ? 1 : !scope ? 2 : !constraint ? 3 : 4;
  const result =
    property && scope && constraint
      ? getRecommendation(property, scope, constraint)
      : null;

  const reset = () => {
    setProperty(null);
    setScope(null);
    setConstraint(null);
  };

  return (
    <section
      id="project-checker"
      className="bg-neutral-950 text-white py-14 md:py-20 px-5 sm:px-6 md:px-12 border-t border-white/10"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-3">
              Interactive Scope Checker · England
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
              Do I Need Planning Permission?
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  if (n === 1) reset();
                  if (n === 2 && property) {
                    setScope(null);
                    setConstraint(null);
                  }
                  if (n === 3 && property && scope) {
                    setConstraint(null);
                  }
                }}
                className={`h-8 px-3 text-xs font-mono border transition-colors ${
                  step === n
                    ? "border-white bg-white text-black font-bold"
                    : step > n
                      ? "border-white/40 text-white hover:border-white"
                      : "border-white/15 text-gray-500 cursor-default"
                }`}
              >
                0{n}
              </button>
            ))}
            {(property || scope || constraint) && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-white ml-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="border border-white/15 bg-black/60 p-5 sm:p-8 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-xl md:text-2xl font-bold mb-6">
                  1. What type of property is it?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      id: "house" as const,
                      label: "House / Bungalow",
                      desc: "Detached, semi-detached, or terraced house",
                      Icon: Home,
                    },
                    {
                      id: "flat" as const,
                      label: "Flat / Maisonette",
                      desc: "Converted or purpose-built apartment",
                      Icon: Building2,
                    },
                    {
                      id: "commercial" as const,
                      label: "Commercial / Mixed-Use",
                      desc: "Shop, office, unit, or mixed property",
                      Icon: Building2,
                    },
                  ].map(({ id, label, desc, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setProperty(id)}
                      className="group text-left border border-white/20 p-6 hover:border-white hover:bg-white/5 transition-all"
                    >
                      <Icon className="w-5 h-5 text-gray-400 group-hover:text-white mb-4 transition-colors" />
                      <div className="text-lg font-bold mb-1 flex items-center justify-between">
                        {label}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="text-sm text-gray-400">{desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-xl md:text-2xl font-bold mb-6">
                  2. What are you planning to do?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      id: "extension" as const,
                      label: "House Extension",
                      desc: "Rear, side, wrap-around, or two-storey",
                    },
                    {
                      id: "loft" as const,
                      label: "Loft Conversion",
                      desc: "Dormer, hip-to-gable, or roof lights",
                    },
                    {
                      id: "outbuilding" as const,
                      label: "Outbuilding / Garden Room",
                      desc: "Home office, annex, or studio",
                    },
                    {
                      id: "change-of-use" as const,
                      label: "Change of Use / HMO",
                      desc: "Commercial to flats, HMO, or Class E",
                    },
                    {
                      id: "internal" as const,
                      label: "Internal Structural Work",
                      desc: "Load-bearing walls or layout remodel",
                    },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScope(item.id)}
                      className="group text-left border border-white/20 p-5 hover:border-white hover:bg-white/5 transition-all"
                    >
                      <div className="text-base font-bold mb-1 flex items-center justify-between">
                        {item.label}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-xl md:text-2xl font-bold mb-6">
                  3. Any site constraints?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      id: "standard" as const,
                      label: "Standard Residential Area",
                      desc: "No conservation area or listed status",
                    },
                    {
                      id: "protected" as const,
                      label: "Conservation / Listed / AONB",
                      desc: "Heritage, Article 4, or Green Belt",
                    },
                    {
                      id: "unsure" as const,
                      label: "Not Sure Yet",
                      desc: "We can check your postcode for you",
                    },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setConstraint(item.id)}
                      className="group text-left border border-white/20 p-6 hover:border-white hover:bg-white/5 transition-all"
                    >
                      <ShieldAlert className="w-5 h-5 text-gray-400 group-hover:text-white mb-4 transition-colors" />
                      <div className="text-lg font-bold mb-1 flex items-center justify-between">
                        {item.label}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && result && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 bg-white text-black px-3 py-1 text-xs font-mono uppercase tracking-widest font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {result.badge}
                </div>

                <div>
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-3">
                    {result.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed max-w-3xl">
                    {result.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-6 text-xs font-mono uppercase tracking-wider text-gray-400 border-t border-white/10 pt-5">
                  <span>Typical Timeline: {result.timeline}</span>
                  <span>
                    Building Regulations:{" "}
                    {result.needsBuildingRegs
                      ? "Required before build"
                      : "Usually exempt under 30m²"}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
                  >
                    Get Fixed-Fee Quote
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={result.serviceHref}
                    className="inline-flex items-center justify-center gap-2 border border-white/40 px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-white hover:bg-white/5 transition-colors"
                  >
                    {result.serviceLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
