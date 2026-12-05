
"use client";

import Link from "next/link";
import {
  CalendarCheck,
  ShieldCheck,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";

interface PremiumBookingSidebarProps {
  tourTitle: string;
}

export default function PremiumBookingSidebar({
  tourTitle,
}: PremiumBookingSidebarProps) {

  const message = `Hello Taj Wonder Heritage Tours! I am interested in the ${tourTitle}. Please share the itinerary, availability and best price. My travel dates and group size are:`;

  const whatsappLink = `https://wa.me/917830716981?text=${encodeURIComponent(
    message
  )}`;

  return (
    <aside className="sticky top-24">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">

        <h2 className="text-2xl font-bold text-[#08142d]">
          Plan Your Private Tour
        </h2>

        <p className="mt-2 font-semibold text-[#b38b22]">
          Get Your Free Personalized Quote
        </p>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          Interested in the {tourTitle}? Tell us your travel dates,
          group size and preferences. Our local team will help
          plan your journey.
        </p>

        {/* TOUR BENEFITS */}

        <div className="mt-8 space-y-4 text-gray-800">

          <div className="flex items-center gap-3">
            <CalendarCheck className="h-5 w-5 text-[#b38b22]" />
            <span>Personalized Tour Planning</span>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#b38b22]" />
            <span>Private Tour Experience</span>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#b38b22]" />
            <span>Flexible Travel Arrangements</span>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#b38b22]" />
            <span>Direct Assistance from Our Team</span>
          </div>

        </div>

        {/* ENQUIRY BUTTONS */}

        <div className="mt-8 space-y-3">

          <Link
            href="/contact"
            className="block w-full rounded-xl bg-[#08142d] py-3 text-center font-semibold text-white transition hover:bg-[#14264a]"
          >
            Get My Free Tour Quote
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${tourTitle} on WhatsApp`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-600 py-3 font-semibold text-green-700 transition hover:bg-green-50"
          >
            <MessageCircle className="h-5 w-5" />
            Get Quote on WhatsApp
          </a>

        </div>

        <p className="mt-4 text-center text-xs leading-5 text-gray-500">
          Share your travel dates and number of travellers
          to receive a personalized quotation.
        </p>

        {/* DIRECT CONTACT */}

        <div className="mt-8 border-t pt-6">

          <h3 className="font-semibold text-gray-900">
            Need Help?
          </h3>

          <div className="mt-4 space-y-4 text-sm">

            <a
              href="tel:+917830716981"
              className="flex items-center gap-3 text-gray-700 hover:text-[#b38b22]"
            >
              <Phone className="h-4 w-4 text-[#b38b22]" />
              +91 78307 16981
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-gray-700 hover:text-green-700"
            >
              <MessageCircle className="h-4 w-4 text-green-600" />
              Chat with us on WhatsApp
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

        <div className="mt-8 rounded-xl bg-[#fdf8e9] p-4 text-center">

          <p className="font-semibold text-[#08142d]">
            Your Journey, Planned with Care
          </p>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Get personalized assistance, transparent tour details
            and direct communication with our local travel team.
          </p>

        </div>

      </div>
    </aside>
  );
}
