import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { getAllGuides, getGuideBySlug } from "@/app/lib/guides";
import {
  SITE_URL,
  SITE_NAME,
  buildMetadata,
  buildFaqJsonLd,
  buildBreadcrumbJsonLd,
} from "@/app/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };

  return buildMetadata({
    title: guide.seoTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) notFound();

  const relatedGuides = guide.relatedGuideSlugs
    .map((relatedSlug) => getGuideBySlug(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/guides/${guide.slug}#article`,
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: "en-GB",
    keywords: guide.targetKeywords.join(", "),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/guides/${guide.slug}`,
    },
    author: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      name: SITE_NAME,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <article className="w-full bg-white text-black pt-24 md:pt-28 pb-16">
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Planning Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ])}
      />
      {guide.faqs.length > 0 && (
        <JsonLd
          data={buildFaqJsonLd(
            guide.faqs.map((faq) => ({
              question: faq.question,
              answerText: faq.answer,
            })),
          )}
        />
      )}

      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-500 hover:text-black mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          All Planning Guides
        </Link>

        <header className="mb-10 border-b border-black/15 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-widest text-gray-500 mb-4">
            <span>{guide.category}</span>
            <span>·</span>
            <span>{guide.readTime}</span>
            <span>·</span>
            <span>Updated {guide.updatedAt}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none mb-5">
            {guide.title}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 font-light leading-relaxed">
            {guide.description}
          </p>
        </header>

        {/* Concise direct-answer summary for readers & AI answer engines */}
        <section
          aria-label="Quick Answer"
          className="mb-10 bg-neutral-50 border border-black/15 p-6 md:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
            Quick Summary
          </p>
          <p className="text-base md:text-lg text-gray-900 leading-relaxed font-normal">
            {guide.quickAnswer}
          </p>
        </section>

        {/* Scannable Key Facts */}
        <section
          aria-label="Key Planning Facts"
          className="mb-12 border border-black/15 p-6 md:p-8"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">
            Key Rules &amp; Timelines (England)
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {guide.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-black/10 pb-3 last:border-b-0 sm:last:border-b"
              >
                <dt className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-1">
                  {fact.label}
                </dt>
                <dd className="text-sm md:text-base font-semibold text-black">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* On-page Navigation */}
        <nav
          aria-label="Guide sections"
          className="mb-12 border-b border-black/10 pb-8"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
            In This Guide
          </p>
          <ul className="space-y-2">
            {guide.sections.map((section, idx) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm md:text-base text-gray-700 hover:text-black underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
                >
                  {idx + 1}. {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#faqs"
                className="text-sm md:text-base text-gray-700 hover:text-black underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
              >
                {guide.sections.length + 1}. Frequently Asked Questions
              </a>
            </li>
          </ul>
        </nav>

        {/* Main Guide Sections */}
        <div className="space-y-14 mb-16">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                {section.heading}
              </h2>
              <p className="text-base md:text-lg text-gray-900 font-medium leading-relaxed mb-4">
                {section.directAnswer}
              </p>

              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base text-gray-700 leading-relaxed mb-4"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5 bg-neutral-50 border border-black/10 p-6">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm md:text-base text-gray-800 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.subsections && section.subsections.length > 0 && (
                <div className="mt-8 space-y-8">
                  {section.subsections.map((sub) => (
                    <div
                      key={sub.heading}
                      className="border-l-2 border-black/20 pl-5"
                    >
                      <h3 className="text-xl font-bold tracking-tight mb-3">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-base text-gray-700 leading-relaxed mb-3"
                        >
                          {p}
                        </p>
                      ))}
                      {sub.bullets && sub.bullets.length > 0 && (
                        <ul className="space-y-2 mt-2">
                          {sub.bullets.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-sm md:text-base text-gray-800 leading-relaxed"
                            >
                              <span className="text-black font-bold mt-0.5">
                                ·
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section id="faqs" className="mb-16 border-t border-black/15 pt-12 scroll-mt-28">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">
              Frequently Asked Questions
            </h2>
            <FaqAccordion
              showSearch={false}
              items={guide.faqs.map((faq, idx) => ({
                id: `${guide.slug}-faq-${idx}`,
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </section>
        )}

        {/* Related Permitas Services */}
        {guide.relatedServices.length > 0 && (
          <section className="mb-16 border-t border-black/15 pt-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
              How Permitas Can Help
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">
              Related Planning &amp; Drawing Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guide.relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group border border-black/15 p-6 hover:border-black transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold tracking-tight">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="mb-16 border-t border-black/15 pt-12">
            <h2 className="text-xl font-bold tracking-tight mb-6">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedGuides.map((related) => (
                <Link
                  key={related.slug}
                  href={`/guides/${related.slug}`}
                  className="group border border-black/15 p-6 hover:border-black transition-colors"
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                    {related.category}
                  </p>
                  <h3 className="text-lg font-bold tracking-tight mb-2 group-hover:underline underline-offset-4">
                    {related.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {related.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA Banner */}
        <section className="bg-neutral-950 text-white p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
              Ready to move forward with your project?
            </h2>
            <p className="text-gray-300 max-w-lg">
              Speak with Permitas for fixed-fee architectural drawings,
              Permitted Development checks, and council submission support
              across England.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 font-semibold tracking-tight hover:bg-gray-200 transition-colors"
            >
              Book a Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-4 font-semibold tracking-tight hover:bg-white/10 transition-colors"
            >
              Our Services
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
