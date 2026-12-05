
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
import Script from "next/script";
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

  return (
    <>
      <TourSchema tour={tour} />

      <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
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
          }),
        }}
      />

      <Navbar />

      <TourHero
        title={tour.title}
        image={tour.image}
        duration={tour.duration}
        location={tour.location}
      />

      {/* GOLDEN TRIANGLE PACKAGE SUMMARY */}

      {tour.slug === "golden-triangle-5-day-tour" && (
        <section className="bg-[#08142d] text-white py-10 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">

              <div className="text-center mb-8">
                <p className="text-[#d4af37] font-semibold uppercase tracking-widest text-sm mb-3">
                  Your Private Luxury Experience
                </p>

                <h2 className="text-2xl md:text-3xl font-bold">
                  5-Day Golden Triangle Tour Package
                </h2>

                <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
                  Discover Delhi, Agra and Jaipur with four nights
                  of 5-star hotel accommodation, daily breakfast
                  and private guided sightseeing.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    5-Star Hotels
                  </h3>
                  <p className="text-sm text-gray-200">
                    Four nights of 5-star accommodation included
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Hotel Stay
                  </h3>
                  <p className="text-sm text-gray-200">
                    Delhi 1 night · Agra 1 night · Jaipur 2 nights
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Daily Breakfast
                  </h3>
                  <p className="text-sm text-gray-200">
                    Breakfast included during your hotel stay
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Private AC Vehicle
                  </h3>
                  <p className="text-sm text-gray-200">
                    Dedicated private car with professional chauffeur
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Local Tour Guides
                  </h3>
                  <p className="text-sm text-gray-200">
                    Local sightseeing guides in the cities
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <h3 className="font-bold text-[#d4af37] mb-2">
                    Taj Mahal Sunrise
                  </h3>
                  <p className="text-sm text-gray-200">
                    Enjoy a memorable early morning Taj Mahal visit
                  </p>
                </div>

              </div>

              <div className="text-center mt-8">

                <p className="text-sm text-gray-300 mb-5 max-w-3xl mx-auto">
                  Lunch, dinner and monument entrance tickets are
                  excluded from the package. These can be arranged
                  separately on request.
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

            <TourHighlights
              highlights={tour.highlights}
            />

            <TourItinerary
              itinerary={tour.itinerary}
            />

            <TourIncludes
              includes={tour.includes}
              excludes={tour.excludes}
            />

            <TourKnowBefore
              items={tour.knowBefore}
            />

            <TourFAQ
              faqs={tour.faqs}
            />

            {/* INQUIRY FORM */}

            <TourInquiryForm tourTitle={tour.title} />

            <RelatedTours currentSlug={tour.slug} />

          </div>

          {/* RIGHT SIDEBAR */}

          <PremiumBookingSidebar tourTitle={tour.title} />

        </div>
      </div>
    </>
  );
}
