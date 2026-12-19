"use client";

import React, { useState } from "react";
import FeaturedTours from "@/components/Home/FeaturedTours";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Stats from "@/components/Stats";
import Tours from "@/components/Tours";
import Destinations from "@/components/Destinations";
import Fleet from "@/components/Fleet";
import FAQ from "@/components/FAQ";
import LatestBlogs from "@/components/Home/LatestBlogs";
import Testimonials from "@/components/Home/Testimonials";
import Tripadvisor from "@/components/Tripadvisor";
import Link from "next/link";

export default function Home() {
  const [quickName, setQuickName] = useState("");
  const [quickTour, setQuickTour] = useState("5-Day Golden Triangle Tour");
  const [quickDate, setQuickDate] = useState("");
  const [quickGuests, setQuickGuests] = useState("2 Adults");

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "917830716981";
    const message = `Hi Taj Wonder Heritage Tours! My name is ${
      quickName || "a traveler"
    }.\nI'd like a free custom quote for:\n• Tour: ${quickTour}\n• Travel Date: ${
      quickDate || "Flexible"
    }\n• Guests: ${quickGuests}`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Featured Tours */}
      <FeaturedTours />

      {/* Statistics */}
      <Stats />

      {/* Trust Bar */}
      <TrustBar />

      {/* =========================
          Instant Trip Planner & Quote Bar
      ========================== */}
      <section
        className="fast-quote-section"
        data-fast-quote="true"
        style={{
          padding: "55px 20px",
          background: "#08142d",
          color: "#ffffff",
        }}
      >
        <style>{`
          [data-fast-quote="true"] h2,
          [data-fast-quote="true"] label {
            color: #ffffff !important;
          }
          [data-fast-quote="true"] input,
          [data-fast-quote="true"] select {
            background: #ffffff !important;
            background-color: #ffffff !important;
            color: #08142d !important;
            -webkit-text-fill-color: #08142d !important;
            opacity: 1 !important;
          }
          [data-fast-quote="true"] input::placeholder {
            color: #64748b !important;
            -webkit-text-fill-color: #64748b !important;
            opacity: 1 !important;
          }
        `}</style>

        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              fontWeight: 700,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              fontSize: "13px",
            }}
          >
            Fast 2-Hour Custom Quote • No Hidden Fees
          </span>
          <h2
            style={{
              fontSize: "34px",
              marginTop: "10px",
              marginBottom: "8px",
              color: "#ffffff",
            }}
          >
            Plan Your Custom Golden Triangle or Taj Mahal Tour
          </h2>
          <p
            style={{
              color: "#e2e8f0",
              fontSize: "16px",
              marginBottom: "28px",
            }}
          >
            Choose private car + guide only, or an all-inclusive package with
            handpicked 3★, 4★, or 5★ hotels.
          </p>

          <form
            onSubmit={handleQuickWhatsApp}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "12px",
              background: "rgba(255,255,255,0.08)",
              padding: "20px",
              borderRadius: "16px",
              border: "1px solid rgba(212, 175, 55, 0.35)",
            }}
          >
            <input
              type="text"
              placeholder="Your Name *"
              value={quickName}
              onChange={(e) => setQuickName(e.target.value)}
              required
              style={{
                padding: "13px 14px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "15px",
                background: "#ffffff",
                color: "#08142d",
                colorScheme: "light",
              }}
            />

            <select
              value={quickTour}
              onChange={(e) => setQuickTour(e.target.value)}
              style={{
                padding: "13px 14px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "15px",
                background: "#ffffff",
                color: "#08142d",
                colorScheme: "light",
              }}
            >
              <option
                value="3-Day Golden Triangle Tour"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                3-Day Golden Triangle Tour
              </option>
              <option
                value="5-Day Golden Triangle Tour"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                5-Day Golden Triangle Tour
              </option>
              <option
                value="Golden Triangle with Ranthambore"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                Golden Triangle + Ranthambore Safari
              </option>
              <option
                value="Same Day Taj Mahal Tour from Delhi"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                Same Day Taj Mahal Tour
              </option>
              <option
                value="Custom Rajasthan / India Tour"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                Custom Rajasthan / India Tour
              </option>
            </select>

            <input
              type="date"
              value={quickDate}
              onChange={(e) => setQuickDate(e.target.value)}
              style={{
                padding: "13px 14px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "15px",
                background: "#ffffff",
                color: "#08142d",
                colorScheme: "light",
              }}
            />

            <select
              value={quickGuests}
              onChange={(e) => setQuickGuests(e.target.value)}
              style={{
                padding: "13px 14px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "15px",
                background: "#ffffff",
                color: "#08142d",
                colorScheme: "light",
              }}
            >
              <option
                value="2 Adults"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                2 Adults
              </option>
              <option
                value="1 Solo Traveler"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                1 Solo Traveler
              </option>
              <option
                value="3-4 Guests"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                3–4 Guests
              </option>
              <option
                value="5+ Family / Group"
                style={{ background: "#ffffff", color: "#08142d" }}
              >
                5+ Family / Group
              </option>
            </select>

            <button
              type="submit"
              style={{
                background: "#25D366",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                padding: "13px 18px",
                fontWeight: 700,
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              Get Quote on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* =========================
          About Taj Wonder Heritage Tours
      ========================== */}
      <section
        style={{
          padding: "90px 20px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#d4af37",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            Agra-Based Private India Tour Specialists
          </span>

          <h2
            style={{
              fontSize: "48px",
              color: "#08142d",
              marginTop: "18px",
              marginBottom: "25px",
            }}
          >
            Explore Incredible India with Trusted Local Experts
          </h2>

          <p
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              fontSize: "19px",
              lineHeight: "34px",
              color: "#555",
            }}
          >
            Welcome to <strong>Taj Wonder Heritage Tours</strong>. Based in
            Tajganj, Agra and backed by a local team with over{" "}
            <strong>10+ years of guiding and chauffeur experience</strong>{" "}
            across Delhi, Agra, and Jaipur, we specialize in stress-free,
            100% private tours without big-agency markups.
            <br />
            <br />
            Whether you want a classic{" "}
            <Link
              href="/tours/golden-triangle-3-day-tour"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              3-Day Golden Triangle Tour
            </Link>
            , a relaxed{" "}
            <Link
              href="/tours/golden-triangle-5-day-tour"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              5-Day Golden Triangle Tour
            </Link>
            , or a{" "}
            <Link
              href="/tours/same-day-taj-mahal-tour"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Same Day Taj Mahal Tour
            </Link>
            , you travel in a sanitized, modern AC car with a uniformed
            chauffeur and government-approved local guides.
          </p>

          <div
            style={{
              marginTop: "45px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: "25px",
            }}
          >
            <div
              style={{
                background: "#fafafa",
                padding: "30px",
                borderRadius: "15px",
                color: "#08142d",
              }}
            >
              <h3 style={{ color: "#08142d" }}>100% Private Tours</h3>
              <p style={{ color: "#555" }}>
                No shared buses or rushed schedules—every itinerary is tailored
                to your pace and flight times.
              </p>
            </div>

            <div
              style={{
                background: "#fafafa",
                padding: "30px",
                borderRadius: "15px",
                color: "#08142d",
              }}
            >
              <h3 style={{ color: "#08142d" }}>Modern AC Fleet</h3>
              <p style={{ color: "#555" }}>
                Well-maintained Dzire, Kia Carens, and Innova Crysta vehicles
                driven by experienced chauffeurs.
              </p>
            </div>

            <div
              style={{
                background: "#fafafa",
                padding: "30px",
                borderRadius: "15px",
                color: "#08142d",
              }}
            >
              <h3 style={{ color: "#08142d" }}>Licensed Local Guides</h3>
              <p style={{ color: "#555" }}>
                Skip long ticket lines and uncover the real history of the Taj
                Mahal, Agra Fort, and Amber Fort.
              </p>
            </div>

            <div
              style={{
                background: "#fafafa",
                padding: "30px",
                borderRadius: "15px",
                color: "#08142d",
              }}
            >
              <h3 style={{ color: "#08142d" }}>24/7 Local Support</h3>
              <p style={{ color: "#555" }}>
                Direct WhatsApp access to our Agra operations team before,
                during, and after your trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <Tours />

      {/* Destinations */}
      <Destinations />

      {/* =========================
          Why Travel with Us
      ========================== */}
      <section
        style={{
          padding: "90px 20px",
          background: "#f8f9fb",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            textAlign: "center",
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
            Discover India
          </span>

          <h2
            style={{
              fontSize: "46px",
              color: "#08142d",
              marginTop: "18px",
              marginBottom: "25px",
            }}
          >
            Private India Tour Packages Designed Around You
          </h2>

          <p
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              fontSize: "19px",
              lineHeight: "34px",
              color: "#555",
            }}
          >
            Every traveler is different, which is why we create personalized
            private India tours that match your interests, travel pace, and
            budget. Whether you dream of watching sunrise over the Taj Mahal,
            exploring Jaipur&apos;s royal palaces, discovering Delhi&apos;s
            historical monuments, or spotting Bengal tigers in Ranthambore, we
            handle every detail seamlessly.
          </p>

          <div
            style={{
              marginTop: "45px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
              gap: "25px",
            }}
          >
            {[
              {
                label: "🏛 Taj Mahal Tours",
                href: "/tours/same-day-taj-mahal-tour",
              },
              {
                label: "🏰 Golden Triangle Tours",
                href: "/tours/golden-triangle-5-day-tour",
              },
              {
                label: "🐅 Ranthambore Safari",
                href: "/tours/golden-triangle-with-ranthambore",
              },
              {
                label: "🏜 Rajasthan Tours",
                href: "/destinations/rajasthan",
              },
              { label: "🚘 Private Chauffeur Service", href: "/contact" },
              { label: "✈ Delhi Airport Transfers", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  background: "#fff",
                  padding: "25px",
                  borderRadius: "15px",
                  boxShadow: "0 5px 20px rgba(0,0,0,.06)",
                  fontWeight: 600,
                  fontSize: "18px",
                  color: "#08142d",
                  textDecoration: "none",
                  display: "block",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      <LatestBlogs />

      {/* Fleet */}
      <Fleet />

      {/* Testimonials */}
      <Testimonials />

      {/* Tripadvisor Reviews */}
      <Tripadvisor />

      {/* =========================
          Popular Destinations
      ========================== */}
      <section
        style={{
          padding: "90px 20px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "44px",
              color: "#08142d",
              marginBottom: "25px",
            }}
          >
            Explore India&apos;s Most Popular Destinations
          </h2>

          <p
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              color: "#555",
              fontSize: "18px",
              lineHeight: "34px",
            }}
          >
            Discover world-famous destinations including Agra, Delhi, Jaipur,
            Rajasthan, Fatehpur Sikri, Ranthambore National Park, and hidden
            gems across North India with transparent pricing and local care.
          </p>

          <div
            style={{
              marginTop: "40px",
              display: "flex",
              justifyContent: "center",
              gap: "25px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/destinations/agra"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "18px",
              }}
            >
              Agra
            </Link>

            <Link
              href="/destinations/delhi"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "18px",
              }}
            >
              Delhi
            </Link>

            <Link
              href="/destinations/jaipur"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "18px",
              }}
            >
              Jaipur
            </Link>

            <Link
              href="/destinations/rajasthan"
              style={{
                color: "#d4af37",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "18px",
              }}
            >
              Rajasthan
            </Link>
          </div>
        </div>
      </section>

      {/* =========================
          Why Choose Us
      ========================== */}
      <section
        style={{
          padding: "100px 20px",
          background: "#08142d",
          color: "#fff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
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
            Why Choose Taj Wonder Heritage Tours
          </span>

          <h2
            style={{
              fontSize: "48px",
              marginTop: "20px",
              marginBottom: "25px",
            }}
          >
            Your Trusted Private Tour Partner in India
          </h2>

          <p
            style={{
              maxWidth: "850px",
              margin: "0 auto 60px",
              color: "#d7d7d7",
              fontSize: "18px",
              lineHeight: "32px",
            }}
          >
            We believe every journey should be comfortable, safe, and
            memorable. From your first inquiry until your airport drop-off, our
            team provides transparent pricing and authentic local hospitality.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: "25px",
            }}
          >
            {[
              "🚘 100% Private Tours",
              "🏛 Licensed Local Guides",
              "👨‍✈️ Professional Chauffeurs",
              "⭐ Verified 5-Star Guest Reviews",
              "📞 24/7 WhatsApp Assistance",
              "💰 Transparent Pricing (No Hidden Fees)",
              "🛡 Safe & Comfortable Travel",
              "📍 100% Customized Itineraries",
            ].map((item) => (
              <div
                key={item}
                style={{
                  background: "rgba(255,255,255,.08)",
                  padding: "30px",
                  borderRadius: "18px",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* Call To Action */}
      <section
        style={{
          padding: "100px 20px",
          background: "#f8f8f8",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "48px",
              color: "#08142d",
              marginBottom: "25px",
            }}
          >
            Ready to Discover Incredible India?
          </h2>

          <p
            style={{
              color: "#555",
              fontSize: "20px",
              lineHeight: "34px",
              marginBottom: "45px",
            }}
          >
            Contact Taj Wonder Heritage Tours today for a free, no-obligation
            itinerary and quote within 2 hours. Whether you&apos;re planning a
            Taj Mahal day trip or a Golden Triangle holiday, we&apos;re here to
            help.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="https://wa.me/917830716981?text=Hi%20Taj%20Wonder%20Heritage%20Tours!%20I'd%20like%20a%20custom%20quote%20for%20a%20Golden%20Triangle%20%2F%20Taj%20Mahal%20tour."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#25D366",
                color: "#fff",
                textDecoration: "none",
                padding: "18px 36px",
                borderRadius: "50px",
                fontWeight: 700,
                fontSize: "18px",
              }}
            >
              WhatsApp for Instant Quote
            </a>

            <Link
              href="/contact"
              style={{
                background: "#d4af37",
                color: "#08142d",
                textDecoration: "none",
                padding: "18px 36px",
                borderRadius: "50px",
                fontWeight: 700,
                fontSize: "18px",
              }}
            >
              Get Free Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}