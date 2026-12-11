import Link from "next/link";
import { Metadata } from "next";
import { DocumentRenderer } from "@keystatic/core/renderer";
import { ArrowUpRight } from "lucide-react";
import { reader } from "@/app/lib/keystatic";
import JsonLd from "@/components/seo/JsonLd";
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

  return (
    <div className="w-full bg-white text-black pt-32 pb-24">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      {allJsonLdFaqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(allJsonLdFaqs)} />
      )}

      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <header className="mb-16 border-b border-black/15 pb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
            Guidance &amp; Answers
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-700 font-light leading-relaxed">
            Clear answers on planning permission, building control drawings,
            permitted development, and working with Permitas across England.
          </p>
        </header>

        <div className="space-y-6">
          {resolvedCmsFaqs.map((faq) => (
            <section
              key={faq.id}
              className="border border-black/15 p-6 md:p-8 bg-white"
            >
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-3">
                {faq.question}
              </h2>
              <div className="prose prose-neutral max-w-none text-gray-700">
                <DocumentRenderer document={faq.doc} />
              </div>
            </section>
          ))}

          {serviceFaqs.map((faq) => (
            <section
              key={faq.id}
              className="border border-black/15 p-6 md:p-8 bg-white"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-500">
                  {faq.serviceTitle}
                </span>
                <Link
                  href={`/services/${faq.serviceSlug}`}
                  className="text-xs font-mono underline underline-offset-4 text-gray-600 hover:text-black"
                >
                  View Service
                </Link>
              </div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-3">
                {faq.question}
              </h2>
              <p className="text-gray-700 leading-relaxed">{faq.plainText}</p>
            </section>
          ))}
        </div>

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
