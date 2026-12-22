"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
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
    <aside className="self-start lg:sticky lg:top-24">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
        {/* Compact Dark Header */}
        <div className="bg-[#08142d] px-5 py-3.5 text-white">
          <span className="inline-block rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
            100% Private &amp; Customizable
          </span>
          <h3 className="mt-1 text-lg font-bold leading-tight text-white">
            Plan Your Private Tour
          </h3>
          <p className="text-xs text-slate-300">
            {price || "Free Custom Quote Within 2 Hours"}
          </p>
        </div>

        {/* Compact Form Body */}
        <div className="space-y-2.5 p-4">
          <p className="text-xs leading-snug text-slate-600">
            Customize your{" "}
            <strong className="text-slate-900">{tourTitle}</strong> with AC
            car, guide, tickets, or hotel options.
          </p>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#08142d]">
              Preferred Travel Date
            </label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-[#d4af37]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#08142d]">
              Number of Travellers
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-[#d4af37]"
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
            <label className="mb-1 block text-xs font-semibold text-[#08142d]">
              Package Preference
            </label>
            <select
              value={packageTier}
              onChange={(e) => setPackageTier(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-[#d4af37]"
            >
              {packageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGAEvent("whatsapp_click", {
                  location: "booking_sidebar",
                  tour_name: tourTitle,
                  package_type: packageTier,
                })
              }
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1fb85a]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Get Your Quote on WhatsApp
            </a>

            <a
              href="#tour-inquiry"
              className="flex w-full items-center justify-center rounded-lg bg-[#08142d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#10234d]"
            >
              Send Email Inquiry
            </a>
          </div>

          <p className="pt-1 text-[10px] leading-tight text-slate-500">
            Hotel &amp; ticket rates quoted separately unless confirmed.
          </p>
        </div>
      </div>
    </aside>
  );
}