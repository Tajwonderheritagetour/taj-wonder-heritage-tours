import type { Tour } from "@/lib/tours/types";

interface TourSchemaProps {
  tour: Tour;
}

function extractNumericPrice(price?: string): string | undefined {
  if (!price) return undefined;
  const match = price.match(/(\d+(?:\.\d+)?)/);
  return match ? match[1] : undefined;
}

function resolveImageUrl(image: string): string {
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  const normalizedPath = image.startsWith("/") ? image : `/${image}`;
  return `https://www.tajwonderheritagetours.com${normalizedPath}`;
}

export default function TourSchema({ tour }: TourSchemaProps) {
  const numericPrice = extractNumericPrice(tour.price);
  const imageUrl = resolveImageUrl(tour.image);

  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: tour.canonical,
    category: "Private Tour",
    availability: "https://schema.org/InStock",
    seller: {
      "@type": "TravelAgency",
      name: "Taj Wonder Heritage Tours",
      url: "https://www.tajwonderheritagetours.com",
    },
  };

  if (numericPrice) {
    offer.price = numericPrice;
    offer.priceCurrency = "USD";
  }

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
    offers: offer,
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