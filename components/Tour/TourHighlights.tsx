
interface TourHighlightsProps {
  highlights: string[];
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
              className="flex min-h-[120px] flex-col rounded-2xl border-t-4 border-[#d4af37] bg-[#f8f9fb] p-6 shadow-[0_8px_22px_rgba(8,20,45,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#08142d] text-sm font-bold text-[#d4af37]">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-lg font-extrabold leading-relaxed text-[#08142d]">
                {highlight}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
