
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

const packageOptions = [
  {
    value: "Private Car + Guide Only",
    label: "Car + Guide Only",
  },
  {
    value: "Private Car + Guide + Monument Tickets",
    label: "Car + Guide + Monument Tickets",
  },
  {
    value: "Private Car + Guide + 3-Star Hotel + Breakfast",
    label: "3-Star Hotel + Breakfast",
  },
  {
    value: "Private Car + Guide + 4-Star Hotel + Breakfast",
    label: "4-Star Hotel + Breakfast",
  },
  {
    value: "Private Car + Guide + 5-Star Hotel + Breakfast",
    label: "5-Star Hotel + Breakfast",
  },
];

export default function PremiumBookingSidebar({
  tourTitle,
  price,
}: PremiumBookingSidebarProps) {
  const [travelDate, setTravelDate] = useState("");
  const [guests, setGuests] = useState("2 Travellers");
  const [packageTier, setPackageTier] = useState(
    "Private Car + Guide Only"
  );

  const message = `Hello Taj Wonder Heritage Tours!

I am interested in the ${tourTitle}${
    price ? ` (${price})` : ""
  }.

Travel Date: ${travelDate || "Flexible dates"}
Number of Travellers: ${guests}
Package Preference: ${packageTier}

Please share the itinerary, availability and your best quotation.`;

  const whatsappLink = `https://wa.me/917830716981?text=${encodeURIComponent(
    message
  )}`;

  return (
    <aside className="relative min-w-0 lg:sticky lg:top-28 lg:self-start">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-6">

        <div className="mb-4">
          <span className="inline-block rounded-full bg-[#fdf8e9] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#b38b22]">
            100% Private &amp; Customizable
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight text-[#08142d]">
            Plan Your Private Tour
          </h2>

          <p className="mt-2 text-sm font-semibold text-[#b38b22]">
            {price || "Free Custom Quote Within 2 Hours"}
          </p>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Customize your <strong>{tourTitle}</strong> with private
            transport, local guides, monument tickets or hotel
            accommodation according to your preferences.
          </p>
        </div>

        <div className="space-y-4 rounded-xl border border-gray-100 bg-gray-50 p-4">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Preferred Travel Date
            </label>

            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 focus:border-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Number of Travellers
            </label>

            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 focus:border-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/20"
            >
              <option value="1 Traveller">1 Traveller</option>
              <option value="2 Travellers">2 Travellers</option>
              <option value="3 Travellers">3 Travellers</option>
              <option value="4 Travellers">4 Travellers</option>
              <option value="5 Travellers">5 Travellers</option>
              <option value="6+ Travellers">6 or more Travellers</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Package Preference
            </label>

            <select
              value={packageTier}
              onChange={(e) => setPackageTier(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 focus:border-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/20"
            >
              {packageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-4 text-xs leading-5 text-gray-500">
          Hotel packages include accommodation and breakfast.
          Hotel rates vary by category and travel dates. Monument
          tickets and other meals are quoted separately unless
          specifically included in your quotation.
        </p>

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
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-[#1ebe5d]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            Get Your Quote on WhatsApp
          </a>

          <a
            href="#tour-inquiry"
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#08142d] px-3 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#14264a]"
          >
            Send Email Inquiry
          </a>
        </div>

        <div className="mt-6 space-y-4 border-t border-gray-200 pt-5 text-sm text-gray-800">

          <div className="flex items-start gap-3">
            <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b38b22]" />
            <span>Flexible Dates &amp; Custom Itineraries</span>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b38b22]" />
            <span>Private AC Car &amp; Local Tour Guides</span>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b38b22]" />
            <span>3-Star, 4-Star &amp; 5-Star Hotel Options</span>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-5">
          <h3 className="text-sm font-bold text-gray-900">
            Need Help Customizing?
          </h3>

          <div className="mt-4 space-y-4 text-sm">

            <a
              href="tel:+917830716981"
              className="flex items-center gap-3 text-gray-700 transition hover:text-[#b38b22]"
            >
              <Phone className="h-5 w-5 shrink-0 text-[#b38b22]" />
              +91 78307 16981
            </a>

            <a
              href="mailto:info@tajwonderheritagetours.com"
              className="flex items-center gap-3 break-all text-gray-700 transition hover:text-[#b38b22]"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#b38b22]" />
              info@tajwonderheritagetours.com
            </a>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-[#fdf8e9] p-4 text-center">
          <p className="text-sm font-bold text-[#08142d]">
            Local Agra Tour Specialists
          </p>

          <p className="mt-2 text-xs leading-5 text-gray-600">
            Direct communication with our Tajganj, Agra team.
            No third-party middleman markups.
          </p>
        </div>

      </div>
    </aside>
  );
}
