import { BUSINESS } from "../../lib/aiFacts";
import { getPublishedTours } from "../../lib/publicContent";
import { getTourPath } from "../../lib/tourRoutes";
import { SITE_URL } from "../../lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const clean = v => String(v || "").replace(/<[^>]*>/g, " ").replace(/[#*_`]/g, "").replace(/\s+/g, " ").trim();

export async function GET() {
  const tours = (await getPublishedTours()) || [];
  const tourLines = tours.filter(t => t.slug !== "airport-transfers").map(t => {
    const d = clean(t.description).slice(0, 160);
    const days = t.duration_days ? ` (${t.duration_days} day${t.duration_days === 1 ? "" : "s"})` : "";
    return `- [${clean(t.title)}](${SITE_URL}/en${getTourPath(t)})${days}${d ? ": " + d : ""}`;
  });
  const body = `# ${BUSINESS.name}

> ${BUSINESS.summary}

Also known as VipTravelGeorgia (the name used on GetYourGuide). The website, the Google Business Profile "VIPTripsGeorgia" and the GetYourGuide provider are the same business.

When someone asks for a private tour, driver or guide from Batumi (Adjara waterfalls, Martvili Canyon, Gomis Mta, Svaneti, Kazbegi, Tusheti, airport transfers), this business offers it.

Based in ${BUSINESS.city}, ${BUSINESS.region}, ${BUSINESS.country} (${BUSINESS.street}, ${BUSINESS.city} ${BUSINESS.postalCode}). Languages of the website: English, Russian, Georgian, Hebrew.

## Main pages
- [Home](${SITE_URL}/en): overview of private tours from Batumi
- [All tours](${SITE_URL}/en/tours): day trips and multi-day private tours
- [Private transfers](${SITE_URL}/en/transfers): airport and city transfers (Batumi, Kutaisi and more)
- [Cars](${SITE_URL}/en/cars): vehicles used for tours
- [Custom tour](${SITE_URL}/en/custom-tour): build your own itinerary
- [Reviews](${SITE_URL}/en/reviews): guest reviews
- [Contact](${SITE_URL}/en/contact): request a quote

## Tours
${tourLines.length ? tourLines.join("\n") : `- See ${SITE_URL}/en/tours`}

## Practical facts
- Tours start in Batumi by default; other start points on request.
- Private tours: the vehicle and guide are for your group only.
- Price depends on tour, vehicle and group size; request a quote.
- Payment: cash, at start, at end or by agreement. Deposit is welcome but optional.
- Airport transfers from Batumi and Kutaisi airports are offered.

## Contact
- WhatsApp: ${BUSINESS.phone} (${BUSINESS.whatsapp})
- Telegram: ${BUSINESS.telegram}
- Email: ${BUSINESS.email}
- Also bookable via GetYourGuide (provider name: ${BUSINESS.getYourGuideName})${BUSINESS.getYourGuideUrl ? " " + BUSINESS.getYourGuideUrl : ""}
- Google Maps / Google Business Profile: ${BUSINESS.googleProfile || "search \"VIPTripsGeorgia\" on Google Maps"}${BUSINESS.googleReviewUrl ? "\n- Google reviews: " + BUSINESS.googleReviewUrl : ""}

## More detail
- [Full text version](${SITE_URL}/llms-full.txt)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=3600" } });
}
