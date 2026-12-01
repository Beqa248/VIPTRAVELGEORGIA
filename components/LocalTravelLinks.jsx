import { localTravelGuides } from "../lib/localTravelGuides";
export default function LocalTravelLinks({lang}) {
  if(lang!=="en")return null;
  return <nav aria-label="Local travel guides" style={{width:"95%",maxWidth:1100,margin:"20px auto",display:"flex",flexWrap:"wrap",gap:12}}>{Object.entries(localTravelGuides).map(([slug,guide])=><a key={slug} href={`/en/guides/${slug}`} style={{border:"1px solid #d9b76b",borderRadius:8,padding:12,color:"#153d35"}}>{guide.title}</a>)}</nav>;
}
