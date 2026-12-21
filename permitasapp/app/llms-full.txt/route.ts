import { NextResponse } from "next/server";
import { reader } from "@/app/lib/keystatic";
import { getAllGuides } from "@/app/lib/guides";
import { SITE_URL, DEFAULT_DESCRIPTION } from "@/app/lib/seo";

export const revalidate = 3600;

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

  const resolvedCmsFaqs = await Promise.all(
    faqs.map(async (item) => {
      const doc = await item.entry.answer().catch(() => []);
      return {
        question: item.entry.question,
        answer: extractPlainText(doc),
      };
    }),
  );

  const lines: string[] = [
    "# Permitas — Complete Knowledge Base",
    "",
    `> ${description}`,
    "",
    "Permitas is an England-wide architectural planning and building control consultancy helping homeowners, landlords, and developers with planning applications, building regulations drawings, permitted development, and change of use submissions.",
    "",
    `Concise index: ${SITE_URL}/llms.txt`,
    "",
    "## Contact & Coverage",
    `- Website: ${SITE_URL}`,
    `- Service Area: England, United Kingdom`,
    `- Email: ${email}`,
    `- Phone: ${phone}`,
    `- Contact & Consultation: ${SITE_URL}/contact`,
    ...(settings?.socialInstagram
      ? [`- Instagram: ${settings.socialInstagram}`]
      : []),
    ...(settings?.socialFacebook
      ? [`- Facebook: ${settings.socialFacebook}`]
      : []),
    "",
  ];

  if (services.length > 0) {
    lines.push("## Services", "");
    lines.push(`Services Overview: ${SITE_URL}/services`, "");
    for (const service of services) {
      const bodyNodes = await service.entry.body().catch(() => []);
      const bodyText = extractPlainText(bodyNodes);

      lines.push(`### ${service.entry.title}`);
      lines.push(`URL: ${SITE_URL}/services/${service.slug}`);
      if (service.entry.summary) {
        lines.push(`Summary: ${service.entry.summary}`);
      }
      if (service.entry.timeline) {
        lines.push(`Typical Timeline: ${service.entry.timeline}`);
      }
      if (service.entry.deliverables && service.entry.deliverables.length > 0) {
        lines.push("Key Deliverables:");
        for (const item of service.entry.deliverables) {
          lines.push(`- ${item}`);
        }
      }
      if (bodyText) {
        lines.push("", bodyText);
      }
      if (service.entry.faqs && service.entry.faqs.length > 0) {
        lines.push("", "Service FAQs:");
        for (const faq of service.entry.faqs) {
          if (faq.question && faq.answer) {
            lines.push(`- **${faq.question}**: ${faq.answer}`);
          }
        }
      }
      lines.push("");
    }
  }

  if (guides.length > 0) {
    lines.push("## Planning & Building Control Guides", "");
    lines.push(`Guides Index: ${SITE_URL}/guides`, "");
    for (const guide of guides) {
      lines.push(`### ${guide.title}`);
      lines.push(`URL: ${SITE_URL}/guides/${guide.slug}`);
      lines.push(
        `Category: ${guide.category} | Updated: ${guide.updatedAt} | ${guide.readTime}`,
      );
      lines.push("", `**Quick Answer:** ${guide.quickAnswer}`);

      if (guide.keyFacts.length > 0) {
        lines.push("", "Key Facts:");
        for (const fact of guide.keyFacts) {
          lines.push(`- ${fact.label}: ${fact.value}`);
        }
      }

      for (const section of guide.sections) {
        lines.push("", `#### ${section.heading}`, section.directAnswer);
        for (const para of section.paragraphs) {
          lines.push("", para);
        }
        if (section.bullets && section.bullets.length > 0) {
          lines.push("");
          for (const bullet of section.bullets) {
            lines.push(`- ${bullet}`);
          }
        }
        if (section.subsections) {
          for (const sub of section.subsections) {
            lines.push("", `##### ${sub.heading}`);
            for (const para of sub.paragraphs) {
              lines.push("", para);
            }
            if (sub.bullets && sub.bullets.length > 0) {
              lines.push("");
              for (const bullet of sub.bullets) {
                lines.push(`- ${bullet}`);
              }
            }
          }
        }
      }

      if (guide.faqs.length > 0) {
        lines.push("", "Guide FAQs:");
        for (const faq of guide.faqs) {
          lines.push(`- **${faq.question}**: ${faq.answer}`);
        }
      }
      lines.push("");
    }
  }

  if (projects.length > 0) {
    lines.push("## Case Studies & Projects", "");
    lines.push(`All Projects: ${SITE_URL}/projects`, "");
    for (const project of projects) {
      const descNodes = await project.entry.description().catch(() => []);
      const descText = extractPlainText(descNodes);
      const meta = [
        project.entry.category,
        project.entry.location,
        project.entry.year,
        project.entry.area ? `${project.entry.area} sq ft` : null,
        project.entry.status,
      ]
        .filter(Boolean)
        .join(" | ");

      lines.push(`### ${project.entry.title}`);
      lines.push(`URL: ${SITE_URL}/projects/${project.slug}`);
      if (meta) {
        lines.push(`Details: ${meta}`);
      }
      if (descText) {
        lines.push("", descText);
      }
      lines.push("");
    }
  }

  const validCmsFaqs = resolvedCmsFaqs.filter((f) => f.question && f.answer);
  if (validCmsFaqs.length > 0) {
    lines.push("## Frequently Asked Questions", "");
    lines.push(`FAQ Page: ${SITE_URL}/faq`, "");
    for (const faq of validCmsFaqs) {
      lines.push(`### ${faq.question}`, faq.answer, "");
    }
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
