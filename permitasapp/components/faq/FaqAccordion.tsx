"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search } from "lucide-react";

export interface FaqAccordionItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  serviceSlug?: string;
}

interface FaqAccordionProps {
  items: FaqAccordionItem[];
  showSearch?: boolean;
}

export default function FaqAccordion({
  items,
  showSearch = true,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(
      new Set(
        items.map((item) => item.category).filter((c): c is string => Boolean(c)),
      ),
    ),
  ];

  const filtered = items.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {showSearch && items.length > 2 && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search planning, building regs, permitted development..."
              className="w-full border border-black/15 pl-11 pr-4 py-3.5 text-sm bg-white focus:outline-none focus:border-black transition-colors"
            />
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${
                    selectedCategory === cat
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-600 border-black/15 hover:border-black"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="border border-black/10 p-8 text-center text-gray-500 text-sm">
          No matching questions found. Try clearing your search or{" "}
          <Link href="/contact" className="underline text-black">
            ask us directly
          </Link>
          .
        </div>
      ) : (
        <div className="divide-y divide-black/10 border-y border-black/15">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left group"
                >
                  <div>
                    {item.category && (
                      <span className="block text-[11px] font-mono uppercase tracking-widest text-gray-400 mb-1.5">
                        {item.category}
                      </span>
                    )}
                    <span className="text-lg md:text-xl font-bold tracking-tight group-hover:text-gray-600 transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <span className="w-8 h-8 border border-black/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-black transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-12 text-gray-700 leading-relaxed space-y-3">
                        <p>{item.answer}</p>
                        {item.serviceSlug && (
                          <Link
                            href={`/services/${item.serviceSlug}`}
                            className="inline-block text-xs font-mono uppercase tracking-wider underline underline-offset-4 text-black hover:text-gray-600"
                          >
                            Explore {item.category || "Service"} →
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
