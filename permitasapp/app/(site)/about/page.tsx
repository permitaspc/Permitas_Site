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

      <div className="container mx-auto px-6 md:px-12 mt-24">
        {/* Team Section Header */}
        <div className="flex items-end justify-between border-b border-black pb-4 mb-12">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">
            Our Team
          </h2>
          <span className="text-xs font-mono text-gray-400">
            ({teamMembers.length})
          </span>
        </div>

        {/* Team Feed - Aligned with container */}
        <div className="w-full">
          {teamMembers.length > 0 ? (
            <TeamFeed team={teamMembers} />
          ) : (
            <div className="py-10 text-gray-500">
              <p>No team members listed yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
