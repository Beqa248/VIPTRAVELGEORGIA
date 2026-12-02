import { headers } from "next/headers";
import { getLocale } from "../lib/seo";
import SiteFaq from "../components/SiteFaq";
import LocalTravelLinks from "../components/LocalTravelLinks";
import Home from "../components/pages/home";
import { getTourCatalog } from "../lib/tourCatalog";

export default async function Page() {
  const tours = await getTourCatalog();
  return (
    <>
      {/* Preload the existing CSS hero background so mobile browsers discover it immediately. */}
      <link
        rel="preload"
        as="image"
        href="/images/tours-caucasus-hero.webp"
        fetchPriority="high"
      />
      <Home tours={tours?.slice(0, 6) ?? null} />
      <LocalTravelLinks lang={getLocale((await headers()).get("x-vtg-locale"))} />
      <SiteFaq lang={getLocale((await headers()).get("x-vtg-locale"))} />
    </>
  );
}