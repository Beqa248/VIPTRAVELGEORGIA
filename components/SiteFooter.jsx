"use client";
import LocalizedAnchor from "./LocalizedAnchor";
import styles from "./SiteFooter.module.css";
import Image from "next/image";
import { useLanguage } from "./site-context";

const icons = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></>,
  facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1 .4-1.5 1.6-1.5H18V2.2A19 19 0 0 0 15.4 2C11.9 2 10 4 10 7v2H7v4h3v8"/>,
  whatsapp: <><path d="M20 11.6a8.1 8.1 0 0 1-11.8 7.2L3 20l1.3-5.1a8.1 8.1 0 1 1 15.7-3.3Z"/><path d="M8.4 8.3c.5-.4.9-.1 1.2.5l.7 1.2c.2.4-.2.8-.5 1.1.8 1.5 1.9 2.4 3.4 3.1.4-.4.7-.9 1.2-.7l1.5.8c.5.3.4.8 0 1.2-.6.7-1.6.8-2.6.4-2.5-1-4.4-2.9-5.4-5.2-.3-.8-.2-1.7.5-2.4Z"/></>,
  telegram: <><path d="m21 3-3.7 17-5.5-4-3 2 .5-4.7L3 11l18-8Z"/><path d="m9.3 13.3 8.1-6.6-5.6 9.3"/></>
};
const socials = [
  {name:"Instagram",icon:"instagram",href:"https://www.instagram.com/viptravelgeorgia/"},
  {name:"Facebook",icon:"facebook",href:"https://www.facebook.com/profile.php?id=61575301135962"},
  {name:"WhatsApp",icon:"whatsapp",href:"https://wa.me/995558176108"},
  {name:"Telegram",icon:"telegram",href:"https://t.me/SubTravelGeorgia"}
];
export default function SiteFooter(){const {lang}=useLanguage();const privacy=({en:"Privacy settings",ka:"კონფიდენციალურობის პარამეტრები",ru:"Настройки конфиденциальности",he:"הגדרות פרטיות"})[lang]||"Privacy settings";return <footer className={styles.footer}>
  <div className={styles.inner}>
    <div className={styles.main}>
      <div className={styles.brandColumn}>
        <div className={styles.brand}><Image src="/viptravelgeorgia-round-logo.webp" unoptimized alt="VIPTripsGeorgia logo" width={96} height={96} sizes="96px" /><div><strong>VIPTrips<span>Georgia</span></strong><small>PRIVATE TOURS & TRANSFERS</small></div></div>
        <p className={styles.brandDescription}>Private tours and transfers across Georgia, tailored to your journey.</p>
        <p className={styles.brandTagline}>Personalized travel experiences</p>
      </div>
      <nav className={styles.explore} aria-label="Footer navigation"><h3>Explore</h3><div className={styles.exploreLinks}><LocalizedAnchor href="/tours">Tours</LocalizedAnchor><LocalizedAnchor href="/transfers">Transfers</LocalizedAnchor><LocalizedAnchor href="/travel">Georgia Highlights</LocalizedAnchor><LocalizedAnchor href="/recent-tours">Recent Tours</LocalizedAnchor><LocalizedAnchor href="/contact">Contact</LocalizedAnchor><LocalizedAnchor href="/cars">Cars</LocalizedAnchor><LocalizedAnchor href="/reviews">Reviews</LocalizedAnchor></div></nav>
      <div className={styles.quickInfo}><h3>Travel with us</h3><p>Private tours</p><p>Flexible itineraries</p><p>Hotel assistance</p><p>Airport transfers</p></div>
      <div className={styles.contactBlock}><h3>Contact us 24/7</h3><div className={styles.contactDetails}><a href="tel:+995558176108">+995 558 17 61 08</a><a href="mailto:SubTravelGeorgia@gmail.com">SubTravelGeorgia@gmail.com</a></div><div className={styles.socials}>{socials.map(s=><a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${s.name}`} title={s.name}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[s.icon]}</svg></a>)}</div></div>
    </div>
    <div className={styles.bottom}><p>© {new Date().getFullYear()} VIPTripsGeorgia. All rights reserved.</p><span>Private tours · Airport transfers · Custom itineraries</span><button type="button" onClick={()=>window.dispatchEvent(new Event("vtg-privacy-open"))} style={{background:"transparent",color:"#F5F4EE",border:0,textDecoration:"underline",cursor:"pointer",fontSize:12,padding:4}}>{privacy}</button></div>
  </div>
</footer>}
