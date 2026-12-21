import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { getAllGuides } from "@/app/lib/guides";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/app/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "UK & England Planning Permission Guides",
  description:
    "Clear, regulation-backed planning and Building Regulations guides for England: house extensions, loft conversions, Lawful Development Certificates, Class MA change of use, and Conservation Areas.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const guides = getAllGuides();

  return (
    <div className="w-full bg-white text-black pt-24 md:pt-28 pb-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Planning Guides", path: "/guides" },
        ])}
      />

      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <header className="max-w-4xl mb-12 md:mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
            England Planning &amp; Building Control Guidance
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-5">
            Planning Guides
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-gray-700 font-light leading-relaxed">
            Practical, plain-English guides to Permitted Development rights,
            Householder Planning Applications, Building Regulations, and Prior
            Approval rules across England.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black/10 pt-12">
          {guides.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group border border-black/15 p-8 md:p-10 flex flex-col justify-between hover:border-black transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider text-gray-500">
                    <span className="text-gray-400">0{index + 1}</span>
                    <span>·</span>
                    <span>{guide.category}</span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                  {guide.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {guide.description}
                </p>
              </div>

              <div className="border-t border-black/10 pt-4 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-gray-500">
                <span>{guide.readTime}</span>
                <span>Updated {guide.updatedAt}</span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-20 bg-neutral-950 text-white p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-2">
              Need advice for your specific property?
            </h2>
            <p className="text-gray-300 max-w-xl">
              Send us your postcode and project outline. We will confirm whether
              your proposal qualifies for Permitted Development, Prior Approval,
              or requires a Planning Application.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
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
              View Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
