import Link from "next/link";
import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { reader } from "@/app/lib/keystatic";
import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion, {
  type FaqAccordionItem,
} from "@/components/faq/FaqAccordion";
import {
  buildMetadata,
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
} from "@/app/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Planning & Building Regulations FAQs",
  description:
    "Answers to common questions about planning applications, building regulations drawings, permitted development rights, and change of use in England.",
  path: "/faq",
});

type DocumentNode = {
  type?: string;
  text?: string;
  children?: DocumentNode[];
};

function extractPlainText(nodes: unknown): string {
  if (!Array.isArray(nodes)) return "";
  return nodes
    .map((node: DocumentNode) => {
      if (typeof node.text === "string") return node.text;
      if (Array.isArray(node.children)) return extractPlainText(node.children);
      return "";
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export default async function FaqPage() {
  const [cmsFaqs, services] = await Promise.all([
    reader.collections.faqs.all().catch(() => []),
    reader.collections.services.all().catch(() => []),
  ]);

  const resolvedCmsFaqs = await Promise.all(
    cmsFaqs.map(async (item) => {
      const doc = await item.entry.answer();
      return {
        id: item.slug,
        question: item.entry.question,
        doc,
        plainText: extractPlainText(doc),
      };
    }),
  );

  const serviceFaqs = services.flatMap((service) =>
    (service.entry.faqs || [])
      .filter((f) => f.question && f.answer)
      .map((f, idx) => ({
        id: `${service.slug}-${idx}`,
        question: f.question,
        plainText: f.answer,
        serviceTitle: service.entry.title,
        serviceSlug: service.slug,
      })),
  );

  const allJsonLdFaqs = [
    ...resolvedCmsFaqs
      .filter((f) => f.plainText)
      .map((f) => ({ question: f.question, answerText: f.plainText })),
    ...serviceFaqs.map((f) => ({
      question: f.question,
      answerText: f.plainText,
    })),
  ];

  const allAccordionItems: FaqAccordionItem[] = [
    ...resolvedCmsFaqs
      .filter((f) => f.plainText)
      .map((f) => ({
        id: f.id,
        question: f.question,
        answer: f.plainText,
        category: "General",
      })),
    ...serviceFaqs.map((f) => ({
      id: f.id,
      question: f.question,
      answer: f.plainText,
      category: f.serviceTitle,
      serviceSlug: f.serviceSlug,
    })),
  ];

  return (
    <div className="w-full bg-white text-black pt-24 md:pt-28 pb-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      {allJsonLdFaqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(allJsonLdFaqs)} />
      )}

      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl">
        <header className="mb-10 border-b border-black/15 pb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
            Guidance &amp; Answers
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-gray-700 font-light leading-relaxed">
            Clear answers on planning permission, building control drawings,
            permitted development, and working with Permitas across England.
          </p>
        </header>

        <FaqAccordion items={allAccordionItems} showSearch={true} />

        <section className="mt-16 bg-neutral-950 text-white p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
              Have a property-specific question?
            </h2>
            <p className="text-gray-300 max-w-lg">
              Send us your postcode and a brief outline of your plans for
              straightforward advice.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 font-semibold tracking-tight hover:bg-gray-200 transition-colors shrink-0"
          >
            Contact Permitas
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
