
interface TourHighlightsProps {
  highlights: string[];
}

const highlightTitleRules: {
  keywords: string[];
  title: string;
}[] = [
  { keywords: ["taj mahal"], title: "Experience the Iconic Taj Mahal" },
  { keywords: ["agra fort"], title: "Explore the Historic Agra Fort" },
  { keywords: ["baby taj", "itmad-ud-daulah", "itmad ud daulah"], title: "Discover the Beautiful Baby Taj" },
  { keywords: ["mehtab bagh"], title: "Enjoy the Taj Mahal Sunset View" },
  { keywords: ["fatehpur sikri"], title: "Discover Fatehpur Sikri Heritage" },
  { keywords: ["amber fort", "amer fort"], title: "Explore Jaipur's Magnificent Amber Fort" },
  { keywords: ["hawa mahal"], title: "See Jaipur's Iconic Hawa Mahal" },
  { keywords: ["city palace"], title: "Discover Jaipur's Royal City Palace" },
  { keywords: ["jantar mantar"], title: "Visit the Historic Jantar Mantar" },
  { keywords: ["jal mahal"], title: "Admire the Beautiful Jal Mahal" },
  { keywords: ["old delhi"], title: "Explore the Streets of Old Delhi" },
  { keywords: ["qutub minar"], title: "Discover the Qutub Minar" },
  { keywords: ["humayun"], title: "Explore Humayun's Tomb" },
  { keywords: ["lotus temple"], title: "Visit the Peaceful Lotus Temple" },
  { keywords: ["jaipur"], title: "Experience the Royal Heritage of Jaipur" },
  { keywords: ["agra"], title: "Discover the Heritage of Agra" },
  { keywords: ["delhi"], title: "Discover the Historic Capital of Delhi" },
  { keywords: ["sunrise"], title: "Experience an Unforgettable Sunrise" },
  { keywords: ["sunset"], title: "Enjoy a Beautiful Sunset Experience" },
  { keywords: ["guide"], title: "Explore with Private Local Tour Guides" },
  { keywords: ["vehicle", "transport", "chauffeur", "car"], title: "Travel in Private Air-Conditioned Comfort" },
  { keywords: ["pickup", "pick-up", "drop-off", "drop off"], title: "Enjoy Convenient Pickup and Drop-off" },
  { keywords: ["hotel", "accommodation"], title: "Enjoy a Comfortable Hotel Stay" },
  { keywords: ["private tour"], title: "Enjoy Your Own Private Tour" },
  { keywords: ["heritage"], title: "Discover India's Rich Cultural Heritage" },
  { keywords: ["sightseeing"], title: "Explore Famous Attractions and Landmarks" },
];

function getHighlightTitle(highlight: string) {
  const text = highlight.toLowerCase();

  const matchedRule = highlightTitleRules.find((rule) =>
    rule.keywords.some((keyword) => text.includes(keyword))
  );

  if (matchedRule) {
    return matchedRule.title;
  }

  // Use the actual highlight text instead of a generic heading.
  const firstClause = highlight
    .trim()
    .replace(/\s+/g, " ")
    .split(/[.!?;]/)[0]
    .trim();

  const words = firstClause.split(" ");

  if (words.length <= 7) {
    return firstClause;
  }

  return `${words.slice(0, 7).join(" ")}...`;
}

export default function TourHighlights({
  highlights,
}: TourHighlightsProps) {
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-sm font-bold uppercase tracking-[3px] text-[#d4af37]">
            Experience the Best
          </span>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#08142d] sm:text-4xl">
            Tour Highlights
          </h2>

          <div className="mt-4 h-1 w-[70px] rounded-full bg-[#d4af37]" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {highlights.map((highlight, index) => (
            <div
              key={`${highlight}-${index}`}
              className="flex min-h-[150px] flex-col rounded-2xl border-t-4 border-[#d4af37] bg-[#f8f9fb] p-6 shadow-[0_8px_22px_rgba(8,20,45,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#08142d] text-sm font-bold text-[#d4af37]">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="mb-2 text-lg font-extrabold text-[#08142d]">
                {getHighlightTitle(highlight)}
              </h3>

              <p className="m-0 text-base leading-relaxed text-gray-600">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
