export interface GuideSection {
  id: string;
  heading: string;
  directAnswer: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideRelatedService {
  slug: string;
  title: string;
  description: string;
}

export interface PlanningGuide {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  targetKeywords: string[];
  quickAnswer: string;
  keyFacts: Array<{ label: string; value: string }>;
  sections: GuideSection[];
  faqs: GuideFaq[];
  relatedServices: GuideRelatedService[];
  relatedGuideSlugs: string[];
}

export const PLANNING_GUIDES: PlanningGuide[] = [
  {
    slug: "house-extension-planning-permission-england",
    title: "House Extension Planning Permission in England: Complete 2026 Guide",
    seoTitle: "House Extension Planning Permission England | Limits, PD & Costs",
    description:
      "Do you need planning permission for a house extension in England? Compare Permitted Development limits, Prior Approval rules, and Householder Planning Applications.",
    category: "House Extensions",
    readTime: "8 min read",
    publishedAt: "2026-03-01",
    updatedAt: "2026-04-01",
    targetKeywords: [
      "house extension planning permission england",
      "permitted development rear extension limits",
      "larger home extension prior approval",
      "householder planning application",
      "single storey extension without planning permission",
    ],
    quickAnswer:
      "In England, many single-storey and modest two-storey house extensions can be built without full planning permission under Permitted Development (PD) rights, provided they meet strict size, height, and boundary rules under Class A of the GPDO 2015. Larger rear extensions (up to 6m or 8m) require Neighbour Consultation Prior Approval, while extensions exceeding PD limits—or properties in Conservation Areas, flats, or subject to Article 4 directions—require a Householder Planning Application.",
    keyFacts: [
      { label: "Jurisdiction", value: "England (GPDO 2015, Part 1, Class A)" },
      { label: "Standard Rear PD Depth", value: "3m (semi/terrace) · 4m (detached)" },
      { label: "Larger Home Prior Approval", value: "Up to 6m (semi/terrace) · 8m (detached)" },
      { label: "Householder Decision Target", value: "8 weeks from validation" },
      { label: "Prior Approval Target", value: "42 days (6 weeks)" },
      { label: "Building Regulations", value: "Always required regardless of PD" },
    ],
    sections: [
      {
        id: "when-planning-permission-is-not-required",
        heading: "When You Can Extend Under Permitted Development",
        directAnswer:
          "A house extension in England is Permitted Development if it is on an existing single-family dwellinghouse (not a flat or maisonette) and complies with every dimensional, material, and siting rule in Schedule 2, Part 1, Class A of the Town and Country Planning (General Permitted Development) (England) Order 2015.",
        paragraphs: [
          "Permitted Development (PD) rights allow homeowners to carry out specified extensions without submitting a full planning application. However, PD rights are tightly defined: breaching even a single rule—such as eaves height within 2 metres of a boundary—means the entire extension requires planning permission.",
          "Before relying on Permitted Development, you should always check the property's planning history. Previous extensions built since 1 July 1948 (or when the house was originally built) count toward your total allowance, and PD rights may have been removed by an earlier planning condition or an Article 4 Direction.",
        ],
        subsections: [
          {
            heading: "Single-Storey Rear Extension Limits",
            paragraphs: [
              "Standard single-storey rear extensions under Class A must stay within these limits:",
            ],
            bullets: [
              "Maximum depth beyond the original rear wall: 4 metres for a detached house, or 3 metres for a semi-detached or terraced house.",
              "Maximum overall height: 4 metres.",
              "Maximum eaves height: 3 metres if any part of the extension is within 2 metres of a property boundary.",
              "Total area of ground covered by extensions and outbuildings must not exceed 50% of the total curtilage (excluding the original house).",
            ],
          },
          {
            heading: "Two-Storey Rear Extension Limits",
            paragraphs: [
              "Two-storey rear extensions are only Permitted Development on non-designated land (outside Conservation Areas, AONBs, and National Parks) and must satisfy stricter criteria:",
            ],
            bullets: [
              "Maximum depth beyond the original rear wall: 3 metres.",
              "Minimum distance from the rear boundary: 7 metres.",
              "Roof pitch must match the existing dwellinghouse as far as practicable.",
              "Upper-floor side-facing windows must be obscure-glazed and non-opening below 1.7 metres above internal floor level.",
            ],
          },
          {
            heading: "Side Extension Rules",
            paragraphs: [
              "Side extensions under Permitted Development are restricted to single-storey structures only:",
            ],
            bullets: [
              "Maximum width: no more than half the width of the original house.",
              "Maximum height: 4 metres (and 3 metres eaves if within 2 metres of a boundary).",
              "Cannot extend beyond a principal elevation or a side elevation that fronts a highway.",
              "Not permitted under PD on Article 2(3) designated land such as Conservation Areas.",
            ],
          },
        ],
      },
      {
        id: "larger-home-extension-prior-approval",
        heading: "Larger Home Extensions: 6m and 8m Prior Approval",
        directAnswer:
          "The Larger Home Extension scheme allows single-storey rear extensions up to 6 metres (semi-detached or terraced) or 8 metres (detached) under Permitted Development, subject to a mandatory 42-day Neighbour Consultation Prior Approval process.",
        paragraphs: [
          "To use this route, you submit a Prior Approval notification to your Local Planning Authority (LPA) with a site plan and dimensions before starting work. The council notifies adjoining neighbours, who have 21 days to raise objections relating to residential amenity (such as loss of light, overshadowing, or overbearing impact).",
          "If no adjoining neighbour objects, the council confirms Prior Approval is not required. If a neighbour objects, the LPA assesses the amenity impact against local policy and either grants or refuses Prior Approval within 42 days. Note that this scheme does not apply on Article 2(3) land such as Conservation Areas or National Parks.",
        ],
      },
      {
        id: "when-full-householder-planning-is-needed",
        heading: "When You Need a Householder Planning Application",
        directAnswer:
          "You must apply for Householder Planning Permission whenever your proposed extension exceeds Permitted Development limits, involves a flat or maisonette, or sits on a property where PD rights have been restricted.",
        paragraphs: [
          "A Householder Planning Application is assessed against your local council's Local Plan, Residential Design Guide, and the National Planning Policy Framework (NPPF). Case officers evaluate architectural scale, materials, street-scene impact, neighbour privacy, daylight/sunlight (often using the 45-degree rule), and parking provision.",
          "Standard statutory determination takes 8 weeks from validation. Submitting accurate measured survey drawings, clear existing and proposed plans/elevations, and a concise planning statement significantly reduces validation delays and avoids avoidable refusals.",
        ],
      },
      {
        id: "planning-vs-building-regulations",
        heading: "Planning Permission vs Building Regulations",
        directAnswer:
          "Planning permission and Building Regulations are two separate legal regimes: even if your house extension is Permitted Development, you still need Building Regulations approval before construction begins.",
        paragraphs: [
          "Planning controls what you can build and how it looks in relation to neighbours and the street. Building Regulations (Building Regulations 2010, as amended) control how the extension is constructed—covering foundations, structural steelwork, thermal U-values, damp-proofing, drainage, fire safety, and ventilation.",
          "For most extensions, a Full Plans Building Regulations submission prepared alongside structural engineer calculations gives builders fixed technical details and prevents costly site changes.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far can I extend my house without planning permission in England?",
        answer:
          "Under standard Permitted Development rights, you can build a single-storey rear extension up to 3 metres deep on a semi-detached or terraced house, or 4 metres on a detached house. With Neighbour Consultation Prior Approval, single-storey rear extensions can reach 6 metres (semi/terrace) or 8 metres (detached) outside Conservation Areas and other designated land.",
      },
      {
        question: "Should I get a Lawful Development Certificate for a Permitted Development extension?",
        answer:
          "Yes. While not legally mandatory, a Lawful Development Certificate (LDC) provides formal written proof from the council that your extension is lawful. Mortgage lenders and buyers' solicitors routinely request an LDC when you remortgage or sell.",
      },
      {
        question: "Do wrap-around extensions qualify for Permitted Development?",
        answer:
          "Usually no. Under Class A, if a rear extension joins onto a side extension, the combined structure is assessed against both rear and side rules—meaning it cannot exceed half the width of the original house or exceed 4m in height, and any part extending beyond the side wall cannot project past the rear rules. Most wrap-around extensions require a Householder Planning Application.",
      },
      {
        question: "How long does a Householder Planning Application take in England?",
        answer:
          "Local Planning Authorities have a statutory target of 8 weeks from the date the application is validated to issue a decision. Preparing measured survey drawings and submission documents typically takes 2 to 3 weeks beforehand.",
      },
    ],
    relatedServices: [
      {
        slug: "planning-applications",
        title: "Planning Applications",
        description:
          "Measured surveys, architectural drawings, and full submission management for Householder Planning Applications.",
      },
      {
        slug: "permitted-development",
        title: "Permitted Development & LDCs",
        description:
          "Confirm PD eligibility, prepare Prior Approval notifications, and secure Lawful Development Certificates.",
      },
      {
        slug: "building-regulations",
        title: "Building Regulations Drawings",
        description:
          "Detailed technical construction packs for Full Plans Building Control approval.",
      },
    ],
    relatedGuideSlugs: [
      "lawful-development-certificate-guide",
      "building-regulations-drawings-checklist",
    ],
  },
  {
    slug: "loft-conversion-permitted-development-vs-planning",
    title: "Loft Conversion: Permitted Development vs Planning Permission in England",
    seoTitle: "Loft Conversion Permitted Development vs Planning Permission (England)",
    description:
      "Check England loft conversion Permitted Development limits (40m³ / 50m³), dormer setback rules, Conservation Area restrictions, and Building Regulations requirements.",
    category: "Loft Conversions",
    readTime: "7 min read",
    publishedAt: "2026-03-01",
    updatedAt: "2026-04-01",
    targetKeywords: [
      "loft conversion permitted development",
      "dormer planning permission england",
      "40 cubic metres loft conversion",
      "hip to gable permitted development",
      "loft conversion building regulations",
    ],
    quickAnswer:
      "Most rear dormer and hip-to-gable loft conversions on houses in England fall under Permitted Development (GPDO Part 1, Class B) provided the additional roof volume does not exceed 40m³ (terraced) or 50m³ (detached/semi-detached), stays below the existing ridge height, and does not project from a front roof slope facing a highway. Flats, Conservation Areas, and extensions exceeding these limits require full planning permission.",
    keyFacts: [
      { label: "Legislation", value: "GPDO 2015, Schedule 2, Part 1, Class B & C" },
      { label: "Volume Limit (Terrace)", value: "40 cubic metres" },
      { label: "Volume Limit (Detached / Semi)", value: "50 cubic metres" },
      { label: "Eaves Setback", value: "Minimum 20cm (200mm) from original eaves" },
      { label: "Front Roof Slope", value: "No dormers facing a highway under PD" },
      { label: "Building Regulations", value: "Mandatory (Fire, Structure, Stairs, Insulation)" },
    ],
    sections: [
      {
        id: "class-b-permitted-development-rules",
        heading: "Class B Permitted Development Rules for Dormers & Hip-to-Gables",
        directAnswer:
          "Under Class B of the GPDO, enlarging the roof of a house (such as adding a rear dormer or hip-to-gable conversion) is Permitted Development only if it meets strict volume, height, setback, and material conditions.",
        paragraphs: [
          "The 40m³ and 50m³ volume allowances are cumulative: if a previous owner already added a dormer or roof extension, that volume is deducted from your remaining allowance. Importantly, a hip-to-gable conversion uses a significant portion of roof volume, so combining a hip-to-gable with a large rear dormer must be calculated accurately in CAD before construction.",
        ],
        bullets: [
          "Volume limit: 40 cubic metres for terraced houses; 50 cubic metres for detached and semi-detached houses.",
          "Ridge height: No part of the conversion may exceed the highest part of the existing roof.",
          "Front elevation: No roof extension is permitted on a principal roof slope or any roof slope that fronts a highway.",
          "20cm setback: Dormers (excluding hip-to-gable walls) must be set back at least 20cm from the original eaves, measured along the roof slope, where practicable.",
          "Materials: External cladding, tiles, and finishes must be similar in appearance to the existing house.",
          "Side windows: Any window inserted on a wall or roof slope forming a side elevation must be obscure-glazed and non-opening unless the opening part is more than 1.7m above the floor.",
          "No balconies or verandas: Raised platforms, verandas, or balconies are excluded from Permitted Development (Juliet balconies are generally acceptable if they do not project as a platform).",
        ],
      },
      {
        id: "class-c-rooflights",
        heading: "Class C Rules for Flush Rooflights (Velux Windows)",
        directAnswer:
          "Flush-fitting rooflights on front or rear roof slopes usually qualify under Class C Permitted Development, provided they do not protrude more than 150mm beyond the plane of the roof slope and do not exceed the highest part of the roof.",
        paragraphs: [
          "Unlike dormers under Class B, Class C allows rooflights on front-facing roof slopes (even in many non-Article 4 Conservation Areas, though local Article 4 Directions frequently restrict front rooflights). Side-facing rooflights must still be obscure-glazed and non-opening below 1.7m.",
        ],
      },
      {
        id: "when-planning-permission-is-required",
        heading: "When Planning Permission Is Required for a Loft Conversion",
        directAnswer:
          "You need a planning application if your property is a flat or maisonette, sits in a Conservation Area, National Park, or AONB, or if your design includes a front dormer, raises the ridge height, or exceeds the 40m³/50m³ volume cap.",
        paragraphs: [
          "Flats and maisonettes do not benefit from Part 1 householder Permitted Development rights, so any roof alteration or dormer on a flat requires Full Planning Permission (and usually freeholder consent). Similarly, Article 2(3) designated land—including Conservation Areas—removes Class B PD rights entirely.",
          "Even when your loft conversion qualifies under Permitted Development, applying for a Lawful Development Certificate (LDC) before work starts gives lenders and future buyers certainty that the volume calculation and design comply with the GPDO.",
        ],
      },
      {
        id: "building-regulations-for-lofts",
        heading: "Building Regulations Requirements for Loft Conversions",
        directAnswer:
          "Every loft conversion creating a habitable room requires Building Regulations approval—covering structural floor beams, fire escape routes, protected stairwells, headroom, thermal insulation, and acoustic separation.",
        paragraphs: [
          "Converting an attic into a third storey triggers strict fire safety rules under Approved Document B. In most three-storey homes, this means upgrading existing doors along the stair enclosure to FD20/FD30 fire doors and installing interlinked mains-wired smoke alarms on every floor.",
          "You will also need structural engineer calculations for steel ridge/purlin beams and new floor joists, compliance with Approved Document K for staircase pitch and 2.0m headroom, and Approved Document L insulation U-values.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I build a rear dormer without planning permission in a Conservation Area?",
        answer:
          "No. Conservation Areas are designated as Article 2(3) land, which excludes Class B roof extensions from Permitted Development. You must submit a Householder Planning Application to the Local Planning Authority.",
      },
      {
        question: "How is the 40m³ or 50m³ loft volume calculated?",
        answer:
          "The volume is the gross external cubic volume of the new roof additions—measured from the outside face of the existing roof tiles/slates to the outside face of the new dormer or hip-to-gable walls and roof.",
      },
      {
        question: "Does a L-shaped dormer qualify as Permitted Development?",
        answer:
          "An L-shaped dormer (extending over both the main rear roof and a rear outrigger) can qualify under Class B Permitted Development on an original house, provided the combined volume is within 40m³ (terrace) or 50m³ (semi/detached), the eaves setback is maintained, and the property is outside designated land.",
      },
      {
        question: "Do I need a Party Wall Agreement for a loft conversion?",
        answer:
          "If your property is terraced or semi-detached and you are cutting steel beams into a shared party wall or altering a shared chimney/ridge, you must serve a Party Wall Notice under the Party Wall etc. Act 1996 before those works begin.",
      },
    ],
    relatedServices: [
      {
        slug: "permitted-development",
        title: "Permitted Development & LDCs",
        description:
          "CAD volume calculations, PD compliance checks, and Lawful Development Certificate submissions.",
      },
      {
        slug: "building-regulations",
        title: "Building Regulations Drawings",
        description:
          "Full Plans technical drawings for loft floor joists, steelwork, fire doors, and insulation.",
      },
      {
        slug: "planning-applications",
        title: "Planning Applications",
        description:
          "Householder and Full Planning submissions for front dormers, flats, and Conservation Areas.",
      },
    ],
    relatedGuideSlugs: [
      "lawful-development-certificate-guide",
      "building-regulations-drawings-checklist",
    ],
  },
  {
    slug: "lawful-development-certificate-guide",
    title: "Lawful Development Certificate (LDC) Guide for England",
    seoTitle: "Lawful Development Certificate (LDC) Guide | Section 191 & 192",
    description:
      "What is a Lawful Development Certificate, when do you need Section 191 vs Section 192, what evidence is required, and how long does council approval take?",
    category: "Permitted Development",
    readTime: "6 min read",
    publishedAt: "2026-03-01",
    updatedAt: "2026-04-01",
    targetKeywords: [
      "lawful development certificate england",
      "certificate of lawfulness proposed use",
      "section 191 vs 192 town and country planning act",
      "permitted development certificate",
      "10 year planning enforcement rule england",
    ],
    quickAnswer:
      "A Lawful Development Certificate (LDC) is a formal, legally binding document from your Local Planning Authority confirming that a proposed building project (Section 192) or an existing building/use (Section 191) is lawful without express planning permission. In England, the council has 8 weeks to determine an LDC application, and a proposed-use LDC costs half the equivalent full planning application fee.",
    keyFacts: [
      { label: "Statutory Basis", value: "Town & Country Planning Act 1990 (s.191 / s.192)" },
      { label: "Decision Target", value: "8 weeks from validation" },
      { label: "Proposed LDC Fee (s.192)", value: "50% of equivalent planning fee" },
      { label: "Existing LDC Fee (s.191)", value: "100% of equivalent planning fee" },
      { label: "Enforcement Immunity (England)", value: "10 years (from 25 April 2024)" },
      { label: "Assessment Basis", value: "Fact and law only (not planning merit)" },
    ],
    sections: [
      {
        id: "section-191-vs-section-192",
        heading: "Section 191 (Existing) vs Section 192 (Proposed): Which Do You Need?",
        directAnswer:
          "Use Section 192 before starting work to prove a proposed extension, loft conversion, or outbuilding is Permitted Development; use Section 191 retrospectively to prove an existing building or use is lawful.",
        paragraphs: [
          "Unlike a planning application, an LDC is decided strictly on matters of fact and planning law—the council cannot refuse an LDC because of neighbour objections, design preferences, or local policy if the development meets the statutory test.",
        ],
        subsections: [
          {
            heading: "Section 192: Proposed Use or Development",
            paragraphs: [
              "Submitted before construction begins. It confirms that, on the date of the application, the proposed works described in your drawings are lawful under Permitted Development rights (or do not constitute development requiring planning permission).",
            ],
            bullets: [
              "Ideal for rear extensions, loft dormers, outbuildings, and Class E internal/permitted changes.",
              "Protects you if Permitted Development rules or local designations change before you build.",
              "Gives mortgage lenders and future buyers clear proof of lawfulness.",
            ],
          },
          {
            heading: "Section 191: Existing Use or Development",
            paragraphs: [
              "Submitted for works already completed or a change of use already underway—either because the works were Permitted Development or because they have become immune from planning enforcement through the passage of time.",
            ],
            bullets: [
              "Under the Levelling-up and Regeneration Act 2023 (effective 25 April 2024 in England), the enforcement immunity period is now a unified 10 years for both operational development and change of use.",
              "Transitional arrangements may apply if substantial completion occurred before 25 April 2024 (previously 4 years for operational development and single-dwellinghouse use).",
              "Requires strong, continuous documentary evidence covering the full statutory period.",
            ],
          },
        ],
      },
      {
        id: "documents-and-evidence-required",
        heading: "Documents & Evidence Required for an LDC Application",
        directAnswer:
          "A Section 192 LDC requires accurate scaled architectural drawings (location plan, site plan, existing and proposed floor plans and elevations), while a Section 191 LDC also requires dated documentary proof on the balance of probabilities.",
        paragraphs: [
          "The burden of proof rests on the applicant. Vague sketches or unverified measurements will result in invalidation or refusal.",
        ],
        bullets: [
          "OS-based Site Location Plan (1:1250) with the application site outlined in red.",
          "Existing and Proposed Block / Site Plan (1:200 or 1:500) showing boundaries and distances.",
          "Existing and Proposed Floor Plans, Elevations, and Roof Plans/Sections (1:50 or 1:100).",
          "For Section 191 immunity claims: sworn statutory declarations, council tax records, utility bills, tenancy agreements, dated photographs, and builder invoices.",
        ],
      },
      {
        id: "why-lenders-and-solicitors-ask-for-ldc",
        heading: "Why Conveyancers & Mortgage Lenders Require an LDC",
        directAnswer:
          "When selling or remortgaging a property with an extension or loft conversion built under Permitted Development, buyers' solicitors routinely require an LDC because indemnity insurance is no substitute for statutory confirmation.",
        paragraphs: [
          "Without an LDC, a buyer's conveyancer cannot easily verify whether a rear extension exceeded 3m/4m, whether a loft stayed within 40m³/50m³, or whether PD rights were previously removed. Obtaining a Section 192 certificate before you build avoids last-minute sale delays years later.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a Lawful Development Certificate legally required for Permitted Development?",
        answer:
          "No, it is not a legal requirement before building, but it is strongly recommended. It provides formal statutory proof that your works are lawful, preventing disputes with neighbours, councils, or future buyers.",
      },
      {
        question: "Can neighbours object to a Lawful Development Certificate?",
        answer:
          "Councils do not normally consult neighbours on LDC applications because planning merits (such as privacy or overshadowing) are not assessed—only whether the proposal complies with planning law.",
      },
      {
        question: "Does a Lawful Development Certificate expire?",
        answer:
          "No, an LDC confirms lawfulness on the date it is issued. For a Section 192 certificate, provided you carry out the works as approved and PD rights have not been removed by a new Article 4 Direction before commencement, the development remains lawful.",
      },
      {
        question: "What happens if my LDC application is refused?",
        answer:
          "If the council refuses an LDC, you can amend the drawings to comply with Permitted Development and resubmit, apply for a Householder or Full Planning Application, or appeal to the Planning Inspectorate under Section 195.",
      },
    ],
    relatedServices: [
      {
        slug: "permitted-development",
        title: "Permitted Development & LDCs",
        description:
          "Full CAD survey, PD compliance review, and Section 191/192 LDC submission management.",
      },
      {
        slug: "planning-applications",
        title: "Planning Applications",
        description:
          "If your proposal falls outside PD rules, we prepare and manage your Householder or Full Planning submission.",
      },
    ],
    relatedGuideSlugs: [
      "house-extension-planning-permission-england",
      "loft-conversion-permitted-development-vs-planning",
    ],
  },
  {
    slug: "building-regulations-drawings-checklist",
    title: "Building Regulations Drawings Checklist: What Building Control Requires",
    seoTitle: "Building Regulations Drawings Checklist | Full Plans Guide (England)",
    description:
      "Complete checklist of what Building Regulations drawings must include in England: Full Plans vs Building Notice, Approved Documents A–P, U-values, and structural coordination.",
    category: "Building Control",
    readTime: "7 min read",
    publishedAt: "2026-03-01",
    updatedAt: "2026-04-01",
    targetKeywords: [
      "building regulations drawings checklist",
      "full plans vs building notice",
      "building control drawings england",
      "approved documents building regulations",
      "structural calculations building control",
    ],
    quickAnswer:
      "Building Regulations drawings are detailed technical plans—far more specific than planning drawings—showing foundations, structural steelwork, insulation U-values, fire safety, drainage, and ventilation to prove compliance with the Building Regulations 2010. For extensions, loft conversions, and structural alterations in England, submitting a Full Plans application gives you pre-checked approval before builders start on site.",
    keyFacts: [
      { label: "Legislation", value: "Building Act 1984 & Building Regulations 2010" },
      { label: "Recommended Route", value: "Full Plans Application (pre-construction check)" },
      { label: "Full Plans Decision", value: "5 weeks (or 8 weeks by agreement)" },
      { label: "Alternative Route", value: "Building Notice (48 hours' notice, higher site risk)" },
      { label: "Key Approved Documents", value: "Parts A, B, C, E, F, H, K, L, M, P" },
      { label: "Structural Input", value: "Coordinated Structural Engineer calculations" },
    ],
    sections: [
      {
        id: "full-plans-vs-building-notice",
        heading: "Full Plans Application vs Building Notice",
        directAnswer:
          "A Full Plans application submits complete technical drawings for Building Control approval before work starts, whereas a Building Notice lets work start after 48 hours without approved drawings—shifting compliance risk onto the homeowner and builder.",
        paragraphs: [
          "While a Building Notice can appear faster for very minor domestic alterations, it is unsuitable for loft conversions, complex extensions, or any project requiring steel beams, underfloor heating, or altered drainage. Furthermore, Building Notices cannot be used for commercial/workplace buildings (covered by the Regulatory Reform (Fire Safety) Order 2005) or where building over or near a public sewer requires water authority build-over consent.",
        ],
        bullets: [
          "Full Plans: Drawings checked by Building Control in advance; builder works from an approved specification; reduces costly abortive work on site.",
          "Building Notice: No formal plan approval; inspector checks work on site as it progresses; builders must price contingencies for unknowns.",
        ],
      },
      {
        id: "essential-drawings-checklist",
        heading: "What Must Be Included in Building Regulations Drawings",
        directAnswer:
          "A compliant Full Plans Building Regulations pack must contain scaled construction plans, sections, foundation and drainage layouts, structural member references, thermal U-value build-ups, fire safety notes, and ventilation details.",
        paragraphs: [
          "Planning drawings show what a building looks like; Building Regulations drawings show how it is built. Below is the standard checklist Building Control officers expect to see:",
        ],
        bullets: [
          "Foundation & Drainage Plan: Trench/piled foundation depths, damp-proof course (DPC) and damp-proof membrane (DPM) continuity, foul and surface water pipe runs, inspection chambers, and soakaways (Part C & Part H).",
          "Floor Plans & Structural Framing: Load-bearing walls, lintels, padstones, and steel beam/column references tied directly to the structural engineer's calculations (Part A).",
          "Roof & Floor Joist Layouts: Joist sizes, centres, span directions, lateral restraint straps, and breather membrane/ventilation details (Part A & Part C).",
          "Cross-Sections (1:20 or 1:50): Full wall, floor, and roof build-ups with target U-values (Part L), acoustic insulation (Part E), and ceiling heights/staircase geometry (Part K).",
          "Fire Safety Strategy: Protected escape routes, FD20/FD30 fire doors, cavity barriers, fire-rated steel encasement, and mains-linked Grade D1 LD2/LD3 smoke and heat alarms (Part B).",
          "Ventilation & Electrical: Background trickle vents, intermittent extract fan flow rates (litres/sec) in kitchens/bathrooms (Part F), and Part P competent person certification notes.",
        ],
      },
      {
        id: "dutyholder-and-building-safety-act",
        heading: "Dutyholder Responsibilities Under the Amended Regulations",
        directAnswer:
          "Under the Building Regulations etc. (Amendment) (England) Regulations 2023 (implementing the Building Safety Act 2022), every domestic and commercial project has formal Dutyholder roles—Client, Principal Designer, and Principal Contractor.",
        paragraphs: [
          "Even on domestic extensions, Building Control requires confirmation of who is acting as Principal Designer during the design phase and Principal Contractor during construction, along with a final compliance declaration before a Completion Certificate is issued.",
          "Preparing clear, coordinated Building Regulations drawings early makes the Principal Designer duty straightforward and ensures your contractor builds to a verifiable standard.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use my planning drawings for Building Regulations?",
        answer:
          "No. Planning drawings only show external appearance, room layouts, and site boundaries. Building Regulations require detailed construction drawings, sections, U-values, fire safety specifications, drainage layouts, and structural engineer calculations.",
      },
      {
        question: "Local Authority Building Control vs Approved Inspector (Registered Building Control Approver): which should I use?",
        answer:
          "Both enforce the exact same Building Regulations. Local Authority Building Control (LABC) is run by your council, while Registered Building Control Approvers (RBCAs) are private-sector inspectors. Note that if you build over a public sewer or need certain local authority notices, LABC or water company build-over consent is still required.",
      },
      {
        question: "How long does Full Plans Building Control approval take?",
        answer:
          "Local Authority Building Control has a statutory 5-week period to issue a Full Plans decision (extendable to 8 weeks by agreement). You can still start work on site once the application is submitted and statutory notice is given, though waiting for plan approval avoids on-site changes.",
      },
      {
        question: "Do I always need a structural engineer alongside Building Regulations drawings?",
        answer:
          "Yes, whenever you are removing load-bearing walls, installing steel beams, building a loft conversion, or constructing extensions with new foundations/lintels. Your architectural technician and structural engineer coordinate beam sizes and bearing details on the drawings.",
      },
    ],
    relatedServices: [
      {
        slug: "building-regulations",
        title: "Building Regulations Drawings",
        description:
          "Full Plans technical drawing packs, construction details, and Building Control submission support.",
      },
      {
        slug: "planning-applications",
        title: "Planning Applications",
        description:
          "Seamless transition from Planning Approval to Building Regulations technical design.",
      },
    ],
    relatedGuideSlugs: [
      "house-extension-planning-permission-england",
      "loft-conversion-permitted-development-vs-planning",
    ],
  },
  {
    slug: "class-ma-commercial-to-residential-prior-approval",
    title: "Class MA Commercial to Residential Prior Approval in England",
    seoTitle: "Class MA Commercial to Residential Prior Approval Guide (England)",
    description:
      "Convert Class E commercial premises to residential flats or houses under Class MA Permitted Development. Eligibility, 2024 reforms, natural light, NDSS, and 56-day Prior Approval.",
    category: "Change of Use",
    readTime: "7 min read",
    publishedAt: "2026-03-01",
    updatedAt: "2026-04-01",
    targetKeywords: [
      "class ma prior approval",
      "commercial to residential permitted development",
      "class e to c3 change of use",
      "class ma natural light requirement",
      "class ma 2024 changes floorspace vacancy",
    ],
    quickAnswer:
      "Class MA of the GPDO 2015 (Part 3) allows buildings in Class E (commercial, business, and service) use in England to convert to Class C3 residential dwellings via a 56-day Prior Approval application rather than Full Planning Permission. Following the March 2024 reforms, there is no longer a 1,500 sqm floorspace cap or a 3-month vacancy requirement, though every habitable room must have adequate natural light and meet Nationally Described Space Standards.",
    keyFacts: [
      { label: "Legislation", value: "GPDO 2015, Schedule 2, Part 3, Class MA" },
      { label: "Use Class Change", value: "Class E (Commercial) → Class C3 (Residential)" },
      { label: "Floorspace & Vacancy Caps", value: "Removed (effective 5 March 2024)" },
      { label: "Prior Use Requirement", value: "Class E use for 2+ years prior to application" },
      { label: "Decision Target", value: "56 days (8 weeks)" },
      { label: "Space Standards", value: "Must meet NDSS minimum floor areas" },
    ],
    sections: [
      {
        id: "class-ma-eligibility-and-reforms",
        heading: "Class MA Eligibility Criteria & The 2024 Reforms",
        directAnswer:
          "To qualify for Class MA Prior Approval, the building must have been in Class E use for a continuous period of at least 2 years before the application date and must not sit on excluded land such as a Listed Building, AONB, or National Park.",
        paragraphs: [
          "Class E covers a wide range of commercial premises—including retail shops, offices, cafes and restaurants, medical clinics, gyms, and light industrial units. Since 5 March 2024, the UK Government removed both the 1,500 sqm maximum floorspace limit and the requirement for the building to have been vacant for 3 months, opening Class MA to larger commercial buildings and occupied units.",
          "Unlike some other Part 3 classes, Conservation Areas are NOT excluded from Class MA. However, if the conversion involves ground-floor space in a Conservation Area, the council will assess the impact on the character or sustainability of the Conservation Area.",
        ],
        bullets: [
          "Excluded buildings/land: Listed Buildings (and their curtilage), SSSIs, safety hazard areas, military explosives storage areas, National Parks, AONBs, the Broads, and World Heritage Sites.",
          "Development must be completed within 3 years of the Prior Approval date.",
          "External physical alterations (such as new windows, shopfront changes, or extensions) are NOT included in Class MA and require a separate Full Planning Application.",
        ],
      },
      {
        id: "prior-approval-assessment-matters",
        heading: "What the Council Assesses in a Class MA Application",
        directAnswer:
          "Under Class MA, the Local Planning Authority cannot refuse the principle of residential use—it can only assess specific statutory matters including natural light, noise, transport, flood risk, contamination, and fire safety.",
        paragraphs: [
          "Providing targeted technical reports with your submission prevents refusals on technicalities:",
        ],
        bullets: [
          "Adequate Natural Light: Every habitable room (bedrooms, living rooms, kitchens/diners) must receive adequate natural light. Windowless bedrooms or deep-plan layouts without daylight fail automatically.",
          "Noise Impact: Potential noise from neighbouring commercial premises (e.g., late-night hospitality, plant, or loading bays) on future residents—often requiring an acoustic assessment.",
          "Transport & Highways: Cycle storage, servicing, and parking impact (note local parking standards and sustainable location).",
          "Contamination & Flood Risk: Phase 1 desk study or Flood Risk Assessment where applicable.",
          "Fire Safety: Relevant for buildings over 18m or 7 storeys, or where fire access/egress is affected.",
          "Conservation Area Impact: For ground-floor conversions in a Conservation Area, preserving the active commercial character.",
          "Loss of Registered Nurseries or Health Centres: Assessment of local community impact.",
        ],
      },
      {
        id: "space-standards-and-external-works",
        heading: "Space Standards (NDSS) & External Alterations",
        directAnswer:
          "All residential units created under Class MA must meet the Nationally Described Space Standards (NDSS), and any external facade changes needed to provide windows or entrances must be applied for separately.",
        paragraphs: [
          "For example, a 1-bedroom, 1-person flat must have at least 37 sqm of gross internal floor area (with a shower room) or 39 sqm (with a bathroom), and a 1-bedroom, 2-person flat must be at least 50 sqm. Floor plans must clearly annotate room dimensions, ceiling heights, and built-in storage.",
          "Because Class MA only grants permission for the change of use (not external building works), deep commercial buildings that need new windows or shopfront replacements should coordinate a separate Full Planning application for the external alterations—ideally submitted alongside or immediately after Prior Approval.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I convert a ground-floor shop to a flat under Class MA?",
        answer:
          "Yes, shops fall under Class E. Outside Conservation Areas, ground-floor conversions are assessed on standard Class MA matters (light, noise, highways, flood risk, contamination). Inside a Conservation Area, the council also assesses whether losing the ground-floor commercial frontage harms the Conservation Area's character or sustainability.",
      },
      {
        question: "Do I still need to meet the 3-month vacancy rule for Class MA?",
        answer:
          "No. The 3-month continuous vacancy requirement and the 1,500 sqm floorspace cap were both abolished in England on 5 March 2024. The building still needs to have been in Class E use for at least 2 years before the application.",
      },
      {
        question: "What happens if the council misses the 56-day deadline?",
        answer:
          "Class MA is subject to a 56-day statutory determination period. If the Local Planning Authority does not notify you of a decision within 56 days of receiving a valid application, deemed prior approval may apply—provided the proposal genuinely meets all Class MA eligibility criteria and conditions.",
      },
      {
        question: "Can I use Class MA on a Listed Building?",
        answer:
          "No. Listed Buildings and buildings within the curtilage of a Listed Building are excluded from Class MA Permitted Development. You must apply for Full Planning Permission and Listed Building Consent.",
      },
    ],
    relatedServices: [
      {
        slug: "change-of-use",
        title: "Change of Use Planning",
        description:
          "Class MA Prior Approval, Full Planning for external alterations, and NDSS-compliant residential layouts.",
      },
      {
        slug: "building-regulations",
        title: "Building Regulations Drawings",
        description:
          "Full Plans technical packs for Part B fire separation, Part E acoustics, and Part L thermal upgrades.",
      },
    ],
    relatedGuideSlugs: [
      "building-regulations-drawings-checklist",
      "conservation-area-and-listed-building-planning",
    ],
  },
  {
    slug: "conservation-area-and-listed-building-planning",
    title: "Conservation Area & Listed Building Planning Permission in England",
    seoTitle: "Conservation Area & Listed Building Consent Guide (England)",
    description:
      "How Conservation Areas, Article 4 Directions, and Listed Building Consent work in England. Restrictions on Permitted Development, Heritage Statements, and materials.",
    category: "Heritage & Conservation",
    readTime: "7 min read",
    publishedAt: "2026-03-01",
    updatedAt: "2026-04-01",
    targetKeywords: [
      "conservation area planning permission england",
      "listed building consent guide",
      "article 4 direction permitted development",
      "heritage statement planning application",
      "conservation area extension rules",
    ],
    quickAnswer:
      "In England, Conservation Areas restrict Permitted Development rights—removing PD for side extensions, two-storey rear extensions, roof dormers, and external cladding—while Article 4 Directions can remove even minor changes like window replacements. Listed Buildings require Listed Building Consent (LBC) for any internal or external alterations affecting their historic character; carrying out unauthorised works to a listed building is a criminal offence.",
    keyFacts: [
      { label: "Legislation", value: "Planning (Listed Buildings & Conservation Areas) Act 1990" },
      { label: "Conservation Area Land", value: "Article 2(3) GPDO restrictions apply" },
      { label: "Listed Building Consent", value: "Required for internal & external works" },
      { label: "Unauthorised Listed Works", value: "Criminal offence (Section 9) · No time limit" },
      { label: "Key Supporting Document", value: "Heritage Statement (NPPF Chapter 16)" },
      { label: "Tree Works Notice", value: "6 weeks' Section 211 notice required" },
    ],
    sections: [
      {
        id: "conservation-area-rules",
        heading: "How Conservation Areas Restrict Permitted Development",
        directAnswer:
          "Conservation Areas are classified as Article 2(3) land under the GPDO 2015, which automatically removes Permitted Development rights for side extensions, two-storey rear extensions, cladding, and all Class B roof extensions (dormers).",
        paragraphs: [
          "Even where a modest single-storey rear extension (up to 3m or 4m) remains Permitted Development in principle, materials must match the existing house, and the Larger Home Extension scheme (6m/8m) is not available.",
          "Furthermore, many councils serve Article 4 Directions in Conservation Areas. An Article 4 Direction removes remaining PD rights—meaning you may need planning permission to replace timber sash windows with uPVC, change front doors, alter roof tiles, paint brickwork, or build front boundary walls.",
        ],
        bullets: [
          "No Class B loft dormers or hip-to-gable extensions under PD.",
          "No side extensions or two-storey rear extensions under PD.",
          "No external cladding (stone, timber, render, or artificial stone) under PD.",
          "Outbuildings cannot be placed between a side elevation and the boundary under PD.",
          "Trees with a trunk diameter over 75mm (measured 1.5m above ground) require 6 weeks' written notice (Section 211) before pruning or felling.",
        ],
      },
      {
        id: "listed-building-consent",
        heading: "Listed Building Consent: Internal & External Rules",
        directAnswer:
          "Grade I, Grade II*, and Grade II Listed Buildings require Listed Building Consent (LBC) for any alteration, extension, or demolition—both inside and outside—that affects their special architectural or historic interest.",
        paragraphs: [
          "A common misconception is that listing only protects the front facade. In law, listing covers the entire building—including internal walls, staircases, floorboards, fireplaces, plasterwork, and historic roof timbers—as well as pre-1948 curtilage structures.",
          "Unlike ordinary planning breaches, carrying out unauthorised work to a listed building is a criminal offence under Section 9 of the 1990 Act, and there is no 10-year immunity period.",
        ],
        bullets: [
          "Routine like-for-like repairs using matching traditional materials generally do not need LBC, but replacing historic fabric (such as single-glazed timber sashes with double-glazed units) almost always does.",
          "LBC applications are free of a statutory council fee, though if external extensions or changes of use are proposed, a linked Householder or Full Planning application (with its standard fee) is also required.",
        ],
      },
      {
        id: "heritage-statements-and-joinery-details",
        heading: "What Councils Expect: Heritage Statements & Traditional Details",
        directAnswer:
          "Applications affecting a Conservation Area or Listed Building must include a proportionate Heritage Statement (under NPPF paragraph 200) and detailed architectural drawings showing traditional proportions, materials, and joinery sections.",
        paragraphs: [
          "Conservation officers assess whether a proposal preserves or enhances the character of the heritage asset. Generic elevations are rarely enough—successful submissions include scaled 1:10 or 1:20 joinery details for windows and doors, lime mortar and breathable insulation specifications, and a clear Heritage Statement explaining the building's significance and how harm has been avoided or minimised.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I install double glazing in a Conservation Area or Listed Building?",
        answer:
          "In a Conservation Area without an Article 4 Direction, replacing windows on a house can sometimes fall under PD if the appearance is similar, though Article 4 Directions frequently require planning permission. On a Listed Building, replacing historic windows almost always requires Listed Building Consent, and councils typically prefer slimline heritage glazing or secondary glazing over standard uPVC.",
      },
      {
        question: "Does Listed Building Consent cost a fee?",
        answer:
          "There is no council application fee for a standalone Listed Building Consent application in England. However, if your project also requires Householder or Full Planning Permission (for example, an extension), the standard planning fee applies to that linked application.",
      },
      {
        question: "What is a Heritage Statement?",
        answer:
          "A Heritage Statement is a written report required by the National Planning Policy Framework (NPPF) that identifies the architectural or historic significance of a Listed Building or Conservation Area and assesses the impact of your proposed works.",
      },
      {
        question: "How long does Listed Building Consent take?",
        answer:
          "The statutory determination period for Listed Building Consent is 8 weeks from validation, matching Householder Planning Applications.",
      },
    ],
    relatedServices: [
      {
        slug: "planning-applications",
        title: "Planning Applications",
        description:
          "Conservation Area planning submissions, Heritage Statements, and detailed architectural drawings.",
      },
      {
        slug: "building-regulations",
        title: "Building Regulations Drawings",
        description:
          "Sensitive thermal and structural detailing compatible with historic and traditional buildings.",
      },
    ],
    relatedGuideSlugs: [
      "house-extension-planning-permission-england",
      "class-ma-commercial-to-residential-prior-approval",
    ],
  },
];

export function getAllGuides(): PlanningGuide[] {
  return PLANNING_GUIDES;
}

export function getGuideBySlug(slug: string): PlanningGuide | undefined {
  return PLANNING_GUIDES.find((guide) => guide.slug === slug);
}
