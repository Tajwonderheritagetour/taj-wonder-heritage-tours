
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

  const fieldClass =
    "w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20";

  return (
    <aside className="relative min-w-0 self-start">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
        {/* Header */}
        <div className="border-b border-gray-100 bg-[#08142d] px-5 py-5 sm:px-6">
          <span className="inline-block rounded-full bg-[#d4af37]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e5c65b]">
            100% Private &amp; Customizable
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-tight text-white">
            <aside className="lg:sticky lg:top-24 self-start">
  <div className="overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200">
    {/* Compact Dark Header */}
    <div className="bg-[#08142d] px-5 py-3.5 text-white">
      <span className="inline-block rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
        100% Private & Customizable
      </span>
      <h3 className="mt-1 text-lg font-bold text-white leading-tight">
        Plan Your Private Tour
      </h3>
      <p className="text-xs text-slate-300">Free Custom Quote Within 2 Hours</p>
    </div>

    {/* Compact Form Body */}
    <div className="p-4 space-y-2.5">
      {/* Short 1-2 line intro instead of a tall paragraph */}
      <p className="text-xs text-slate-600 leading-snug">
        Customize your private tour with AC car, guide, tickets, or hotel options.
      </p>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[#08142d]">
          Preferred Travel Date
        </label>
        <input
          type="date"
          className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[#08142d]">
          Number of Travellers
        </label>
        <select className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
          {/* your options */}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[#08142d]">
          Package Preference
        </label>
        <select className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
          {/* your options */}
        </select>
      </div>

      {/* Action Buttons - Always visible on screen */}
      <div className="pt-2 space-y-2">
        <a
          href="#your-whatsapp-link"
          className="flex w-full items-center justify-center rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1fb85a]"
        >
          Get Your Quote on WhatsApp
        </a>

        <a
          href="#inquiry-form"
          className="flex w-full items-center justify-center rounded-lg bg-[#08142d] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#10234d]"
        >
          Send Email Inquiry
        </a>
      </div>

      <p className="text-[10px] leading-tight text-slate-500 pt-1">
        Hotel & ticket rates quoted separately unless confirmed.
      </p>
    </div>
  </div>
</aside>
          </h2>

          <p className="mt-2 text-sm font-semibold text-[#e5c65b]">
            {price || "Free Custom Quote Within 2 Hours"}
          </p>
        </div>

        <div className="p-5 sm:p-6">
          {/* Description */}
          <p className="text-sm leading-6 text-gray-600">
            Customize your{" "}
            <strong className="text-gray-900">{tourTitle}</strong>{" "}
            with private transport, local guides, monument tickets
            or hotel accommodation according to your preferences.
          </p>

          {/* Booking Form */}
          <div className="mt-5 space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Preferred Travel Date
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Number of Travellers
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={fieldClass}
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
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Package Preference
              </label>
              <select
                value={packageTier}
                onChange={(e) => setPackageTier(e.target.value)}
                className={fieldClass}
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

          {/* Enquiry Buttons */}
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
              className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              Get Your Quote on WhatsApp
            </a>

            <a
              href="#tour-inquiry"
              className="flex min-h-14 w-full items-center justify-center rounded-xl bg-[#08142d] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#14264a]"
            >
              Send Email Inquiry
            </a>
          </div>

          {/* Benefits */}
          <div className="mt-6 space-y-4 border-t border-gray-200 pt-5 text-sm text-gray-700">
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

          {/* Contact */}
          <div className="mt-6 border-t border-gray-200 pt-5">
            <h3 className="text-base font-bold text-[#08142d]">
              Need Help Customizing?
            </h3>

            <div className="mt-4 space-y-4 text-sm">
              <a
                href="tel:+917830716981"
                className="flex items-center gap-3 text-gray-700 transition hover:text-[#b38b22]"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#b38b22]" />
                <span>+91 78307 16981</span>
              </a>

              <a
                href="mailto:info@tajwonderheritagetours.com"
                className="flex items-start gap-3 text-gray-700 transition hover:text-[#b38b22]"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#b38b22]" />
                <span className="break-all">
                  info@tajwonderheritagetours.com
                </span>
              </a>
            </div>
          </div>

          {/* Local Team */}
          <div className="mt-6 rounded-xl border border-[#d4af37]/30 bg-[#fdf8e9] p-4 text-center">
            <p className="text-sm font-bold text-[#08142d]">
              Local Agra Tour Specialists
            </p>

            <p className="mt-2 text-xs leading-5 text-gray-600">
              Direct communication with our Tajganj, Agra team.
              No third-party middleman markups.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
