"use client";

const defaultTestimonials = [
  {
    quote:
      "Working with Permitas was a great experience. Their knowledge of planning regulations helped us get approval on a difficult site.",
    author: "James H.",
    role: "Homeowner, London",
  },
  {
    quote:
      "Communication was always easy and efficient. The drawing pack was professional and validated by the council immediately.",
    author: "Sarah T.",
    role: "Property Developer",
  },
  {
    quote:
      "You leave the consultation knowing exactly what is achievable. No nasty surprises later.",
    author: "Michael R.",
    role: "Architectural Lead",
  },
];

interface TestimonialEntry {
  slug: string;
  entry: {
    client: string;
    quote: string;
  };
}

interface HomeTestimonialsProps {
  items?: TestimonialEntry[];
  heading?: string | null;
}

export default function HomeTestimonials({
  items,
  heading,
}: HomeTestimonialsProps) {
  const displayItems =
    items && items.length > 0
      ? items.slice(0, 6).map((t) => ({
          quote: t.entry.quote,
          author: t.entry.client,
          role: "Verified Client",
        }))
      : defaultTestimonials;

  return (
    <section className="bg-black text-white py-14 md:py-20 px-5 sm:px-6 md:px-12 border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 md:mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
            Client Feedback
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter">
            {heading || "Trusted by Clients"}
          </h2>
        </div>

        {/* Mobile: Horizontal Snap Carousel | Desktop: Clean 3-Col Grid */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0">
          {displayItems.map((item, idx) => (
            <div
              key={idx}
              className="min-w-[82vw] sm:min-w-[60vw] md:min-w-0 snap-start border border-white/15 bg-neutral-950 p-6 flex flex-col justify-between gap-6"
            >
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-white">{item.author}</p>
                <p className="text-xs font-mono text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
