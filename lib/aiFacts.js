// Single source of truth for facts that AI assistants and search engines read.
// Keep it accurate: edit here and llms.txt, llms-full.txt, JSON-LD and FAQ all update.
import { SITE_URL, SITE_NAME } from "./seo";

export const BUSINESS = {
  name: SITE_NAME,
  url: SITE_URL,
  city: "Batumi",
  street: "Grishashvili str",
  postalCode: "6010",
  region: "Adjara",
  country: "Georgia",
  phone: "+995 558 17 61 08",
  phoneRaw: "+995558176108",
  email: "SubTravelGeorgia@gmail.com",
  whatsapp: "https://wa.me/995558176108",
  telegram: "https://t.me/SubTravelGeorgia",
  facebook: "https://www.facebook.com/profile.php?id=61575301135962",
  instagram: "https://www.instagram.com/viptravelgeorgia/",
  getYourGuideName: "VipTravelGeorgia",
  // Google Business Profile (Google Maps) link. Paste it here, or set
  // NEXT_PUBLIC_GOOGLE_PROFILE_URL in Vercel. AI assistants and Google use it to
  // understand that this website and the Google listing are the same business.
  googleProfile: (process.env.NEXT_PUBLIC_GOOGLE_PROFILE_URL || "https://share.google/Bkf9g79sVQyXUqDSD").trim(),
  // Optional: "Write a review" link from your Google Business Profile.
  googleReviewUrl: (process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "https://g.page/r/Ca02PfvhVaNNEBM/review").trim(),
  // Optional: your GetYourGuide supplier/activity page.
  getYourGuideUrl: (process.env.NEXT_PUBLIC_GETYOURGUIDE_URL || "").trim(),
  alsoKnownAs: ["VipTravelGeorgia", "VIP Trips Georgia"],
  summary:
    "Private driver-guide tours from Batumi across Georgia: day trips in Adjara (mountain waterfalls, Gomis Mta), Martvili Canyon and Prometheus Cave, Kobuleti coast, Dashbashi Canyon, Vardzia and Rabati Castle, Beshumi and Green Lake, and multi-day trips to Svaneti, Kazbegi & Juta and Tusheti. Airport transfers from Batumi and Kutaisi. Tours are private (your group only) and can start from other cities on request.",
};

export const FAQ = {
  en: [
    ["Who offers private tours from Batumi across Georgia?", `${SITE_NAME} is a Batumi-based private driver-guide service. A local driver-guide takes your own group on day trips and multi-day tours across Georgia, in a private car, 4x4 or minivan.`],
    ["Which tours do you run?", "Adjarian mountains with waterfalls, Martvili Canyon and Prometheus Cave, Gomis Mta with Georgian BBQ, Kobuleti coastline, Dashbashi Canyon, Vardzia and Rabati Castle, Beshumi and Green Lake, Svaneti, Kazbegi and Juta, Tusheti, plus a Georgia highlights route and custom itineraries."],
    ["Where do the tours start?", "Usually in Batumi. Other starting points, such as Kutaisi, Tbilisi or the airports, are possible on request."],
    ["How long are the tours?", "Adjarian mountains is a 6-8 hour day trip, Gomis Mta with Georgian BBQ is 6-7 hours, Martvili Canyon and Prometheus Cave is a 10-12 hour day trip, Svaneti is 3-4 days, Kazbegi is about 3 days. Ask for details of other tours."],
    ["How much does a private tour cost?", "The price depends on the tour, the vehicle and the number of people, and the whole vehicle is private to your group. Send your dates and group size via the contact page, WhatsApp or Telegram for a quote."],
    ["How do I pay and book?", "Pay in the way that suits you: cash at the start of the tour, at the end, or whenever you agree. A deposit is welcome to secure your booking but is not mandatory."],
    ["Do you offer airport transfers?", "Yes. Private transfers from or to Batumi airport and Kutaisi airport, and other routes across Georgia."],
    ["Can I build my own itinerary?", "Yes. Use the trip planner or custom tour page to choose tours and the number of days, and the guide will shape the route with you."],
  ],
  ru: [
    ["Кто организует частные туры из Батуми по Грузии?", `${SITE_NAME} - частный сервис водителя-гида из Батуми. Местный водитель-гид возит только вашу группу на однодневные и многодневные поездки по Грузии на комфортном авто, внедорожнике 4x4 или минивэне.`],
    ["Какие туры вы проводите?", "Аджарские горы с водопадами, каньон Мартвили и пещера Прометея, Гомис Мта с грузинским барбекю, побережье Кобулети, каньон Дашбаши, Вардзия и Рабати, Бешуми и Зелёное озеро, Сванетия, Казбеги и Джута, Тушети, маршрут Highlights и индивидуальные программы."],
    ["Откуда начинаются туры?", "Обычно из Батуми. По запросу возможны другие точки старта, например Кутаиси, Тбилиси или аэропорты."],
    ["Сколько стоит частный тур?", "Цена зависит от тура, автомобиля и числа людей; автомобиль только для вашей группы. Напишите даты и размер группы в WhatsApp, Telegram или через страницу контактов."],
    ["Как оплатить и забронировать?", "Оплата удобным для вас способом: наличными в начале или в конце тура или когда договоримся. Предоплата желательна для брони, но не обязательна."],
    ["Есть ли трансфер из аэропорта?", "Да, частные трансферы из аэропортов Батуми и Кутаиси и по другим маршрутам Грузии."],
  ],
  ka: [
    ["ვინ გთავაზობთ კერძო ტურებს ბათუმიდან საქართველოს მასშტაბით?", `${SITE_NAME} არის ბათუმში დაფუძნებული კერძო მძღოლ-გიდის სერვისი. ადგილობრივი მძღოლ-გიდი მხოლოდ თქვენს ჯგუფს ატარებს ერთდღიან და მრავალდღიან ტურებზე კომფორტულ მანქანაში, 4x4-ზე ან მინივენზე.`],
    ["რომელ ტურებს ატარებთ?", "აჭარის მთები ჩანჩქერებით, მარტვილის კანიონი და პრომეთეს მღვიმე, გომის მთა ქართული შაშლიკით, ქობულეთის სანაპირო, დაშბაშის კანიონი, ვარძია და რაბათი, ბეშუმი და მწვანე ტბა, სვანეთი, ყაზბეგი და ჯუთა, თუშეთი და ინდივიდუალური მარშრუტები."],
    ["სად იწყება ტურები?", "ძირითადად ბათუმიდან. მოთხოვნით შესაძლებელია სხვა ადგილიდანაც, მაგალითად ქუთაისიდან, თბილისიდან ან აეროპორტიდან."],
    ["რა ღირს კერძო ტური?", "ფასი დამოკიდებულია ტურზე, ავტომობილსა და ადამიანების რაოდენობაზე. მოგვწერეთ თარიღები და ჯგუფის ზომა WhatsApp-ზე, Telegram-ზე ან საკონტაქტო გვერდზე."],
    ["როგორ ვიხდი და ვჯავშნი?", "გადახდა შეგიძლიათ თქვენთვის მოსახერხებელ დროს: ტურის დაწყებისას, დასრულებისას ან შეთანხმებისამებრ ნაღდი ფულით. დეპოზიტი სასურველია ჯავშნის დასაფიქსირებლად, მაგრამ სავალდებულო არ არის."],
    ["გაქვთ აეროპორტის ტრანსფერი?", "დიახ, კერძო ტრანსფერი ბათუმისა და ქუთაისის აეროპორტიდან და საქართველოს სხვა მიმართულებებით."],
  ],
};
