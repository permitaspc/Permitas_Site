import { reader } from "@/app/lib/keystatic";
import TeamFeed from "@/components/team/TeamFeed";
import StatsBar from "@/components/about/StatsBar";
import { Metadata } from "next";
import { notFound } from "next/navigation"; // Added for safety
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/app/lib/seo";

// FIX: Enable ISR. This updates the page cache every 60 seconds.
export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "About Permitas | Planning & Building Control Consultancy",
  description:
    "Meet the Permitas team. We provide planning application drawings, building regulations support, permitted development guidance and change of use submissions across England.",
  path: "/about",
});

export default async function AboutPage() {
  // 1. Fetch team members
  const teamMembers = await reader.collections.team.all();

  // 2. Fetch About Page Data (Stats)
  const aboutPageData = await reader.singletons.aboutPage.read();

  // Safety check
  if (!teamMembers) return notFound();

  return (
    <div className="w-full bg-white pt-24 md:pt-28 pb-0 overflow-x-hidden">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        {/* Introduction Section */}
        <section className="max-w-4xl mb-14 md:mb-20">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter mb-6 leading-none">
            About Permitas
          </h1>
          <p className="text-base sm:text-xl md:text-2xl leading-relaxed text-gray-900 font-light">
            We are an England-wide architectural planning and building control
            consultancy helping homeowners, landlords, and developers navigate
            planning applications, building regulations drawings, permitted
            development, and change of use proposals with clarity and precision.
          </p>
        </section>
      </div>

      {/* Stats Bar (Option C) */}
      {aboutPageData?.stats && <StatsBar stats={aboutPageData.stats} />}

      <div className="container mx-auto px-5 sm:px-6 md:px-12 mt-16 mb-16">
        {teamMembers.length > 0 ? (
          <>
            <div className="flex items-end justify-between border-b border-black pb-4 mb-12">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">
                Our Team
              </h2>
              <span className="text-xs font-mono text-gray-400">
                ({teamMembers.length})
              </span>
            </div>
            <div className="w-full">
              <TeamFeed team={teamMembers} />
            </div>
          </>
        ) : (
          <div className="border-t border-black/15 pt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                England-Wide Planning &amp; Building Control Support
              </h2>
              <p className="text-gray-600 max-w-xl">
                Fixed-fee architectural drawings, Permitted Development guidance,
                and full Planning Portal management from concept to decision.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-block bg-black text-white px-6 py-3.5 text-sm font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors shrink-0"
            >
              Book a Consultation
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
