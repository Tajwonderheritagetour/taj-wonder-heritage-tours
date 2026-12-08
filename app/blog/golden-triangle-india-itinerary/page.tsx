import type { Metadata } from "next";
import Link from "next/link";

const canonicalUrl =
  "https://www.tajwonderheritagetours.com/blog/golden-triangle-india-itinerary";

const title =
  "Golden Triangle India Itinerary (3, 5 & 7 Days) | Delhi, Agra & Jaipur";

const description =
  "Planning your first trip to India? Discover 3-day, 5-day and 7-day Golden Triangle itineraries covering Delhi, Agra and Jaipur with practical travel tips.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    type: "article",
    images: [
      {
        url: "https://www.tajwonderheritagetours.com/images/blog/golden-triangle-itinerary.jpg",
        width: 1200,
        height: 630,
        alt: "Golden Triangle India Itinerary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      "https://www.tajwonderheritagetours.com/images/blog/golden-triangle-itinerary.jpg",
    ],
  },
};

const faqs = [
  {
    question: "Is 3 days enough for the Golden Triangle?",
    answer:
      "Yes, but it will be a fast-paced trip. A 5-day itinerary is ideal for most travellers.",
  },
  {
    question: "Which city is the highlight?",
    answer:
      "Agra is home to the Taj Mahal, Delhi offers historical monuments, and Jaipur showcases Rajasthan's royal heritage.",
  },
  {
    question: "Can I customize my itinerary?",
    answer:
      "Absolutely. Private tours allow complete flexibility based on your interests and travel dates.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const inlineLinkStyle = {
  color: "#08142d",
  fontWeight: 700,
  textDecoration: "none",
  borderBottom: "2px solid #d4af37",
};

export default function GoldenTriangleItineraryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        <section
          style={{
            background: "#08142d",
            padding: "90px 20px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            INDIA TRAVEL GUIDE
          </span>

          <h1
            style={{
              fontSize: "54px",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            Golden Triangle India Itinerary
          </h1>

          <p
            style={{
              fontSize: "20px",
              maxWidth: "900px",
              margin: "auto",
              lineHeight: "34px",
              color: "#ddd",
            }}
          >
            Planning your first trip to India? Discover the perfect
            3-day, 5-day and 7-day Golden Triangle itinerary covering
            Delhi, Agra and Jaipur with expert travel tips.
          </p>
        </section>

        <section
          style={{
            maxWidth: "1100px",
            margin: "70px auto",
            padding: "0 20px",
          }}
        >
          <img
            src="/images/blog/golden-triangle-itinerary.jpg"
            alt="Golden Triangle India Itinerary"
            style={{
              width: "100%",
              borderRadius: "18px",
              marginBottom: "40px",
            }}
          />

          <p
            style={{
              fontSize: "20px",
              lineHeight: "36px",
              color: "#444",
            }}
          >
            India&apos;s famous Golden Triangle connects Delhi, Agra and Jaipur,
            offering an unforgettable introduction to India&apos;s history,
            culture, architecture and cuisine. Whether you have three days
            or an entire week, this guide will help you choose the perfect
            itinerary.
          </p>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            Why is it called the Golden Triangle?
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "20px",
            }}
          >
            The route between Delhi, Agra and Jaipur forms a triangle on the
            map. These three historic cities showcase India&apos;s rich heritage,
            magnificent Mughal architecture, vibrant culture and royal
            palaces, making it the country&apos;s most popular travel circuit.
          </p>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            3-Day Golden Triangle Itinerary
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "32px",
              color: "#555",
              marginTop: "16px",
            }}
          >
            Short on time? A fast-paced 3-day route or a{" "}
            <Link
              href="/tours/jaipur-overnight-tour-from-delhi"
              style={inlineLinkStyle}
            >
              private overnight trip from Delhi
            </Link>{" "}
            lets you sample key landmarks before moving on.
          </p>

          <h3 style={{ marginTop: "30px", color: "#08142d" }}>
            Day 1 –{" "}
            <Link
              href="/destinations/delhi"
              style={{
                color: "#08142d",
                textDecoration: "none",
                borderBottom: "2px solid #d4af37",
              }}
            >
              Delhi
            </Link>
          </h3>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>India Gate</li>
            <li>Qutub Minar</li>
            <li>Humayun&apos;s Tomb</li>
            <li>Lotus Temple</li>
            <li>Drive past Parliament House</li>
            <li>Overnight in Delhi</li>
          </ul>

          <h3 style={{ marginTop: "35px", color: "#08142d" }}>
            Day 2 –{" "}
            <Link
              href="/destinations/agra"
              style={{
                color: "#08142d",
                textDecoration: "none",
                borderBottom: "2px solid #d4af37",
              }}
            >
              Agra
            </Link>
          </h3>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>Sunrise at the Taj Mahal</li>
            <li>Agra Fort</li>
            <li>Itmad-ud-Daulah (Baby Taj)</li>
            <li>Mehtab Bagh</li>
            <li>Overnight in Agra</li>
          </ul>

          <h3 style={{ marginTop: "35px", color: "#08142d" }}>
            Day 3 –{" "}
            <Link
              href="/destinations/jaipur"
              style={{
                color: "#08142d",
                textDecoration: "none",
                borderBottom: "2px solid #d4af37",
              }}
            >
              Jaipur
            </Link>
          </h3>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>Amber Fort</li>
            <li>Hawa Mahal</li>
            <li>City Palace</li>
            <li>Jantar Mantar</li>
            <li>Return or continue your journey</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            5-Day Golden Triangle Itinerary
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "20px",
            }}
          >
            A 5-day itinerary allows more time to explore each destination,
            visit local markets, enjoy cultural experiences and travel at a
            relaxed pace.
          </p>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "32px",
              color: "#555",
              marginTop: "20px",
            }}
          >
            Looking for a private trip? Explore our{" "}
            <Link
              href="/tours/golden-triangle-5-day-tour"
              style={inlineLinkStyle}
            >
              5-Day Golden Triangle Tour from Delhi
            </Link>{" "}
            covering Delhi, Agra and Jaipur with private transportation, local
            guides, and optional hotel or monument ticket add-ons.
          </p>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>2 Days in Delhi</li>
            <li>2 Days in Agra</li>
            <li>1 Day in Jaipur</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            7-Day Golden Triangle Itinerary
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "20px",
            }}
          >
            If you have a full week, you can enjoy India&apos;s famous Golden
            Triangle at a relaxed pace while adding memorable experiences such as
            Fatehpur Sikri, Chand Baori, local food walks, cultural performances
            and shopping—or extend your route into{" "}
            <Link
              href="/tours/golden-triangle-varanasi-tour"
              style={inlineLinkStyle}
            >
              Varanasi
            </Link>
            ,{" "}
            <Link
              href="/tours/golden-triangle-rishikesh-tour"
              style={inlineLinkStyle}
            >
              Rishikesh
            </Link>{" "}
            or a{" "}
            <Link
              href="/tours/rajasthan-heritage-tour-from-delhi"
              style={inlineLinkStyle}
            >
              Rajasthan heritage circuit
            </Link>
            .
          </p>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>Day 1–2: Delhi Sightseeing</li>
            <li>Day 3–4: Agra &amp; Fatehpur Sikri</li>
            <li>Day 5–6: Jaipur Heritage Tour</li>
            <li>Day 7: Local Experiences &amp; Departure</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            Best Time to Visit
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "20px",
            }}
          >
            October to March is the ideal time to explore the Golden Triangle.
            Pleasant weather makes sightseeing comfortable, while clear skies
            provide excellent photography conditions.
          </p>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            Travel Tips
          </h2>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>✔ Start early every day to avoid traffic.</li>
            <li>✔ Carry comfortable walking shoes.</li>
            <li>✔ Book Taj Mahal sunrise tickets in advance.</li>
            <li>✔ Dress modestly while visiting monuments.</li>
            <li>✔ Keep a reusable water bottle during sightseeing.</li>
            <li>✔ Hire an experienced local guide for a richer experience.</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            Frequently Asked Questions
          </h2>

          <div style={{ marginTop: "30px" }}>
            {faqs.map((faq, index) => (
              <div key={faq.question}>
                <h3
                  style={{
                    color: "#08142d",
                    marginTop: index === 0 ? 0 : "30px",
                  }}
                >
                  {faq.question}
                </h3>
                <p style={{ lineHeight: "32px", color: "#555" }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "40px",
              color: "#08142d",
            }}
          >
            Related Guides &amp; Tours
          </h2>

          <ul
            style={{
              lineHeight: "34px",
              fontSize: "18px",
            }}
          >
            <li>
              <Link href="/blog/best-time-to-visit-taj-mahal">
                Best Time to Visit Taj Mahal
              </Link>
            </li>
            <li>
              <Link href="/blog/best-places-to-visit-in-agra">
                Best Places to Visit in Agra
              </Link>
            </li>
            <li>
              <Link href="/blog/things-to-do-in-agra">
                Things to Do in Agra
              </Link>
            </li>
            <li>
              <Link href="/tours/golden-triangle-5-day-tour">
                5-Day Golden Triangle Tour
              </Link>
            </li>
            <li>
              <Link href="/tours/golden-triangle-varanasi-tour">
                Golden Triangle with Varanasi Tour
              </Link>
            </li>
            <li>
              <Link href="/tours/golden-triangle-rishikesh-tour">
                Golden Triangle with Rishikesh Tour
              </Link>
            </li>
          </ul>

          <section
            style={{
              marginTop: "80px",
              background: "#08142d",
              padding: "50px",
              borderRadius: "18px",
              textAlign: "center",
              color: "#fff",
            }}
          >
            <h2
              style={{
                fontSize: "36px",
                marginBottom: "20px",
              }}
            >
              Plan Your Golden Triangle Journey
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "32px",
                maxWidth: "760px",
                margin: "0 auto 35px",
              }}
            >
              Explore Delhi, Agra and Jaipur with Taj Wonder Heritage Tours.
              Enjoy private transportation, experienced guides and customizable
              itineraries with optional hotel and ticket add-ons.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/tours/golden-triangle-5-day-tour"
                style={{
                  display: "inline-block",
                  background: "#d4af37",
                  color: "#08142d",
                  textDecoration: "none",
                  padding: "16px 32px",
                  borderRadius: "50px",
                  fontWeight: "bold",
                }}
              >
                View Golden Triangle Tour →
              </Link>

              <a
                href={`https://wa.me/917830716981?text=${encodeURIComponent(
                  "Hello Taj Wonder Heritage Tours! I read your Golden Triangle itinerary guide and would like a custom quote."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#25D366",
                  color: "#fff",
                  textDecoration: "none",
                  padding: "16px 32px",
                  borderRadius: "50px",
                  fontWeight: "bold",
                }}
              >
                Get Custom Quote on WhatsApp
              </a>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}