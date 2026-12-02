import { SITE_URL } from "../lib/seo";
import { BUSINESS } from "../lib/aiFacts";
export default function SeoBusinessJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#organization`,
    name: "VIPTripsGeorgia",
    alternateName: BUSINESS.alsoKnownAs,
    url: `${SITE_URL}/en`,
    logo: `${SITE_URL}/viptravelgeorgia-round-logo.png`,
    telephone: "+995558176108",
    email: "SubTravelGeorgia@gmail.com",
    description: "Batumi-based private driver-guide service offering day trips, multi-day tours, 4x4 mountain adventures and private transfers across Georgia.",
    contactPoint: { "@type": "ContactPoint", telephone: "+995558176108", contactType: "reservations" },
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Private travel services", itemListElement: [ ["Private tours", "/tours"], ["Private transfers", "/transfers"], ["Custom itineraries", "/custom-tour"], ["Cars with drivers", "/cars"] ].map(([name,path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: `${SITE_URL}/en${path}`, provider: { "@id": `${SITE_URL}/#organization` } } })) },
    areaServed: [{ "@type": "Country", name: "Georgia" }, { "@type": "City", name: "Batumi", containedInPlace: { "@type": "Country", name: "Georgia" } }],
    sameAs: [BUSINESS.googleProfile, BUSINESS.getYourGuideUrl, BUSINESS.instagram, BUSINESS.facebook, BUSINESS.telegram, BUSINESS.whatsapp].filter(Boolean),
    ...(BUSINESS.googleProfile ? { hasMap: BUSINESS.googleProfile } : {}),
    address: { "@type": "PostalAddress", streetAddress: BUSINESS.street, postalCode: BUSINESS.postalCode, addressLocality: "Batumi", addressRegion: "Adjara", addressCountry: "GE" },
    location: { "@type": "Place", name: "Batumi, Georgia", geo: { "@type": "GeoCoordinates", latitude: 41.6168, longitude: 41.6367 } },
    priceRange: "$$",
    knowsAbout: ["Private tours in Georgia", "Private tours from Batumi", "Private driver-guide in Batumi", "Batumi day trips", "Adjara mountains and waterfalls", "Martvili Canyon", "Svaneti", "Kazbegi", "Tusheti", "Airport transfers Batumi Kutaisi"],
    knowsLanguage: ["en", "ru", "ka"],
    paymentAccepted: "Cash",
    slogan: "Private driver-guide tours from Batumi across Georgia",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify([organization, { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/en`, name: "VIPTripsGeorgia", alternateName: "VIP Trips Georgia", publisher: { "@id": `${SITE_URL}/#organization` } }]).replace(/</g, "\\u003c"),
  }} />;
}
