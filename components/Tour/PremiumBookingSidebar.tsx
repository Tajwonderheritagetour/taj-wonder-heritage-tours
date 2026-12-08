"use client";

import React, { useState } from "react";
import {
  CalendarCheck,
  ShieldCheck,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";
import { trackGAEvent } from "@/lib/analytics";

interface PremiumBookingSidebarProps {
  tourTitle: string;
  price?: string;
}

export default function PremiumBookingSidebar({
  tourTitle,
  price,
}: PremiumBookingSidebarProps) {
  const [travelDate, setTravelDate] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [packageTier, setPackageTier] = useState("Private Car + Guide Only");

  const message = `Hello Taj Wonder Heritage Tours! I am interested in the ${tourTitle}${
    price ? ` (${price})` : ""
  }.\n• Travel Date: ${
    travelDate || "Flexible dates"
  }\n• Group Size: ${guests}\n• Package Option: ${packageTier}\n\nPlease share the itinerary, availability and best price.`;

  const whatsappLink = `https://wa.me/917830716981?text=${encodeURIComponent(
    message
  )}`;

  return (
    <aside className="sticky top-24">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
        <span className="inline-block rounded-full bg-[#fdf8e9] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#b38b22]">
          100% Private &amp; Customizable
        </span>

        <h2 className="mt-3 text-2xl font-bold text-[#08142d]">
          Plan Your Private Tour
        </h2>

        {price ? (
          <p className="mt-1 text-lg font-extrabold text-[#08142d]">
            {price}{" "}
            <span className="text-xs font-semibold text-[#b38b22]">
              • Car, Chauffeur &amp; Guide
            </span>
          </p>
        ) : (
          <p className="mt-1 text-sm font-semibold text-[#b38b22]">
            Free Custom Quote Within 2 Hours
          </p>
        )}

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Customize the <strong>{tourTitle}</strong> with optional add-ons for
          monument tickets, hotel stays, and meals.
        </p>

        {/* INTERACTIVE TRIP SELECTORS */}
        <div className="mt-5 space-y-3 rounded-xl bg-gray-50 p-4 border border-gray-100">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Preferred Travel Date
            </label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Travelers
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-800 focus:border-[#d4af37] focus:outline-none"
              >
                <option value="2 Adults">2 Adults</option>
                <option value="1 Solo">1 Solo</option>
                <option value="3-4 Guests">3–4 Guests</option>
                <option value="5+ Group">5+ Group</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Package Option
              </label>
              <select
                value={packageTier}
                onChange={(e) => setPackageTier(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-800 focus:border-[#d4af37] focus:outline-none"
              >
                <option value="Private Car + Guide Only">Car + Guide Only</option>
                <option value="Car + Guide + Tickets">Car + Guide + Tickets</option>
                <option value="With 3-Star Hotels">With 3★ Hotels</option>
                <option value="With 4-Star Hotels">With 4★ Hotels</option>
                <option value="With 5-Star Hotels">With 5★ Hotels</option>
              </select>
            </div>
          </div>
        </div>

        {/* ENQUIRY BUTTONS */}
        <div className="mt-5 space-y-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${tourTitle} on WhatsApp`}
            onClick={() =>
              trackGAEvent("whatsapp_click", {
                location: "booking_sidebar",
                tour_name: tourTitle,
                package_type: packageTier,
              })
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-bold text-white shadow-sm transition hover:bg-[#1ebe5d]"
          >
            <MessageCircle className="h-5 w-5" />
            Instant Quote on WhatsApp
          </a>

          <a
            href="#tour-inquiry"
            className="block w-full rounded-xl bg-[#08142d] py-3.5 text-center font-semibold text-white transition hover:bg-[#14264a]"
          >
            Send Email Inquiry Below
          </a>
        </div>

        {/* TOUR BENEFITS */}
        <div className="mt-6 space-y-3 border-t pt-5 text-sm text-gray-800">
          <div className="flex items-center gap-3">
            <CalendarCheck className="h-4 w-4 shrink-0 text-[#b38b22]" />
            <span>Flexible Dates &amp; Free Itinerary Changes</span>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#b38b22]" />
            <span>Private AC Car &amp; Licensed Local Guides</span>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#b38b22]" />
            <span>Optional Tickets, Hotels &amp; Meals Add-Ons</span>
          </div>
        </div>

        {/* DIRECT CONTACT */}
        <div className="mt-6 border-t pt-5">
          <h3 className="text-sm font-semibold text-gray-900">
            Need Help Customizing?
          </h3>

          <div className="mt-3 space-y-3 text-sm">
            <a
              href="tel:+917830716981"
              className="flex items-center gap-3 text-gray-700 hover:text-[#b38b22]"
            >
              <Phone className="h-4 w-4 text-[#b38b22]" />
              +91 78307 16981
            </a>

            <a
              href="mailto:info@tajwonderheritagetours.com"
              className="flex items-center gap-3 text-gray-700 hover:text-[#b38b22]"
            >
              <Mail className="h-4 w-4 text-[#b38b22]" />
              info@tajwonderheritagetours.com
            </a>
          </div>
        </div>

        {/* TRUST SECTION */}
        <div className="mt-6 rounded-xl bg-[#fdf8e9] p-4 text-center">
          <p className="text-sm font-semibold text-[#08142d]">
            Local Agra Tour Specialists
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-600">
            Direct communication with our Tajganj, Agra team—no third-party
            middleman markups.
          </p>
        </div>
      </div>
    </aside>
  );
}