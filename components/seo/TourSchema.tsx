
import type { Tour } from "@/lib/tours/types";

interface TourSchemaProps {
  tour: Tour;
}

function resolveImageUrl(image: string): string {
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  const normalizedPath = image.startsWith("/") ? image : `/${image}`;

  return `https://www.tajwonderheritagetours.com${normalizedPath}`;
}

export default function TourSchema({ tour }: TourSchemaProps) {
  const imageUrl = resolveImageUrl(tour.image);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["TouristTrip", "Product"],
    "@id": `${tour.canonical}#tour`,
    name: tour.title,
    description: tour.seoDescription,
    image: [imageUrl],
    url: tour.canonical,
    touristType: tour.tourType || "Private Tour",

    brand: {
      "@type": "Brand",
      name: "Taj Wonder Heritage Tours",
    },

    provider: {
      "@type": "TravelAgency",
      name: "Taj Wonder Heritage Tours",
      url: "https://www.tajwonderheritagetours.com",
    },
  };

  if (tour.rating && tour.reviewCount) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: tour.rating,
      reviewCount: tour.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  if (Array.isArray(tour.itinerary) && tour.itinerary.length > 0) {
    schema.itinerary = {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((stop, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: stop.title,
        description: stop.description,
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
