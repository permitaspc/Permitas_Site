import Link from "next/link";
import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { reader } from "@/app/lib/keystatic";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/app/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Planning & Building Control Services Across England",
  description:
    "Explore Permitas services: Planning Applications, Building Regulations Drawings, Permitted Development & Lawful Development Certificates, and Change of Use across England.",
  path: "/services",
});

export default async function ServicesIndexPage() {
  const services = await reader.collections.services.all();

  return (
    <div className="w-full bg-white text-black pt-24 md:pt-28 pb-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <header className="max-w-4xl mb-12 md:mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
            England-Wide Consultancy
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-5">
            Our Services
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-gray-700 font-light leading-relaxed">
            Clear architectural drawings, practical planning advice, and end-to-end
            council submission support for homeowners, landlords, and developers
            across England.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black/10 pt-12">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group border border-black/15 p-8 md:p-10 flex flex-col justify-between hover:border-black transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono text-gray-400">
                    0{index + 1}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  {service.entry.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.entry.summary}
                </p>
              </div>

              {service.entry.timeline && (
                <p className="text-xs font-mono uppercase tracking-wider text-gray-500 border-t border-black/10 pt-4">
                  Typical timeline: {service.entry.timeline}
                </p>
              )}
            </Link>
          ))}
        </div>

        <section className="mt-20 bg-neutral-950 text-white p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-2">
              Not sure which application you need?
            </h2>
            <p className="text-gray-300 max-w-xl">
              Book a free initial consultation and we will advise on Permitted
              Development, full planning, or Building Regulations requirements.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-4 font-semibold tracking-tight hover:bg-gray-200 transition-colors shrink-0"
          >
            Book a Consultation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
