import type { Metadata } from "next";
import Link from "next/link";

const canonicalUrl =
  "https://www.tajwonderheritagetours.com/blog/golden-triangle-india-itinerary";

const title =
  "3-Day India Itinerary (Golden Triangle): 3, 5 & 7-Day Routes";

const description =
  "Compare 3, 5 & 7-day India itineraries covering Delhi, the Taj Mahal in Agra & Jaipur. Includes private AC car tips, starting price ($149) & FAQs.";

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
        alt: "Golden Triangle India itinerary covering Delhi, Agra and Jaipur",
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
    question: "What is the Golden Triangle in India?",
    answer:
      "The Golden Triangle is a popular tourist circuit connecting Delhi, Agra and Jaipur. It is known for historic monuments, Mughal architecture, royal palaces, colourful markets and cultural experiences.",
  },
  {
    question: "How many days are enough for the Golden Triangle?",
    answer:
      "Three days are suitable for travellers with limited time, although the journey is fast-paced. Five days allow more time for sightseeing and a more relaxed experience. Seven days are ideal if you want additional experiences and destinations.",
  },
  {
    question: "What is the best route for a 3-day Golden Triangle tour?",
    answer:
      "A practical route starts in Delhi, continues to Agra for the Taj Mahal and Agra Fort, then travels to Jaipur before returning to Delhi. The suggested itinerary includes an overnight stay in Agra and another in Jaipur.",
  },
  {
    question: "What are the main attractions on the Golden Triangle route?",
    answer:
      "Popular attractions include India Gate, Qutub Minar and Humayun's Tomb in Delhi; the Taj Mahal and Agra Fort in Agra; and Amber Fort, Hawa Mahal, City Palace and Jantar Mantar in Jaipur.",
  },
  {
    question: "Can I book a private Golden Triangle tour from Delhi?",
    answer:
      "Yes. Private Golden Triangle tours can include a private air-conditioned vehicle, professional chauffeur and local sightseeing guides. The itinerary and additional services can be discussed according to your travel requirements.",
  },
  {
    question: "What is the starting price of the 3-day Golden Triangle tour?",
    answer:
      "The 3-Day Golden Triangle Tour from Delhi has an indicative starting price of US$149. This is not a fixed package quotation. The final price depends on travel dates, group size and selected services. Contact Taj Wonder Heritage Tours for a personalized quotation.",
  },
  {
    question: "Are hotels and monument entrance tickets included?",
    answer:
      "In the standard arrangements for the 3-day tour, hotel accommodation, monument entrance tickets and meals are not included. These services can be organized separately on request. Always check the inclusions in your final quotation.",
  },
  {
    question: "What is the best time to visit the Golden Triangle?",
    answer:
      "October to March is generally a comfortable period for sightseeing in Delhi, Agra and Jaipur. April to June can be very hot, while the monsoon season may bring rain and humidity.",
  },
  {
    question: "Is the Taj Mahal open every day?",
    answer:
      "The Taj Mahal is closed to general visitors every Friday. Plan your Agra visit accordingly, especially if you want to see the monument at sunrise.",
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

const headingStyle = {
  marginTop: "60px",
  fontSize: "clamp(28px, 4vw, 38px)",
  lineHeight: 1.25,
  color: "#08142d",
};

const paragraphStyle = {
  fontSize: "18px",
  lineHeight: "1.9",
  color: "#444",
  marginTop: "18px",
};

const listStyle = {
  lineHeight: "2",
  fontSize: "18px",
  color: "#444",
  paddingLeft: "25px",
};

export default function GoldenTriangleItineraryPage() {
  const whatsappUrl = `https://wa.me/917830716981?text=${encodeURIComponent(
    "Hello Taj Wonder Heritage Tours! I read your Golden Triangle itinerary guide and would like a customized tour quotation. Please share the itinerary, availability and best price."
  )}`;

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
            padding: "85px 20px",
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
              fontSize: "clamp(34px, 6vw, 54px)",
              lineHeight: 1.2,
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            3-Day India Itinerary: Golden Triangle Guide
          </h1>

          <p
            style={{
              fontSize: "20px",
              maxWidth: "900px",
              margin: "auto",
              lineHeight: "1.8",
              color: "#ddd",
            }}
          >
            Planning a trip to India? Discover practical 3-day, 5-day and
            7-day Golden Triangle itineraries covering Delhi, Agra and
            Jaipur, with sightseeing suggestions and travel tips.
          </p>
        </section>

        {/* Article */}
        <section
          style={{
            maxWidth: "1100px",
            margin: "65px auto",
            padding: "0 20px",
          }}
        >
          <img
            src="/images/blog/golden-triangle-itinerary.jpg"
            alt="Golden Triangle India travel route covering Delhi, Agra and Jaipur"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "18px",
              marginBottom: "35px",
            }}
          />

          <p style={paragraphStyle}>
            India&apos;s famous Golden Triangle connects three historic cities:
            Delhi, Agra and Jaipur. This popular travel circuit offers an
            introduction to India&apos;s history, architecture, culture and
            traditions. From the historic landmarks of Delhi to the
            magnificent Taj Mahal in Agra and the royal palaces of Jaipur,
            every destination offers a different experience.
          </p>

          <p style={paragraphStyle}>
            The right itinerary depends on how much time you have. A
            3-day Golden Triangle trip is suitable for a short visit,
            while a 5-day journey allows more time to explore. If you have
            a full week, you can add more cultural experiences and
            interesting places along the route.
          </p>

          <p style={paragraphStyle}>
            This guide explains the suggested routes and helps you choose
            the right Golden Triangle India itinerary for your trip.
          </p>

          {/* At-a-glance comparison table */}
          <div style={{ overflowX: "auto", marginTop: "28px" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "16px",
                color: "#333",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#08142d",
                    color: "#fff",
                    textAlign: "left",
                  }}
                >
                  <th style={{ padding: "12px 14px" }}>Duration</th>
                  <th style={{ padding: "12px 14px" }}>Pace</th>
                  <th style={{ padding: "12px 14px" }}>Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #e5e5e5" }}>
                  <td style={{ padding: "12px 14px" }}>
                    <strong>3 Days</strong>
                  </td>
                  <td style={{ padding: "12px 14px" }}>Fast-paced</td>
                  <td style={{ padding: "12px 14px" }}>
                    First-timers with tight schedules (from US$149*)
                  </td>
                </tr>
                <tr style={{ borderBottom: "1px solid #e5e5e5" }}>
                  <td style={{ padding: "12px 14px" }}>
                    <strong>5 Days</strong>
                  </td>
                  <td style={{ padding: "12px 14px" }}>Balanced</td>
                  <td style={{ padding: "12px 14px" }}>
                    Extra time in Agra/Jaipur &amp; markets
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "12px 14px" }}>
                    <strong>7 Days</strong>
                  </td>
                  <td style={{ padding: "12px 14px" }}>Relaxed</td>
                  <td style={{ padding: "12px 14px" }}>
                    Fatehpur Sikri or extensions (Varanasi/Rishikesh)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Quick itinerary links */}
          <div
            style={{
              marginTop: "35px",
              padding: "28px",
              background: "#f7f5ef",
              borderRadius: "14px",
              borderLeft: "5px solid #d4af37",
            }}
          >
            <h2 style={{ color: "#08142d", marginTop: 0 }}>
              Choose Your Golden Triangle Itinerary
            </h2>

            <ul style={listStyle}>
              <li>
                <Link
                  href="/tours/golden-triangle-3-day-tour"
                  style={inlineLinkStyle}
                >
                  3-Day Golden Triangle Tour from Delhi
                </Link>{" "}
                – for travellers with limited time.
              </li>
              <li>
                <Link
                  href="/tours/golden-triangle-5-day-tour"
                  style={inlineLinkStyle}
                >
                  5-Day Golden Triangle Tour from Delhi
                </Link>{" "}
                – for a more relaxed sightseeing experience.
              </li>
            </ul>
          </div>

          {/* Overview */}
          <h2 style={headingStyle}>
            Why Is It Called the Golden Triangle?
          </h2>

          <p style={paragraphStyle}>
            The route connecting Delhi, Agra and Jaipur forms a
            triangular shape on the map. These three destinations are
            known for their historical monuments, impressive architecture
            and cultural heritage.
          </p>

          <p style={paragraphStyle}>
            Delhi showcases several centuries of Indian history. Agra
            is home to the world-famous Taj Mahal and important Mughal
            monuments. Jaipur, Rajasthan&apos;s Pink City, is known for its
            magnificent forts, royal palaces and traditional markets.
          </p>

          {/* 3 Day */}
          <h2 style={headingStyle}>
            3-Day Golden Triangle India Itinerary
          </h2>

          <p style={paragraphStyle}>
            If you have only three days, you can visit the highlights of
            Delhi, Agra and Jaipur on a fast-paced private journey. The
            suggested route starts in Delhi, continues to Agra, then
            Jaipur, and finishes with a return drive to Delhi.
          </p>

          <p style={paragraphStyle}>
            Travellers interested in this route can explore our{" "}
            <Link
              href="/tours/golden-triangle-3-day-tour"
              style={inlineLinkStyle}
            >
              private 3-Day Golden Triangle Tour from Delhi
            </Link>
            . It includes a private air-conditioned vehicle, professional
            chauffeur and private local sightseeing guides in all three
            cities. The indicative starting price is US$149; the final
            quotation depends on your travel dates, group size and
            selected services.
          </p>

          <h3 style={{ marginTop: "35px", color: "#08142d" }}>
            Day 1 – Delhi Sightseeing and Drive to Agra
          </h3>

          <p style={paragraphStyle}>
            Begin your journey with pickup from your preferred location
            in Delhi, including the airport or your hotel. Depending on
            your available time, explore some of the capital&apos;s important
            attractions before driving to Agra.
          </p>

          <ul style={listStyle}>
            <li>India Gate</li>
            <li>Qutub Minar</li>
            <li>Humayun&apos;s Tomb</li>
            <li>Lotus Temple, subject to available time</li>
            <li>Drive to Agra via the Yamuna Expressway</li>
            <li>Overnight stay in Agra</li>
          </ul>

          <p style={paragraphStyle}>
            Explore more about the capital in our{" "}
            <Link href="/destinations/delhi" style={inlineLinkStyle}>
              Delhi travel guide
            </Link>
            .
          </p>

          <h3 style={{ marginTop: "35px", color: "#08142d" }}>
            Day 2 – Taj Mahal, Agra Fort and Drive to Jaipur
          </h3>

          <p style={paragraphStyle}>
            Start the day with a visit to the magnificent Taj Mahal.
            Discover the monument&apos;s Mughal architecture and history
            before continuing to Agra Fort. Later, travel to Jaipur,
            Rajasthan&apos;s famous Pink City.
          </p>

          <ul style={listStyle}>
            <li>Taj Mahal visit, with sunrise timing when arranged</li>
            <li>Explore the historic Agra Fort</li>
            <li>Optional Mehtab Bagh visit, depending on available time</li>
            <li>Drive from Agra to Jaipur</li>
            <li>Overnight stay in Jaipur</li>
          </ul>

          <p style={paragraphStyle}>
            Read more about{" "}
            <Link href="/destinations/agra" style={inlineLinkStyle}>
              Agra and its famous monuments
            </Link>{" "}
            before planning your visit.
          </p>

          <h3 style={{ marginTop: "35px", color: "#08142d" }}>
            Day 3 – Jaipur Sightseeing and Return to Delhi
          </h3>

          <p style={paragraphStyle}>
            Explore Jaipur&apos;s royal heritage with visits to its famous
            forts, palaces and historic landmarks. After sightseeing,
            begin the return journey to Delhi, where your tour can end
            at the airport, your hotel or another agreed location.
          </p>

          <ul style={listStyle}>
            <li>Amber Fort</li>
            <li>Hawa Mahal</li>
            <li>City Palace</li>
            <li>Jantar Mantar</li>
            <li>Photo stop at Jal Mahal, if time permits</li>
            <li>Private drive back to Delhi</li>
          </ul>

          <p style={paragraphStyle}>
            Discover more in our{" "}
            <Link href="/destinations/jaipur" style={inlineLinkStyle}>
              Jaipur destination guide
            </Link>
            .
          </p>

          <div
            style={{
              marginTop: "35px",
              padding: "28px",
              background: "#f7f5ef",
              borderRadius: "14px",
            }}
          >
            <h3 style={{ color: "#08142d", marginTop: 0 }}>
              Interested in the 3-Day Private Golden Triangle Tour?
            </h3>

            <p style={paragraphStyle}>
              Explore the actual package, sightseeing arrangements,
              inclusions and exclusions before requesting your quotation.
            </p>

            <Link
              href="/tours/golden-triangle-3-day-tour"
              style={inlineLinkStyle}
            >
              View 3-Day Golden Triangle Tour details →
            </Link>
          </div>

          {/* 5 Day */}
          <h2 style={headingStyle}>
            5-Day Golden Triangle India Itinerary
          </h2>

          <p style={paragraphStyle}>
            Five days offer more time to discover Delhi, Agra and Jaipur
            without making every sightseeing day feel rushed. You can
            spend additional time at historical attractions, explore
            local markets and enjoy the different cultures of the three
            cities.
          </p>

          <h3 style={{ marginTop: "30px", color: "#08142d" }}>
            Suggested 5-Day Route
          </h3>

          <ul style={listStyle}>
            <li>
              <strong>Day 1:</strong> Arrive in Delhi and explore selected
              city attractions.
            </li>
            <li>
              <strong>Day 2:</strong> Continue Delhi sightseeing and travel
              to Agra.
            </li>
            <li>
              <strong>Day 3:</strong> Visit the Taj Mahal and Agra Fort.
            </li>
            <li>
              <strong>Day 4:</strong> Travel to Jaipur and explore selected
              attractions.
            </li>
            <li>
              <strong>Day 5:</strong> Enjoy Jaipur sightseeing and arrange
              your onward journey.
            </li>
          </ul>

          <p style={paragraphStyle}>
            Looking for a private trip? Explore our{" "}
            <Link
              href="/tours/golden-triangle-5-day-tour"
              style={inlineLinkStyle}
            >
              5-Day Golden Triangle Tour from Delhi
            </Link>
            . Check the package page for its itinerary, accommodation
            arrangements and included services.
          </p>

          {/* 7 Day */}
          <h2 style={headingStyle}>
            7-Day Golden Triangle India Itinerary
          </h2>

          <p style={paragraphStyle}>
            If you have a full week, you can explore the Golden Triangle
            at a more relaxed pace. Extra days provide opportunities to
            discover additional heritage sites, local experiences and
            destinations around the main route.
          </p>

          <h3 style={{ marginTop: "30px", color: "#08142d" }}>
            Suggested 7-Day Route
          </h3>

          <ul style={listStyle}>
            <li>
              <strong>Days 1–2:</strong> Delhi sightseeing, historic
              landmarks and local experiences.
            </li>
            <li>
              <strong>Days 3–4:</strong> Agra, Taj Mahal, Agra Fort and
              an excursion to Fatehpur Sikri.
            </li>
            <li>
              <strong>Days 5–6:</strong> Jaipur forts, palaces, markets
              and cultural attractions.
            </li>
            <li>
              <strong>Day 7:</strong> Additional local experiences and
              departure.
            </li>
          </ul>

          <p style={paragraphStyle}>
            If you want to extend your journey beyond the three main
            cities, consider our{" "}
            <Link
              href="/tours/golden-triangle-varanasi-tour"
              style={inlineLinkStyle}
            >
              Golden Triangle with Varanasi Tour
            </Link>
            ,{" "}
            <Link
              href="/tours/golden-triangle-rishikesh-tour"
              style={inlineLinkStyle}
            >
              Golden Triangle with Rishikesh Tour
            </Link>{" "}
            or{" "}
            <Link
              href="/tours/rajasthan-heritage-tour-from-delhi"
              style={inlineLinkStyle}
            >
              Rajasthan Heritage Tour from Delhi
            </Link>
            .
          </p>

          {/* Best time */}
          <h2 style={headingStyle}>
            Best Time to Visit the Golden Triangle
          </h2>

          <p style={paragraphStyle}>
            October to March is generally a comfortable time to explore
            Delhi, Agra and Jaipur. The weather is usually more suitable
            for outdoor sightseeing and visiting historical monuments.
          </p>

          <p style={paragraphStyle}>
            April to June can be very hot, particularly in Agra and
            Jaipur. The monsoon months can bring rainfall and humidity.
            Whichever season you choose, plan sightseeing times carefully
            and carry drinking water.
          </p>

          <p style={paragraphStyle}>
            For more information, read our guide to the{" "}
            <Link
              href="/blog/best-time-to-visit-taj-mahal"
              style={inlineLinkStyle}
            >
              best time to visit the Taj Mahal
            </Link>
            .
          </p>

          {/* Travel tips */}
          <h2 style={headingStyle}>
            Useful Golden Triangle Travel Tips
          </h2>

          <ul style={listStyle}>
            <li>Start sightseeing early to make the most of your day.</li>
            <li>Wear comfortable walking shoes at monuments and forts.</li>
            <li>Check monument opening days before finalizing your route.</li>
            <li>Remember that the Taj Mahal is closed every Friday.</li>
            <li>Carry a valid passport or accepted photo identification.</li>
            <li>Keep drinking water with you during sightseeing.</li>
            <li>
              Consider local guides to understand the history and
              architecture of each destination.
            </li>
            <li>
              Allow enough travel time between Delhi, Agra and Jaipur.
            </li>
            <li>
              Confirm hotel accommodation and monument ticket arrangements
              before your journey.
            </li>
          </ul>

          {/* Private tour information */}
          <h2 style={headingStyle}>
            Why Choose a Private Golden Triangle Tour?
          </h2>

          <p style={paragraphStyle}>
            A private tour offers more flexibility than travelling on
            a fixed group schedule. You can discuss your pickup location,
            sightseeing preferences and travel dates before confirming
            your arrangements.
          </p>

          <p style={paragraphStyle}>
            Our private 3-day package includes an air-conditioned
            vehicle, professional English-speaking chauffeur and private
            local sightseeing guides in Delhi, Agra and Jaipur. Hotel
            accommodation, monument tickets and meals are separate
            unless specifically included in your quotation.
          </p>

          <p style={paragraphStyle}>
            Visit the package pages to compare the suggested itineraries:
          </p>

          <ul style={listStyle}>
            <li>
              <Link
                href="/tours/golden-triangle-3-day-tour"
                style={inlineLinkStyle}
              >
                Private 3-Day Golden Triangle Tour from Delhi
              </Link>
            </li>
            <li>
              <Link
                href="/tours/golden-triangle-5-day-tour"
                style={inlineLinkStyle}
              >
                5-Day Golden Triangle Tour from Delhi
              </Link>
            </li>
          </ul>

          {/* FAQs */}
          <h2 style={headingStyle}>
            Frequently Asked Questions About the Golden Triangle
          </h2>

          <div style={{ marginTop: "30px" }}>
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                style={{
                  padding: "20px 0",
                  borderBottom: "1px solid #e5e5e5",
                }}
              >
                <h3
                  style={{
                    color: "#08142d",
                    fontSize: "20px",
                    marginTop: 0,
                    marginBottom: "10px",
                  }}
                >
                  {index + 1}. {faq.question}
                </h3>

                <p
                  style={{
                    lineHeight: "1.8",
                    color: "#555",
                    margin: 0,
                    fontSize: "17px",
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Related guides */}
          <h2 style={headingStyle}>
            Related India Travel Guides and Tours
          </h2>

          <ul style={listStyle}>
            <li>
              <Link
                href="/blog/best-time-to-visit-taj-mahal"
                style={inlineLinkStyle}
              >
                Best Time to Visit the Taj Mahal
              </Link>
            </li>
            <li>
              <Link
                href="/blog/best-places-to-visit-in-agra"
                style={inlineLinkStyle}
              >
                Best Places to Visit in Agra
              </Link>
            </li>
            <li>
              <Link
                href="/blog/things-to-do-in-agra"
                style={inlineLinkStyle}
              >
                Things to Do in Agra
              </Link>
            </li>
            <li>
              <Link
                href="/tours/golden-triangle-3-day-tour"
                style={inlineLinkStyle}
              >
                3-Day Golden Triangle Tour from Delhi
              </Link>
            </li>
            <li>
              <Link
                href="/tours/golden-triangle-5-day-tour"
                style={inlineLinkStyle}
              >
                5-Day Golden Triangle Tour from Delhi
              </Link>
            </li>
            <li>
              <Link
                href="/tours/golden-triangle-varanasi-tour"
                style={inlineLinkStyle}
              >
                Golden Triangle with Varanasi Tour
              </Link>
            </li>
            <li>
              <Link
                href="/tours/golden-triangle-rishikesh-tour"
                style={inlineLinkStyle}
              >
                Golden Triangle with Rishikesh Tour
              </Link>
            </li>
          </ul>

          {/* Final CTA */}
          <section
            style={{
              marginTop: "80px",
              background: "#08142d",
              padding: "45px 25px",
              borderRadius: "18px",
              textAlign: "center",
              color: "#fff",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(27px, 4vw, 36px)",
                marginTop: 0,
                marginBottom: "20px",
              }}
            >
              Plan Your Golden Triangle Journey
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "1.8",
                maxWidth: "760px",
                margin: "0 auto 30px",
                color: "#eee",
              }}
            >
              Explore Delhi, Agra and Jaipur with Taj Wonder Heritage
              Tours. Tell us your travel dates, group size and preferred
              arrangements to receive a customized tour quotation.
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
                href="/tours/golden-triangle-3-day-tour"
                style={{
                  display: "inline-block",
                  background: "#d4af37",
                  color: "#08142d",
                  textDecoration: "none",
                  padding: "15px 27px",
                  borderRadius: "50px",
                  fontWeight: 700,
                }}
              >
                View 3-Day Tour →
              </Link>

              <Link
                href="/tours/golden-triangle-5-day-tour"
                style={{
                  display: "inline-block",
                  background: "#fff",
                  color: "#08142d",
                  textDecoration: "none",
                  padding: "15px 27px",
                  borderRadius: "50px",
                  fontWeight: 700,
                }}
              >
                View 5-Day Tour →
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#25D366",
                  color: "#fff",
                  textDecoration: "none",
                  padding: "15px 27px",
                  borderRadius: "50px",
                  fontWeight: 700,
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