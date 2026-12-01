import { localTravelGuides } from "../../lib/localTravelGuides";
import {getRecentTours,recentPath} from "../../lib/recentTours";
import {getLandingPages,ready} from "../../lib/landingPages";
import {getTransfers} from "../../lib/transfers";
import {transferSlug} from "../../lib/transferPricing";
import { getPublishedRegionIds, getPublishedTours, getPublishedRegion, getPublicDb } from "../../lib/publicContent";
import { localizedPath } from "../../lib/localizedPath";
import { INDEXABLE_PAGE_PATHS, SEO_LANGS, SITE_URL, alternateUrls } from "../../lib/seo";
import { contentLocales, transferLocales } from "../../lib/contentLocales";
import { getTourPath } from "../../lib/tourRoutes";
import { renderSitemapTree } from "../../lib/sitemapTree.mjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const XML_NS = "http://www.sitemaps.org/schemas/sitemap/0.9";
const XHTML_NS = "http://www.w3.org/1999/xhtml";

function escapeXml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function validDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

async function publishedUpdateDates(table, key) {
  const db = getPublicDb();
  if (!db) return new Map();
  const { data, error } = await db.from(table)
    .select(`${key},updated_at`)
    .eq("published", true)
    .eq("archived", false);
  if (error) return new Map();
  return new Map((data || []).map(item => [String(item[key]), validDate(item.updated_at)]));
}

function sitemapHints(path) {
  if (path === "/" || path === "") return { changefreq: "weekly", priority: "1.0" };
  if (path === "/transfers") return { changefreq: "weekly", priority: "0.9" };
  if (path.startsWith("/transfers/")) return { changefreq: "weekly", priority: "0.8" };
  if (path === "/tours") return { changefreq: "weekly", priority: "0.9" };
  if (path.startsWith("/tour/")) return { changefreq: "monthly", priority: "0.8" };
  if (path.startsWith("/regions/")) return { changefreq: "monthly", priority: "0.7" };
  if (path === "/cars" || path === "/travel") return { changefreq: "monthly", priority: "0.8" };
  return { changefreq: "monthly", priority: "0.6" };
}

export async function GET(request) {
  const [tours, regionIds, tourDates, regionDates] = await Promise.all([
    getPublishedTours(),
    getPublishedRegionIds(),
    publishedUpdateDates("custom_tours", "slug"),
    publishedUpdateDates("travel_regions", "id"),
  ]);

  const languageSets = new Map();
  const paths = new Map(INDEXABLE_PAGE_PATHS.map(path => [path, null]));
  for (const slug of Object.keys(localTravelGuides)) { const path = `/guides/${slug}`; paths.set(path,null); languageSets.set(path,["en"]); }
  for (const trip of await getRecentTours()) {
    const path = recentPath(trip.id);
    paths.set(path, validDate(trip.updated_at || trip.created_at));
    languageSets.set(path, ["en"]);
  }
  for(const route of await getTransfers()) for(const d of ["from","to"]) if(VALID_SLUG.test(route.slug)&&(d==="from"?route.allow_from:route.allow_to)) { const path="/transfers/"+transferSlug(route,d); paths.set(path,null); languageSets.set(path,transferLocales(route)); }
  for (const tour of tours || []) {
    if (VALID_SLUG.test(tour.slug) && tour.slug !== "airport-transfers") {
      const path = getTourPath(tour);
      paths.set(path, tourDates.get(tour.slug) || null);
      if(path.startsWith("/tour/")) languageSets.set(path, contentLocales(tour,["title","description","itinerary"]));
    }
  }
  for (const region of await Promise.all(regionIds.map(getPublishedRegion))) {
    if (!region) continue;
    const path = `/regions/${encodeURIComponent(region.id)}`;
    paths.set(path, regionDates.get(String(region.id)) || null);
    languageSets.set(path, contentLocales(region));
  }

  // Browsers opening /sitemap.xml get a collapsible tree; crawlers get the XML.
  // Force a view with ?view=tree or ?view=xml.
  const view = new URL(request.url).searchParams.get("view");
  const isBrowserNavigation =
    (request.headers.get("accept") || "").includes("text/html") &&
    request.headers.get("sec-fetch-dest") === "document";
  const vary = "Accept, Sec-Fetch-Dest";

  if (view === "tree" || (view !== "xml" && isBrowserNavigation)) {
    return new Response(
      renderSitemapTree({
        entries: [...Array.from(paths, ([path,date])=>[path,date,languageSets.get(path)||SEO_LANGS]), ...(await getLandingPages()).filter(r=>SEO_LANGS.some(l=>ready(r,l))).map(r=>["/experiences/"+r.slug,validDate(r.updated_at),SEO_LANGS.filter(l=>ready(r,l))])],
        siteUrl: SITE_URL,
        langs: SEO_LANGS,
        localizedPath,
        siteName: "VIPTripsGeorgia",
        sitemapHints,
      }),
      {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex",
          Vary: vary,
        },
      }
    );
  }

  const urls = [];
  for (const row of await getLandingPages()) {
    const path = "/experiences/"+row.slug;
    const langs = SEO_LANGS.filter(l=>ready(row,l));
    const alternatives = langs.map(l=>`    <xhtml:link rel="alternate" hreflang="${l}" href="${escapeXml(SITE_URL+localizedPath(l,path))}" />`);
    if(langs.includes("en")) alternatives.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE_URL+localizedPath("en",path))}" />`);
    for(const l of langs) urls.push(["  <url>",`    <loc>${escapeXml(SITE_URL+localizedPath(l,path))}</loc>`, ...(validDate(row.updated_at)?[`    <lastmod>${validDate(row.updated_at)}</lastmod>`]:[]),...alternatives,"  </url>"].join("\n"));
  }
  for (const [path, lastmod] of paths) {
    const { changefreq, priority } = sitemapHints(path);
    const langs = languageSets.get(path) || SEO_LANGS;
    const alternatives = alternateUrls(path, langs);
    for (const lang of langs) {
      const loc = SITE_URL + localizedPath(lang, path);
      const alternateTags = Object.entries(alternatives).map(([language, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(language)}" href="${escapeXml(href)}" />`
      ).join("\n");
      urls.push([
        "  <url>",
        `    <loc>${escapeXml(loc)}</loc>`,
        ...(lastmod ? [`    <lastmod>${escapeXml(lastmod)}</lastmod>`] : []),
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        alternateTags,
        "  </url>",
      ].join("\n"));
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="${XML_NS}" xmlns:xhtml="${XHTML_NS}">`,
    ...urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
      Vary: vary,
    },
  });
}
