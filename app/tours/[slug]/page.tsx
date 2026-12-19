
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { tours } from "@/lib/tours";

import Navbar from "@/components/layout/Navbar";
import RelatedTours from "@/components/Tour/RelatedTours";
import TourHero from "@/components/Tour/TourHero";
import TourOverview from "@/components/Tour/TourOverview";
import TourHighlights from "@/components/Tour/TourHighlights";
import TourItinerary from "@/components/Tour/TourItinerary";
import TourIncludes from "@/components/Tour/TourIncludes";
import TourKnowBefore from "@/components/Tour/TourKnowBefore";
import TourFAQ from "@/components/Tour/TourFAQ";
import PremiumBookingSidebar from "@/components/Tour/PremiumBookingSidebar";
import TourInquiryForm from "@/components/Tour/TourInquiryForm";
import TourSchema from "@/components/seo/TourSchema";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const tour = Object.values(tours).find(
    (item) => item.slug === slug
  );

  if (!tour) {
    return {};
  }

  return {
    title: tour.seoTitle,
    description: tour.seoDescription,
    keywords: tour.keywords,

    alternates: {
      canonical: tour.canonical,
    },

    openGraph: {
      title: tour.seoTitle,
      description: tour.seoDescription,
      url: tour.canonical,
      images: [
        {
          url: tour.image,
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: tour.seoTitle,
      description: tour.seoDescription,
      images: [tour.image],
    },
  };
}

export default async function TourPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const tour = Object.values(tours).find(
    (item) => item.slug === slug
  );

  if (!tour) {
    notFound();
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tour.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <TourSchema tour={tour} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <TourHero
        title={tour.title}
        image={tour.image}
        duration={tour.duration}
        location={tour.location}
      />

      {/* 3-DAY GOLDEN TRIANGLE PACKAGE SUMMARY */}
      {tour.slug === "golden-triangle-3-day-tour" && (
        <section className="bg-[#08142d] text-white py-10 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              <p className="text-[#d4af37] font-semibold uppercase tracking-widest text-sm mb-3">
                Your Private Golden Triangle Experience
              </p>

              <h2 className="text-2xl md:text-3xl font-bold">
                3-Day Delhi, Agra and Jaipur Private Tour
              </h2>

              <div className="my-6">
                <p className="text-sm text-gray-300 mb-1">
                  Tour starting price
                </p>
                <p className="text-4xl md:text-5xl font-extrabold text-[#d4af37]">
                  Starting from US$149
                </p>
                <p className="text-sm text-gray-300 mt-2">
                  Indicative starting price. Final quotation depends on your
                  travel dates, group size and selected services.
                </p>
              </div>

              <p className="text-gray-300 mt-4 mb-8 max-w-2xl mx-auto">
                Explore India's famous Golden Triangle with your own private
                vehicle, professional chauffeur and private local sightseeing
                guides in Delhi, Agra and Jaipur.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Private AC Vehicle
                  </h3>
                  <p className="text-sm text-gray-200">
                    Travel in a private air-conditioned vehicle with a
                    professional chauffeur.
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Local Tour Guides
                  </h3>
                  <p className="text-sm text-gray-200">
                    Private local sightseeing guides in Delhi, Agra and Jaipur.
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Taj Mahal and Agra Fort
                  </h3>
                  <p className="text-sm text-gray-200">
                    Discover the Taj Mahal and the magnificent Mughal
                    architecture of Agra Fort.
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Jaipur Heritage
                  </h3>
                  <p className="text-sm text-gray-200">
                    Explore Amber Fort, City Palace, Hawa Mahal and other
                    famous Jaipur attractions.
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Hotels and Tickets
                  </h3>
                  <p className="text-sm text-gray-200">
                    Hotel accommodation and monument entrance tickets can be
                    arranged separately on request.
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Flexible Itinerary
                  </h3>
                  <p className="text-sm text-gray-200">
                    Discuss your preferred pickup, drop-off and sightseeing
                    arrangements with our team.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm text-gray-300 mb-5 max-w-3xl mx-auto">
                  The final quotation is prepared according to your travel
                  dates, group size and selected services. Hotels, meals and
                  monument entrance tickets are not included unless separately
                  arranged.
                </p>

                <a
                  href="#tour-inquiry"
                  className="inline-flex items-center justify-center rounded-lg bg-[#d4af37] px-8 py-4 font-bold text-[#08142d] transition hover:bg-white"
                >
                  Request Your Free Quote
                </a>

                <p className="text-xs text-gray-400 mt-3">
                  Share your travel dates and group size for a personalized
                  quotation.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5-DAY GOLDEN TRIANGLE PACKAGE SUMMARY */}
      {tour.slug === "golden-triangle-5-day-tour" && (
        <section className="bg-[#08142d] text-white py-10 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-8">
                <p className="text-[#d4af37] font-semibold uppercase tracking-widest text-sm mb-3">
                  Your Private Golden Triangle Experience
                </p>

                <h2 className="text-2xl md:text-3xl font-bold">
                  5-Day Golden Triangle Private Tour
                </h2>

                <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
                  Discover Delhi, Agra and Jaipur ({tour.price}) with a private
                  AC vehicle, professional chauffeur and local guides — plus
                  optional hotel and monument ticket add-ons.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Private AC Vehicle
                  </h3>
                  <p className="text-sm text-gray-200">
                    Dedicated Sedan, Innova Crysta or Tempo Traveller for 5 days
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Local Tour Guides
                  </h3>
                  <p className="text-sm text-gray-200">
                    Approved local sightseeing guides in Delhi, Agra and Jaipur
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Taj Mahal Sunrise
                  </h3>
                  <p className="text-sm text-gray-200">
                    Memorable early morning Taj Mahal visit with skip-the-line guidance
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Flexible Hotels (Optional)
                  </h3>
                  <p className="text-sm text-gray-200">
                    Add 3-star, 4-star, 5-star or heritage stays in Delhi, Agra and Jaipur
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    All Tolls & Parking
                  </h3>
                  <p className="text-sm text-gray-200">
                    Fuel, interstate taxes, parking and driver allowance included
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    100% Customizable
                  </h3>
                  <p className="text-sm text-gray-200">
                    Adjust pacing, pickup city, or add monument tickets on request
                  </p>
                </div>
              </div>

              <div className="text-center mt-8">
                <p className="text-sm text-gray-300 mb-5 max-w-3xl mx-auto">
                  Base starting price covers private car, chauffeur and local guides.
                  Hotels, meals and monument entrance tickets can be added on request.
                </p>

                <a
                  href="#tour-inquiry"
                  className="inline-flex items-center justify-center rounded-lg bg-[#d4af37] px-8 py-4 font-bold text-[#08142d] transition hover:bg-white"
                >
                  Get Your Best Price
                </a>

                <p className="text-xs text-gray-400 mt-3">
                  Contact us for a personalised quotation.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MAIN TOUR CONTENT */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-10">
            <TourOverview
              overview={tour.overview}
              image={tour.image}
              title={tour.title}
            />

            <TourHighlights highlights={tour.highlights} />

            <TourItinerary itinerary={tour.itinerary} />

            <TourIncludes
              includes={tour.includes}
              excludes={tour.excludes}
            />

            <TourKnowBefore items={tour.knowBefore} />

            <TourFAQ faqs={tour.faqs} />

            {/* INQUIRY FORM */}
            <div id="tour-inquiry">
              <TourInquiryForm tourTitle={tour.title} />
            </div>

            <RelatedTours currentSlug={tour.slug} />
          </div>

          {/* RIGHT SIDEBAR */}
          <PremiumBookingSidebar tourTitle={tour.title} />
        </div>
      </div>
    </>
  );
}
