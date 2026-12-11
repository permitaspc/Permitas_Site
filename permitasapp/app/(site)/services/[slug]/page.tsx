import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { DocumentRenderer } from "@keystatic/core/renderer";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { reader } from "@/app/lib/keystatic";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildMetadata,
  buildServiceJsonLd,
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
} from "@/app/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const services = await reader.collections.services.all();
    return services.map((service) => ({ slug: service.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await reader.collections.services.read(slug);
  if (!service) return { title: "Service Not Found" };

  return buildMetadata({
    title: `${service.title} Across England`,
    description: service.summary,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await reader.collections.services.read(slug);

  if (!service) notFound();

  const body = await service.body();
  const faqs = service.faqs?.filter((f) => f.question && f.answer) ?? [];

  return (
    <article className="w-full bg-white text-black pt-32 pb-24">
      <JsonLd
        data={buildServiceJsonLd({
          slug,
          title: service.title,
          summary: service.summary,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${slug}` },
        ])}
      />
      {faqs.length > 0 && (
        <JsonLd
          data={buildFaqJsonLd(
            faqs.map((f) => ({
              question: f.question,
              answerText: f.answer,
            })),
          )}
        />
      )}

      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-500 hover:text-black mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          All Services
        </Link>

        <header className="mb-14 border-b border-black/15 pb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
            Permitas Service · England
          </p>
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
            {service.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed max-w-3xl">
            {service.summary}
          </p>
          {service.timeline && (
            <p className="mt-6 text-sm font-mono text-gray-600">
              Typical timeline: {service.timeline}
            </p>
          )}
        </header>

        {service.deliverables && service.deliverables.length > 0 && (
          <section className="mb-16 bg-neutral-50 border border-black/10 p-8 md:p-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">
              What&apos;s Included
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="prose prose-neutral max-w-none prose-headings:tracking-tight prose-headings:font-bold mb-16">
          <DocumentRenderer document={body} />
        </section>

        {faqs.length > 0 && (
          <section className="mb-16 border-t border-black/15 pt-12">
            <h2 className="text-3xl font-bold tracking-tight mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-black/10 p-6 md:p-8 bg-white"
                >
                  <h3 className="text-lg md:text-xl font-bold mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="bg-neutral-950 text-white p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
              Ready to discuss your {service.title.toLowerCase()}?
            </h2>
            <p className="text-gray-300 max-w-xl">
              Share your property postcode and project goals for clear advice
              and a fixed-fee quote.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 font-semibold tracking-tight hover:bg-gray-200 transition-colors shrink-0"
          >
            Request a Quote
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </article>
  );
}
