import type { Metadata } from "next";

export const SITE_URL = "https://www.permitas.co.uk";
export const SITE_NAME = "Permitas";
export const DEFAULT_TITLE =
  "Permitas | Planning Applications & Building Control Drawings Across England";
export const DEFAULT_DESCRIPTION =
  "Planning applications, building regulations drawings, permitted development advice and council submission support for house extensions, loft conversions and change of use projects across England.";

interface BuildMetadataInput {
  title?: string;
  description?: string;
  path?: string;
  image?: string | null;
  type?: "website" | "article";
  noIndex?: boolean;
}

/**
 * Builds consistent Next.js Metadata with canonical URLs, Open Graph, and Twitter cards.
 */
export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image,
  type = "website",
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const canonicalUrl = new URL(path, SITE_URL).toString();
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : new URL(image, SITE_URL).toString()
    : new URL("/images/brand/logo.png", SITE_URL).toString();

  const resolvedTitle = title || DEFAULT_TITLE;

  return {
    title: title ? title : { absolute: DEFAULT_TITLE },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_GB",
      type,
      images: [
        {
          url: ogImage,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

interface OrganizationSettings {
  siteTitle?: string | null;
  siteDescription?: string | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  socialInstagram?: string | null;
  socialFacebook?: string | null;
  logo?: string | null;
}

/**
 * Generates Schema.org ProfessionalService + WebSite JSON-LD for an England-wide service-area business.
 */
export function buildOrganizationJsonLd(settings?: OrganizationSettings | null) {
  const sameAs = [settings?.socialInstagram, settings?.socialFacebook].filter(
    (url): url is string => Boolean(url && url.trim()),
  );

  const logoUrl = settings?.logo
    ? new URL(settings.logo, SITE_URL).toString()
    : new URL("/images/brand/logo.png", SITE_URL).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: settings?.siteTitle?.trim() || SITE_NAME,
        url: SITE_URL,
        logo: logoUrl,
        image: logoUrl,
        description: settings?.siteDescription?.trim() || DEFAULT_DESCRIPTION,
        email: settings?.contactEmail || "planning@permitas.co.uk",
        telephone: settings?.contactPhone || "+447482789852",
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: "England",
            containedInPlace: {
              "@type": "Country",
              name: "United Kingdom",
            },
          },
          { "@type": "City", name: "London" },
          { "@type": "City", name: "Manchester" },
          { "@type": "City", name: "Birmingham" },
          { "@type": "City", name: "Bristol" },
          { "@type": "City", name: "Leeds" },
          { "@type": "AdministrativeArea", name: "Buckinghamshire" },
          { "@type": "AdministrativeArea", name: "Surrey" },
          { "@type": "AdministrativeArea", name: "Kent" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Planning & Building Control Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Planning Applications",
                url: `${SITE_URL}/services/planning-applications`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Building Regulations Drawings",
                url: `${SITE_URL}/services/building-regulations`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Permitted Development & Lawful Development Certificates",
                url: `${SITE_URL}/services/permitted-development`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Change of Use Planning",
                url: `${SITE_URL}/services/change-of-use`,
              },
            },
          ],
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "GB",
        },
        sameAs,
        knowsAbout: [
          "Planning Applications",
          "Building Regulations Drawings",
          "Permitted Development Rights",
          "Lawful Development Certificates",
          "Change of Use Planning",
          "House Extensions",
          "Loft Conversions",
          "Council Planning Submissions",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-GB",
      },
    ],
  };
}

export function buildServiceJsonLd(service: {
  slug: string;
  title: string;
  summary: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${service.slug}#service`,
    name: service.title,
    description: service.summary,
    url: `${SITE_URL}/services/${service.slug}`,
    serviceType: service.title,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "England",
    },
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answerText: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answerText,
      },
    })),
  };
}

export function buildProjectJsonLd(project: {
  slug: string;
  title: string;
  description: string;
  coverImage?: string | null;
  location?: string | null;
  year?: string | null;
  category?: string | null;
}) {
  const imageUrl = project.coverImage
    ? new URL(project.coverImage, SITE_URL).toString()
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/projects/${project.slug}#project`,
    name: project.title,
    description: project.description,
    url: `${SITE_URL}/projects/${project.slug}`,
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(project.year ? { dateCreated: project.year } : {}),
    ...(project.category ? { genre: project.category } : {}),
    ...(project.location
      ? {
          locationCreated: {
            "@type": "Place",
            name: project.location,
          },
        }
      : {}),
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}
