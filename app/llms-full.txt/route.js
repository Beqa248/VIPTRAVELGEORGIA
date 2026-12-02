import { BUSINESS, FAQ } from "../../lib/aiFacts";
import { getPublishedTours } from "../../lib/publicContent";
import { getTourPath } from "../../lib/tourRoutes";
import { SITE_URL } from "../../lib/seo";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const clean = v => String(v || "").replace(/<[^>]*>/g, " ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[#*_`]/g, "").replace(/[ \t]+/g, " ").trim();

export async function GET() {
  const tours = ((await getPublishedTours()) || []).filter(t => t.slug !== "airport-transfers");
  const sections = tours.map(t => {
    const url = `${SITE_URL}/en${getTourPath(t)}`;
    return `## ${clean(t.title)}
URL: ${url}
Duration: ${t.duration_days ? t.duration_days + " day(s)" : "ask for details"}${t.category ? " | Category: " + clean(t.category) : ""}
${clean(t.description)}
${t.itinerary ? "\nItinerary:\n" + clean(t.itinerary).slice(0, 2500) : ""}`;
  });
  const faq = FAQ.en.map(([q, a]) => `**${q}**\n${a}`).join("\n\n");
  const body = `# ${BUSINESS.name} - full information

${BUSINESS.summary}

Contact: WhatsApp ${BUSINESS.phone} | Telegram ${BUSINESS.telegram} | ${BUSINESS.email} | ${SITE_URL}/en/contact

# Tours

${sections.join("\n\n") || "See " + SITE_URL + "/en/tours"}

# Frequently asked questions

${faq}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=3600" } });
}
