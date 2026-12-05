
import Link from "next/link";

interface TourHeroProps {
  title: string;
  image: string;
  duration: string;
  location: string;
}

export default function TourHero({
  title,
  image,
  duration,
  location,
}: TourHeroProps) {
  const whatsappMessage = `Hello Taj Wonder Heritage Tours! I am interested in the ${title}. Please share the itinerary, availability and best price.`;

  const whatsappLink = `https://wa.me/917830716981?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      style={{
        background: `linear-gradient(rgba(8,20,45,.86), rgba(8,20,45,.88)), url('${image}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
        padding: "clamp(90px, 13vw, 155px) 20px clamp(75px, 10vw, 120px)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            color: "#d4af37",
            letterSpacing: "3px",
            fontWeight: 700,
            textTransform: "uppercase",
            fontSize: "14px",
          }}
        >
          Private India Tour
        </span>

        <div
          style={{
            marginTop: "18px",
            color: "#ffffff",
            fontSize: "14px",
            opacity: 0.9,
            letterSpacing: "1px",
          }}
        >
          <Link
            href="/"
            style={{ color: "#ffffff", textDecoration: "none" }}
          >
            Home
          </Link>
          {" / "}
          <Link
            href="/tours"
            style={{ color: "#ffffff", textDecoration: "none" }}
          >
            Tours
          </Link>
          {" / "}
          {title}
        </div>

        <h1
          style={{
            fontSize: "clamp(34px, 6vw, 64px)",
            lineHeight: 1.15,
            margin: "25px 0",
            fontWeight: 800,
            color: "#ffffff",
            textShadow: "0 4px 18px rgba(0,0,0,.65)",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            fontSize: "clamp(16px, 2vw, 21px)",
            lineHeight: 1.7,
            color: "rgba(255,255,255,.94)",
            marginBottom: "32px",
            maxWidth: "760px",
            marginInline: "auto",
          }}
        >
          Discover India's remarkable heritage on a private journey with
          comfortable transport, experienced local guides and flexible
          arrangements tailored to your travel plans.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "38px",
          }}
        >
          {[`Duration: ${duration}`, `Route: ${location}`, "Fully Customizable"].map(
            (item) => (
              <div
                key={item}
                style={{
                  background: "rgba(255,255,255,.14)",
                  border: "1px solid rgba(255,255,255,.25)",
                  padding: "12px 20px",
                  borderRadius: "50px",
                  backdropFilter: "blur(10px)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {item}
              </div>
            )
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="#tour-inquiry"
            style={{
              background: "#d4af37",
              color: "#08142d",
              textDecoration: "none",
              padding: "16px 30px",
              borderRadius: "50px",
              fontWeight: 700,
              display: "inline-block",
            }}
          >
            Request Free Quote
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: "2px solid white",
              color: "#fff",
              textDecoration: "none",
              padding: "14px 30px",
              borderRadius: "50px",
              fontWeight: 700,
              display: "inline-block",
            }}
          >
            Enquire on WhatsApp
          </a>
        </div>

        <p
          style={{
            marginTop: "22px",
            fontSize: "13px",
            color: "rgba(255,255,255,.82)",
          }}
        >
          Share your travel dates and group size to receive a personalized
          tour quotation.
        </p>
      </div>
    </section>
  );
}
