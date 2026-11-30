"use client";
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { track, GA_ID, META_CONSENT, consent, initMeta, publicPage } from '../lib/analytics';
import { useLanguage } from './site-context';
const copy = {
 en:['Privacy settings','Optional Google analytics','Optional Meta advertising measurement (Facebook & Instagram)','Allow all','Decline all','Save choices','Meta receives browsing and interaction data if enabled. You can change your choices anytime.'],
 ka:['კონფიდენციალურობის პარამეტრები','Google-ის არასავალდებულო ანალიტიკა','Meta-ს რეკლამის არასავალდებულო გაზომვა (Facebook და Instagram)','ყველას დაშვება','ყველაზე უარი','არჩევანის შენახვა','თანხმობის შემთხვევაში Meta იღებს საიტის გამოყენებისა და ინტერაქციის მონაცემებს. არჩევანის შეცვლა ნებისმიერ დროს შეგიძლიათ.'],
 ru:['Настройки конфиденциальности','Необязательная аналитика Google','Необязательное измерение рекламы Meta (Facebook и Instagram)','Разрешить всё','Отклонить всё','Сохранить выбор','При согласии Meta получает данные о посещениях и действиях на сайте. Вы можете изменить выбор в любое время.'],
 he:['הגדרות פרטיות','ניתוח שימוש אופציונלי של Google','מדידת פרסום אופציונלית של Meta (Facebook ו-Instagram)','אישור הכול','דחיית הכול','שמירת בחירה','אם תאשרו, Meta תקבל נתוני גלישה ופעילות באתר. ניתן לשנות את הבחירה בכל עת.']
};
export default function Analytics(){
 const pathname=usePathname(); const {lang}=useLanguage();
 const [choices,setChoices]=useState(null); const [draft,setDraft]=useState({ga:false,meta:false}); const [open,setOpen]=useState(false);
 const [title,gaLabel,metaLabel,yes,no,save,description]=copy[lang]||copy.en;
 useEffect(()=>{const show=()=>setOpen(true);window.addEventListener('vtg-privacy-open',show);return()=>window.removeEventListener('vtg-privacy-open',show);},[]);
 useEffect(()=>{const ga=consent('vtg-analytics'),meta=consent(META_CONSENT);setChoices({ga,meta});setDraft({ga:ga==='yes',meta:meta==='yes'});},[]);
 useEffect(()=>{
  if(!choices||!publicPage())return;
  const url=location.origin+location.pathname;
  if(GA_ID && choices.ga==='yes'){
   window['ga-disable-'+GA_ID]=false;
   if(!window.__vtgGA){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',GA_ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});window.__vtgGA=true;const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_ID);document.head.appendChild(s);}
  }
  window.__vtgMetaAllowed=choices.meta==='yes';
  if(window.__vtgMetaAllowed) initMeta();
  // Track each provider independently when consent changes or navigation occurs.
  const gaNew=GA_ID && choices.ga==='yes' && window.__vtgLastPage!==url;
  const metaNew=choices.meta==='yes' && window.__vtgMetaLastPage!==url;
  if(gaNew){window.__vtgLastPage=url;window.gtag('event','page_view',{page_location:url,page_referrer:'',page_title:document.title});}
  if(metaNew && window.__vtgMeta){window.__vtgMetaLastPage=url;window.fbq('track','PageView');if(/^\/(?:en\/|ka\/|ru\/|he\/)?(?:tour|experiences|transfers|recent-tours)\/[^/]+/.test(location.pathname))window.fbq('track','ViewContent');}
  const click=e=>{const a=e.target.closest?.('a[href]');if(!a)return;const href=a.getAttribute('href')||'';if(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href))track('whatsapp_click');else if(href.startsWith('tel:'))track('phone_click');else if(href.startsWith('mailto:'))track('email_click');};
  document.addEventListener('click',click,true);return()=>{document.removeEventListener('click',click,true);};
 },[choices,pathname]);
 function choose(ga,meta){
  const next={ga:ga?'yes':'no',meta:meta?'yes':'no'};
  try{localStorage.setItem('vtg-analytics',next.ga);localStorage.setItem(META_CONSENT,next.meta);}catch{}
  if(GA_ID)window['ga-disable-'+GA_ID]=!ga;
  window.__vtgMetaAllowed=meta;
  if(!meta){window.__vtgMetaLastPage=null;if(window.__vtgMeta){window.fbq('consent','revoke');window.__vtgMetaRevoked=true;}}
  if(!ga)window.__vtgLastPage=null;
  for(const c of document.cookie.split(';')){const k=c.split('=')[0].trim();if((!ga&&/^_ga(?:_|$)/.test(k))||(!meta&&/^_fb[pc]$/.test(k))){for(const d of ['', '; domain='+location.hostname,'; domain=.viptravelgeorgia.com'])document.cookie=k+'=; Max-Age=0; path=/'+d;}}
  setChoices(next);setDraft({ga,meta});setOpen(false);
 }
 if(!choices||/^\/(?:en\/|ka\/|ru\/|he\/)?admin(?:\/|$)/.test(pathname||''))return null;
 const panel={position:'fixed',bottom:16,insetInlineStart:16,zIndex:10000,width:'min(420px, calc(100vw - 32px))',boxSizing:'border-box',maxHeight:'calc(100dvh - 32px)',overflowY:'auto',background:'#F5F4EE',color:'#153D35',padding:20,border:'1px solid #D9B76B',borderRadius:16,boxShadow:'0 8px 32px #153d3533',fontFamily:'system-ui,sans-serif',fontSize:13,lineHeight:1.5};
 const btn={background:'transparent',color:'#153D35',padding:'9px 12px',border:'1px solid #255B4A',borderRadius:8,fontSize:12,fontWeight:600,cursor:'pointer',flex:'1 1 auto',minHeight:40};
 const check={appearance:'auto',width:'18px',height:'18px',minWidth:'18px',maxWidth:'18px',minHeight:'18px',maxHeight:'18px',flex:'0 0 18px',margin:'2px 0 0',padding:0,accentColor:'#255B4A'};
 const label={display:'flex',alignItems:'flex-start',gap:10,margin:'0 0 10px',padding:10,background:'#fff',borderRadius:8,fontSize:13,lineHeight:1.5,cursor:'pointer'};
 return choices.meta==='unset'||(GA_ID&&choices.ga==='unset')||open?<aside aria-label={title} style={panel}><strong style={{fontSize:17}}>{title}</strong><p style={{margin:'8px 0 14px',fontSize:13,lineHeight:1.5}}>{description} <a style={{color:'#255B4A',textDecoration:'underline'}} href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta Privacy Policy</a></p>{GA_ID&&<label style={label}><input style={check} type="checkbox" checked={draft.ga} onChange={e=>setDraft({...draft,ga:e.target.checked})}/><span>{gaLabel}</span></label>}<label style={label}><input style={check} type="checkbox" checked={draft.meta} onChange={e=>setDraft({...draft,meta:e.target.checked})}/><span>{metaLabel}</span></label><div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button type="button" style={{...btn,background:'#153D35',color:'#F5F4EE',borderColor:'#D9B76B'}} onClick={()=>choose(!!GA_ID,true)}>{yes}</button><button type="button" style={btn} onClick={()=>choose(false,false)}>{no}</button><button type="button" style={btn} onClick={()=>choose(!!GA_ID&&draft.ga,draft.meta)}>{save}</button></div></aside>:null;
}
