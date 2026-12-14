import { reader } from "@/app/lib/keystatic";
import ProjectFeed from "@/components/projects/ProjectFeed";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/app/lib/seo";
import { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Selected Projects & Planning Case Studies",
  description:
    "Explore completed planning applications, residential extensions, loft conversions, and commercial change of use projects delivered by Permitas across England.",
  path: "/projects",
});

export default async function ProjectsPage() {
  // 1. Fetch Projects
  const rawProjects = await reader.collections.projects.all();

  // 2. Data Sanitization
  const cleanProjects = rawProjects.map((project) => ({
    slug: project.slug,
    entry: {
      title: project.entry.title,
      coverImage: project.entry.coverImage,
      location: project.entry.location,
      category: project.entry.category,
      year: project.entry.year,
    },
  }));

  const sortedProjects = cleanProjects.sort((a, b) => {
    return Number(b.entry.year) - Number(a.entry.year);
  });

  return (
    <div className="w-full bg-white pt-24 md:pt-28 pb-0">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      {/* HEADER: "Selected Works"
        - Moves with the page (not fixed)
        - Clean Typography based on image 29c942
        - Container restricted only for text alignment
      */}
      <div className="container mx-auto px-5 sm:px-6 md:px-12 mb-12 md:mb-16">
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-black leading-none">
          Selected Works
        </h1>
      </div>

      {/* FEED: Full Width Images
        - Passed sorted projects to the client component
      */}
      <ProjectFeed projects={sortedProjects} />
    </div>
  );
}
