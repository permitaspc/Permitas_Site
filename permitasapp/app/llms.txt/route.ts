import { NextResponse } from "next/server";
import { reader } from "@/app/lib/keystatic";
import { getAllGuides } from "@/app/lib/guides";
import { SITE_URL, DEFAULT_DESCRIPTION } from "@/app/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const [settings, services, projects, faqs] = await Promise.all([
    reader.singletons.settings.read().catch(() => null),
    reader.collections.services.all().catch(() => []),
    reader.collections.projects.all().catch(() => []),
    reader.collections.faqs.all().catch(() => []),
  ]);

  const guides = getAllGuides();
  const description = settings?.siteDescription?.trim() || DEFAULT_DESCRIPTION;
  const email = settings?.contactEmail || "planning@permitas.co.uk";
  const phone = settings?.contactPhone || "+447482789852";

  const lines: string[] = [
    "# Permitas",
    "",
    `> ${description}`,
    "",
    "Permitas is an England-wide architectural planning and building control consultancy helping homeowners, landlords, and developers with planning applications, building regulations drawings, permitted development, and change of use submissions.",
    "",
    "## Contact & Coverage",
    `- Website: ${SITE_URL}`,
    `- Service Area: England, United Kingdom`,
    `- Email: ${email}`,
    `- Phone: ${phone}`,
    `- Contact & Consultation: ${SITE_URL}/contact`,
    "",
    "## Core Services",
    `- All Services Overview: ${SITE_URL}/services`,
    ...services.map(
      (s) =>
        `- [${s.entry.title}](${SITE_URL}/services/${s.slug}): ${s.entry.summary}`,
    ),
    "",
    "## Key Pages",
    `- [Home](${SITE_URL}/)`,
    `- [Planning & Building Control Guides](${SITE_URL}/guides)`,
    `- [Studio & Team](${SITE_URL}/about)`,
    `- [Selected Projects](${SITE_URL}/projects)`,
    `- [Frequently Asked Questions](${SITE_URL}/faq)`,
    `- [Contact](${SITE_URL}/contact)`,
    `- [Full Knowledge Base (llms-full.txt)](${SITE_URL}/llms-full.txt)`,
    "",
  ];

  if (guides.length > 0) {
    lines.push("## Planning & Building Control Guides");
    for (const g of guides) {
      lines.push(
        `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`,
      );
    }
    lines.push("");
  }

  if (projects.length > 0) {
    lines.push("## Case Studies & Projects");
    for (const p of projects) {
      const meta = [p.entry.category, p.entry.location, p.entry.year]
        .filter(Boolean)
        .join(", ");
      lines.push(
        `- [${p.entry.title}](${SITE_URL}/projects/${p.slug})${meta ? ` (${meta})` : ""}`,
      );
    }
    lines.push("");
  }

  if (faqs.length > 0) {
    lines.push("## Frequently Asked Questions");
    for (const f of faqs) {
      lines.push(`- ${f.entry.question} (${SITE_URL}/faq)`);
    }
    lines.push("");
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
