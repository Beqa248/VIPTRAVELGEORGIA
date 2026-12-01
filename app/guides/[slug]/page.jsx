import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { localTravelGuides } from "../../../lib/localTravelGuides";
import { getLocale, localizedMetadata, NO_INDEX } from "../../../lib/seo";
import { localizedPath } from "../../../lib/localizedPath";
export async function generateMetadata({params}) {
  const {slug}=await params; const guide=Object.hasOwn(localTravelGuides,slug)?localTravelGuides[slug]:null;
  const lang=getLocale((await headers()).get("x-vtg-locale"));
  return guide ? localizedMetadata(`/guides/${slug}`,guide.title,guide.description,undefined,lang,["en"]) : NO_INDEX;
}
export default async function Page({params}) {
  const {slug}=await params; const guide=Object.hasOwn(localTravelGuides,slug)?localTravelGuides[slug]:null;
  if(!guide)notFound();
  return <main lang="en" dir="ltr" style={{width:"95%",maxWidth:1100,margin:"32px auto",lineHeight:1.75,color:"#153d35"}}>
    <h1>{guide.title}</h1><p>{guide.description}</p>
    {guide.sections.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
    <h2>Explore our services</h2><ul>{[["/tours","Browse private tours"],["/cars","Cars with drivers"],["/transfers","Private transfers"],["/recent-tours","Recent guest trips"],["/reviews","Guest reviews"],["/contact","Request a quote"]].map(([path,label])=><li key={path}><a href={localizedPath("en",path)}>{label}</a></li>)}</ul>
    <h2>More travel information</h2>{Object.entries(localTravelGuides).filter(([key])=>key!==slug).map(([key,value])=><p key={key}><a href={`/en/guides/${key}`}>{value.title}</a></p>)}
  </main>;
}
