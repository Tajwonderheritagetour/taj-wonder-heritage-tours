import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const canonicalUrl =
  "https://www.tajwonderheritagetours.com/blog/taj-mahal-sunrise-vs-sunset";

const ogImageUrl =
  "https://www.tajwonderheritagetours.com/images/blog/taj-mahal-sunrise-vs-sunset.jpg";

export const metadata: Metadata = {
  title:
    "Taj Mahal Sunrise vs Sunset – Which One is Better? (2026 Guide)",
  description:
    "Compare the Taj Mahal at sunrise and sunset. Discover the best time to visit, photography tips, crowd levels, weather, and expert travel advice before planning your Agra trip.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title:
      "Taj Mahal Sunrise vs Sunset – Which One is Better?",
    description:
      "A complete comparison of visiting the Taj Mahal at sunrise and sunset.",
    url: canonicalUrl,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Taj Mahal Sunrise vs Sunset",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Taj Mahal Sunrise vs Sunset – Which One is Better?",
    description:
      "A complete comparison of visiting the Taj Mahal at sunrise and sunset.",
    images: [ogImageUrl],
  },
};

const faqs = [
  {
    question: "Is sunrise really better than sunset?",
    answer:
      "For first-time visitors, yes. Sunrise provides softer lighting, fewer crowds, and cooler weather.",
  },
  {
    question: "Is the Taj Mahal less crowded in the morning?",
    answer:
      "Yes. Early morning usually has the lowest number of visitors, especially on weekdays.",
  },
  {
    question: "Can I visit both sunrise and sunset on the same day?",
    answer:
      "Absolutely. Many photographers spend the entire day exploring Agra, visiting Agra Fort and Mehtab Bagh between the two visits.",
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
  color: "#b08d1e",
  fontWeight: 600,
};

export default function TajMahalSunriseVsSunsetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        {/* Hero */}
        <section
          style={{
            background: "#08142d",
            color: "#fff",
            padding: "90px 20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            <span
              style={{
                color: "#d4af37",
                letterSpacing: "3px",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Taj Mahal Travel Guide
            </span>

            <h1
              style={{
                fontSize: "54px",
                marginTop: "20px",
                marginBottom: "20px",
              }}
            >
              Taj Mahal Sunrise vs Sunset – Which One is Better?
            </h1>

            <p
              style={{
                fontSize: "20px",
                lineHeight: "34px",
                color: "#eee",
              }}
            >
              Discover the best time to visit the Taj Mahal by comparing sunrise
              and sunset experiences, photography, crowd levels, weather, and
              travel tips from local experts.
            </p>
          </div>
        </section>

        <section
          style={{
            maxWidth: "1000px",
            margin: "70px auto",
            padding: "0 20px",
          }}
        >
          <Image
            src="/images/blog/taj-mahal-sunrise-vs-sunset.jpg"
            alt="Taj Mahal Sunrise vs Sunset"
            width={1536}
            height={1024}
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "18px",
              marginBottom: "45px",
            }}
          />

          <p
            style={{
              color: "#666",
              fontSize: "16px",
              marginBottom: "35px",
            }}
          >
            Published: July 2026 • By Taj Wonder Heritage Tours
          </p>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
            }}
          >
            The Taj Mahal is one of the most photographed monuments in the world.
            However, one question every traveler asks before visiting is:
            <strong> Should I visit the Taj Mahal at sunrise or sunset?</strong>
          </p>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "25px",
            }}
          >
            Both experiences are spectacular, but they offer completely different
            atmospheres. This guide compares lighting, photography,
            crowd levels, weather, and overall experience to help you decide.
          </p>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "38px",
              color: "#08142d",
            }}
          >
            Sunrise vs Sunset Comparison
          </h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "30px",
              marginBottom: "45px",
            }}
          >
            <thead>
              <tr style={{ background: "#08142d", color: "#fff" }}>
                <th style={{ padding: "16px", textAlign: "left" }}>Feature</th>
                <th style={{ padding: "16px", textAlign: "left" }}>Sunrise</th>
                <th style={{ padding: "16px", textAlign: "left" }}>Sunset</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style={{ padding: "16px" }}>Crowds</td>
                <td style={{ padding: "16px" }}>★★★★★</td>
                <td style={{ padding: "16px" }}>★★★☆☆</td>
              </tr>

              <tr style={{ background: "#f7f7f7" }}>
                <td style={{ padding: "16px" }}>Photography</td>
                <td style={{ padding: "16px" }}>★★★★★</td>
                <td style={{ padding: "16px" }}>★★★★☆</td>
              </tr>

              <tr>
                <td style={{ padding: "16px" }}>Weather</td>
                <td style={{ padding: "16px" }}>Cool &amp; Pleasant</td>
                <td style={{ padding: "16px" }}>Warm Evenings</td>
              </tr>

              <tr style={{ background: "#f7f7f7" }}>
                <td style={{ padding: "16px" }}>Best For</td>
                <td style={{ padding: "16px" }}>
                  First-time Visitors &amp; Photographers
                </td>
                <td style={{ padding: "16px" }}>
                  Romantic Views &amp; Evening Travelers
                </td>
              </tr>
            </tbody>
          </table>

          <h2
            style={{
              fontSize: "38px",
              color: "#08142d",
            }}
          >
            Why Sunrise is the Most Popular Choice
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "25px",
            }}
          >
            Most photographers and experienced travelers recommend visiting
            the Taj Mahal at sunrise. The marble reflects soft golden light,
            temperatures remain comfortable, and the monument is significantly
            less crowded during the first hour after opening—making a{" "}
            <Link href="/tours/taj-mahal-sunrise-tour" style={inlineLinkStyle}>
              private Taj Mahal Sunrise Tour
            </Link>{" "}
            especially popular for early risers.
          </p>

          <ul
            style={{
              marginTop: "25px",
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>✔ Beautiful golden morning light</li>
            <li>✔ Fewer tourists</li>
            <li>✔ Cooler weather</li>
            <li>✔ Better photography opportunities</li>
            <li>✔ Peaceful atmosphere</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "38px",
              color: "#08142d",
            }}
          >
            Why Sunset is Equally Beautiful
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "25px",
            }}
          >
            Sunset offers a completely different experience. As the day comes to
            an end, the Taj Mahal glows with warm orange and pink tones while the
            surrounding gardens become more relaxed. It is an excellent choice for
            couples and visitors who prefer evening sightseeing or an{" "}
            <Link href="/tours/agra-overnight-tour" style={inlineLinkStyle}>
              overnight Agra stay
            </Link>
            .
          </p>

          <ul
            style={{
              marginTop: "25px",
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>✔ Beautiful evening colors</li>
            <li>✔ Romantic atmosphere</li>
            <li>✔ Comfortable during winter months</li>
            <li>✔ Perfect for relaxed sightseeing</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "38px",
              color: "#08142d",
            }}
          >
            Best Months to Visit
          </h2>

          <p
            style={{
              fontSize: "19px",
              lineHeight: "34px",
              color: "#444",
              marginTop: "25px",
            }}
          >
            October to March offers the best weather for visiting the Taj Mahal.
            During these months, sunrise is cool and clear, while sunsets provide
            pleasant temperatures and colorful skies. You can also compare
            seasonal details in our{" "}
            <Link href="/blog/best-time-to-visit-taj-mahal" style={inlineLinkStyle}>
              best time to visit Taj Mahal guide
            </Link>
            .
          </p>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "38px",
              color: "#08142d",
            }}
          >
            Photography Tips
          </h2>

          <ul
            style={{
              marginTop: "25px",
              lineHeight: "34px",
              fontSize: "18px",
              color: "#444",
            }}
          >
            <li>📸 Arrive 30–45 minutes before opening for sunrise.</li>
            <li>📸 Carry a wide-angle lens for full monument shots.</li>
            <li>📸 Visit the reflecting pool early before crowds arrive.</li>
            <li>📸 Wear light-colored clothing for better portraits.</li>
            <li>📸 Avoid weekends and public holidays if possible.</li>
          </ul>

          <h2
            style={{
              marginTop: "60px",
              fontSize: "38px",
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
              Experience the Taj Mahal with Local Experts
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "32px",
                maxWidth: "750px",
                margin: "0 auto 35px",
              }}
            >
              Whether you choose sunrise or sunset, our experienced local guides
              and private chauffeurs ensure an unforgettable Taj Mahal
              experience—with optional hotel and monument ticket add-ons.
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
                href="/tours/taj-mahal-sunrise-tour"
                style={{
                  display: "inline-block",
                  background: "#d4af37",
                  color: "#08142d",
                  padding: "16px 32px",
                  borderRadius: "50px",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Sunrise Tour →
              </Link>

              <Link
                href="/tours/same-day-taj-mahal-tour"
                style={{
                  display: "inline-block",
                  background: "rgba(255,255,255,0.12)",
                  color: "#fff",
                  padding: "16px 32px",
                  borderRadius: "50px",
                  textDecoration: "none",
                  fontWeight: 700,
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                Same Day Tour →
              </Link>

              <a
                href={`https://wa.me/917830716981?text=${encodeURIComponent(
                  "Hello Taj Wonder Heritage Tours! I read your Sunrise vs Sunset guide and would like a custom Taj Mahal quote."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#25D366",
                  color: "#fff",
                  padding: "16px 32px",
                  borderRadius: "50px",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                Chat on WhatsApp
              </a>
            </div>
          </section>
        </section>
      </main>
    </>
  );
}