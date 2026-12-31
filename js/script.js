const base = "https://kachua-karigorpara.github.io/";
const sites = [
  {
    title: "সমাজ কল্যাণ যুব সংঘ",
    text: "নিবন্ধনপ্রাপ্ত যুব সংগঠন। কার্যক্রম, কমিটি, সদস্য, ছবি ও ভিডিও দেখুন।",
    button: "যুব সংঘ দেখুন",
    url: "youth-organization/",
    image: "images/youth-organization.jpg",
    color: "#1d5fa8"
  },
  {
    title: "জামে মসজিদ অনুদান তহবিল",
    text: "নির্মাণাধীন মসজিদের অগ্রগতি দেখুন এবং বিকাশ বা নগদে অনুদান পাঠান।",
    button: "অনুদান দিন",
    url: "mosque-donation-fund/",
    image: "images/mosque-donation-fund.jpg",
    color: "#0e6b4f"
  },
  {
    title: "আবহাওয়া",
    text: "আবহাওয়ার তথ্য, সূর্য-পৃথিবী-চাঁদের অবস্থান ও লাইভ ফ্লাইট ট্র্যাকার।",
    button: "আবহাওয়া দেখুন",
    url: "weather/?lang=bn",
    image: "images/weather.svg",
    color: "#a85a0c"
  },
  {
    title: "সভাপতি: আলহাজ্ব মো. নাসির উদ্দীন",
    text: "ব্যবসায়ী ও সমাজ সেবক। পরিচিতি, ব্যবসা, নেতৃত্ব ও যোগাযোগের তথ্য।",
    button: "পরিচিতি দেখুন",
    url: "nasir-uddin/",
    image: "images/nasir-uddin.jpg",
    color: "#8a2f4d",
    position: "top"
  },
  {
    title: "পেশ ইমাম: মোঃ মজনুল হক",
    text: "কচুয়া কারিগরপাড়া জামে মসজিদের পেশ ইমাম ও সহকারী অধ্যাপক (আরবী)।",
    button: "পরিচিতি দেখুন",
    url: "majnul-haque/",
    image: "images/majnul-haque.jpg",
    color: "#4b4a9c",
    position: "center"
  },
  {"title": "কারিগরপাড়া ঈদগাহ", "text": "ঈদের জামাতের সময়, ঈদের দিনের আমল ও ঈদগাহের নিয়মাবলি।", "button": "ঈদগাহ দেখুন", "url": "eidgah/", "image": "images/eidgah.svg", "color": "#2f7d3b"},
  {"title": "কারিগরপাড়া কবরস্থান", "text": "দাফনের নিয়ম, যিয়ারতের আদব ও কমিটির যোগাযোগ।", "button": "বিস্তারিত দেখুন", "url": "koborstan/", "image": "images/koborstan.svg", "color": "#4a5a50"},
  {"title": "আমাদের গ্রাম", "text": "গ্রাম পরিচিতি, পাড়া, অনুষ্ঠান, নোটিশ ও উন্নয়ন তহবিল।", "button": "গ্রাম ঘুরে দেখুন", "url": "village/", "image": "images/village.svg", "color": "#8a5a1f"},
  {"title": "আরিফুল ইসলাম", "text": "সিনিয়র মেডিকেল ইনফরমেশন অফিসার, অ্যারিস্টো ফার্মা। ওষুধের তথ্য ও ডাক্তার তালিকা।", "button": "পরিচিতি দেখুন", "url": "ariful/", "image": "images/ariful.jpg", "color": "#0f766e"},
  {"title": "মাহামুদা ট্রেডার্স", "text": "প্রোঃ মোঃ ফুরকান আলী। কচুয়া বাজারে সারের দোকান ও সার প্রয়োগের পরামর্শ।", "button": "দোকান দেখুন", "url": "furkan/", "image": "images/furkan.jpg", "color": "#9a4a12"}
];

const learning = [{"title": "TenseCraft", "text": "ইংরেজি ও বাংলা বাক্যকে ১২টি টেন্সে রূপান্তর করুন।", "button": "টেন্স শিখুন", "url": "https://aminulhaque-webdev.github.io/tense1/", "image": "images/tense1.svg", "color": "#2d4fa3"}, {"title": "12 Tenses Converter", "text": "যেকোনো বাক্য লিখে present, past ও future রূপ দেখুন।", "button": "রূপান্তর করুন", "url": "https://aminulhaque-webdev.github.io/tense/", "image": "images/tense2.svg", "color": "#5b3f99"}, {"title": "Top 500 Verbs", "text": "ইংরেজিতে বহুল ব্যবহৃত ৫০০টি ভার্ব।", "button": "ভার্ব দেখুন", "url": "https://aminulhaque-webdev.github.io/verb-forms3/", "image": "images/verb-forms3.svg", "color": "#0b6e75"}, {"title": "ভার্ব ফর্ম", "text": "Present, Past ও Past Participle, বাংলা উচ্চারণ ও অর্থসহ।", "button": "ফর্ম শিখুন", "url": "https://aminulhaque-webdev.github.io/verb-forms/", "image": "images/verb-forms.svg", "color": "#98511b"}, {"title": "Prepositions A to Z", "text": "Preposition-এর বাংলা ব্যাখ্যা, উদাহরণ ও কুইজ।", "button": "গাইড পড়ুন", "url": "https://aminulhaque-webdev.github.io/prepositions1/", "image": "images/prepositions.svg", "color": "#9b2f57"}, {"title": "নূরানী কুরআন শিক্ষা", "text": "আরবী হরফ, মাখরাজ, মদ্দ ও তাজবীদ ধাপে ধাপে শিখুন।", "button": "শেখা শুরু করুন", "url": "https://aminulhaque-webdev.github.io/arbi-shikka1/", "image": "images/arbi-shikka1.svg", "color": "#0e6b4f"}, {"title": "Aminul Haque", "text": "Senior Web Developer। Laravel, React, Vue.js ও WordPress।", "button": "পোর্টফোলিও দেখুন", "url": "https://aminulhaque-webdev.github.io/portfolio/", "image": "images/portfolio.jpg", "color": "#33415c"}];

learning.push(...[
 {
  "title": "PHP Extensions Reference",
  "text": "PHP এক্সটেনশন ও ফাংশনের বাংলা ও ইংরেজি রেফারেন্স।",
  "button": "রেফারেন্স দেখুন",
  "url": "https://aminulhaque34.github.io/php-extensions1/",
  "image": "images/php-extensions1.svg",
  "color": "#4f5b93"
 },
 {
  "title": "PHP Extension Atlas",
  "text": "বাংলা ও ইংরেজিতে PHP এক্সটেনশন ঘুরে দেখুন।",
  "button": "এক্সটেনশন দেখুন",
  "url": "https://aminulhaque34.github.io/php-core/",
  "image": "images/php-core.svg",
  "color": "#1f4e79"
 },
 {
  "title": "vi Editor on Ubuntu",
  "text": "vi দিয়ে ফাইল খোলা, এডিট ও সেভ করার ধাপে ধাপে গাইড।",
  "button": "vi শিখুন",
  "url": "https://aminulhaque34.github.io/vi-editor/",
  "image": "images/vi-editor.svg",
  "color": "#8a3b12"
 },
 {
  "title": "Aminul Haque Resume",
  "text": "সিনিয়র ওয়েব ডেভেলপারের অভিজ্ঞতা, দক্ষতা ও প্রজেক্ট।",
  "button": "রিজিউমে দেখুন",
  "url": "https://aminulhaque34.github.io/resume/",
  "image": "images/resume.jpg",
  "color": "#33415c"
 }
]);

sites.push({ title: "মৌলভী গোষ্ঠী", text: "আমাদের বংশ পরিচয় ও বংশ তালিকা, সঙ্গে আজকের তারিখ ও সময়।", button: "বংশ তালিকা দেখুন", url: "moulovi-gosti/", image: "images/moulovi-gosti.svg", color: "#1f6f5c" });


sites.push({ title: "ভূমি তথ্য ধারণা", text: "খতিয়ান, নামজারি, দলিল ও মৌজা ম্যাপের সহজ বাংলা ব্যাখ্যা।", button: "ভূমি তথ্য দেখুন", url: "land/", image: "images/land.jpg", color: "#6b5a1e" });

learning.push({ title: "বিশ্ব তথ্য", text: "আবহাওয়া, সূর্যোদয়-সূর্যাস্ত, মুদ্রার বিনিময় হার ও খবর এক জায়গায়।", button: "বিশ্ব তথ্য দেখুন", url: "https://aminulhaque34.github.io/worldinfo/#home/bn", image: "images/worldinfo.svg", color: "#1d5fa8" });

const card = s => `
  <article class="card" style="--accent:${s.color}">
    <div class="media">
      <img src="${s.image}" alt="${s.title}"
           loading="lazy" style="object-position:${s.position || "center"}" onerror="this.remove()">
    </div>
    <div class="body">
      <h2>${s.title}</h2>
      <p>${s.text}</p>
      <a class="btn" href="${s.url.startsWith("https:") ? s.url : base + s.url}" target="_blank" rel="noopener">${s.button}</a>
    </div>
  </article>`;
document.getElementById("grid").innerHTML = sites.map(card).join("");
document.getElementById("learnGrid").innerHTML = learning.map(card).join("");

document.getElementById("year").textContent = new Date().getFullYear().toLocaleString("bn-BD", {useGrouping:false});
const toggle = document.getElementById("toggle"), menu = document.getElementById("menu");
toggle.onclick = () => toggle.setAttribute("aria-expanded", menu.classList.toggle("open"));
menu.onclick = e => { if (!e.target.closest("a")) return; menu.classList.remove("open"); toggle.setAttribute("aria-expanded", false); };

const en = {
 "বিশ্ব তথ্য": "World Info",
 "আবহাওয়া, সূর্যোদয়-সূর্যাস্ত, মুদ্রার বিনিময় হার ও খবর এক জায়গায়।": "Weather, sunrise and sunset, exchange rates and news in one place.",
 "বিশ্ব তথ্য দেখুন": "See world info",

 "লাইভ ভিউ": "Live View",
 "এখানে ম্যাপ দেখা না গেলে নিচের বোতামে চাপ দিয়ে মূল সাইটে দেখুন।": "If a map does not appear here, use the button below to open the original site.",
 "লাইভ ফ্লাইট ট্র্যাকার": "Live Flight Tracker",
 "ফ্লাইট ম্যাপ খুলুন": "Open flight map",
 "ট্রেন কোথায়": "Where is the train",
 "ট্রেনের অবস্থান দেখুন": "Track trains",

 "ভূমি তথ্য ধারণা": "Land Information Guide",
 "খতিয়ান, নামজারি, দলিল ও মৌজা ম্যাপের সহজ বাংলা ব্যাখ্যা।": "Khatiyan, mutation, deeds and mouza maps explained in simple Bangla.",
 "ভূমি তথ্য দেখুন": "See land guide",

 "ভূমি তথ্য": "Land Information",
 "খতিয়ান, নামজারি, দলিল ও মৌজা ম্যাপের সহজ ব্যাখ্যা।": "Khatiyan, mutation, deeds and mouza maps explained simply.",
 "ভূমি তথ্য দেখুন": "See land info",

 "মৌলভী গোষ্ঠী": "Moulovi Family",
 "আমাদের বংশ পরিচয় ও বংশ তালিকা, সঙ্গে আজকের তারিখ ও সময়।": "Our family heritage and family tree, with today's date and time.",
 "বংশ তালিকা দেখুন": "See family tree",

 "PHP এক্সটেনশন ও ফাংশনের বাংলা ও ইংরেজি রেফারেন্স।": "Bangla and English reference for PHP extensions and functions.",
 "রেফারেন্স দেখুন": "See reference",
 "বাংলা ও ইংরেজিতে PHP এক্সটেনশন ঘুরে দেখুন।": "Explore PHP extensions in Bangla and English.",
 "এক্সটেনশন দেখুন": "See extensions",
 "vi দিয়ে ফাইল খোলা, এডিট ও সেভ করার ধাপে ধাপে গাইড।": "Step-by-step guide to opening, editing and saving files with vi.",
 "vi শিখুন": "Learn vi",
 "সিনিয়র ওয়েব ডেভেলপারের অভিজ্ঞতা, দক্ষতা ও প্রজেক্ট।": "A senior web developer's experience, skills and projects.",
 "রিজিউমে দেখুন": "View resume",

 "কচুয়া কারিগর পাড়া সমাজ কল্যাণ যুব সংঘ": "Kachua Karigor Para Social Welfare Youth Club",
 "কচুয়া কারিগর পাড়া": "Kachua Karigor Para",
 "সমাজ কল্যাণ যুব সংঘ": "Social Welfare Youth Club",
 "☰ মেনু": "☰ Menu",
 "হোম": "Home",
 "যুব সংঘ": "Youth Club",
 "মসজিদ তহবিল": "Mosque Fund",
 "আবহাওয়া": "Weather",
 "সভাপতি": "President",
 "পেশ ইমাম": "Imam",
 "শিক্ষা": "Learning",
 "আরও": "More",
 "ঈদগাহ": "Eidgah",
 "কবরস্থান": "Graveyard",
 "গ্রাম": "Village",
 "আরিফুল ইসলাম": "Ariful Islam",
 "মাহামুদা ট্রেডার্স": "Mahamuda Traders",
 "সালামপুর, লালপুর, নাটোর। আমাদের সব ওয়েবসাইট এক জায়গায়।": "Salampur, Lalpur, Natore. All our websites in one place.",
 "শিক্ষা ও ওয়েব ডেভেলপার": "Learning and web developer",
 "নিবন্ধনপ্রাপ্ত যুব সংগঠন। কার্যক্রম, কমিটি, সদস্য, ছবি ও ভিডিও দেখুন।": "A registered youth organization. See programs, committee, members, photos and videos.",
 "যুব সংঘ দেখুন": "Visit youth club",
 "জামে মসজিদ অনুদান তহবিল": "Jame Mosque Donation Fund",
 "নির্মাণাধীন মসজিদের অগ্রগতি দেখুন এবং বিকাশ বা নগদে অনুদান পাঠান।": "See the progress of the mosque construction and donate by bKash or Nagad.",
 "অনুদান দিন": "Donate",
 "আবহাওয়ার তথ্য, সূর্য-পৃথিবী-চাঁদের অবস্থান ও লাইভ ফ্লাইট ট্র্যাকার।": "Weather information, Sun-Earth-Moon positions and a live flight tracker.",
 "আবহাওয়া দেখুন": "See weather",
 "সভাপতি: আলহাজ্ব মো. নাসির উদ্দীন": "President: Alhaj Md. Nasir Uddin",
 "ব্যবসায়ী ও সমাজ সেবক। পরিচিতি, ব্যবসা, নেতৃত্ব ও যোগাযোগের তথ্য।": "Businessman and social worker. Profile, business, leadership and contact details.",
 "পরিচিতি দেখুন": "View profile",
 "পেশ ইমাম: মোঃ মজনুল হক": "Imam: Md. Majnul Haque",
 "কচুয়া কারিগরপাড়া জামে মসজিদের পেশ ইমাম ও সহকারী অধ্যাপক (আরবী)।": "Imam of Kachua Karigorpara Jame Mosque and Assistant Professor of Arabic.",
 "কারিগরপাড়া ঈদগাহ": "Karigorpara Eidgah",
 "ঈদের জামাতের সময়, ঈদের দিনের আমল ও ঈদগাহের নিয়মাবলি।": "Eid prayer times, Eid day practices and Eidgah rules.",
 "ঈদগাহ দেখুন": "Visit Eidgah",
 "কারিগরপাড়া কবরস্থান": "Karigorpara Graveyard",
 "দাফনের নিয়ম, যিয়ারতের আদব ও কমিটির যোগাযোগ।": "Burial steps, visiting etiquette and committee contacts.",
 "বিস্তারিত দেখুন": "See details",
 "আমাদের গ্রাম": "Our Village",
 "গ্রাম পরিচিতি, পাড়া, অনুষ্ঠান, নোটিশ ও উন্নয়ন তহবিল।": "About the village, neighbourhoods, events, notices and development fund.",
 "গ্রাম ঘুরে দেখুন": "Explore village",
 "সিনিয়র মেডিকেল ইনফরমেশন অফিসার, অ্যারিস্টো ফার্মা। ওষুধের তথ্য ও ডাক্তার তালিকা।": "Senior Medical Information Officer, Aristopharma. Medicine information and doctor list.",
 "প্রোঃ মোঃ ফুরকান আলী। কচুয়া বাজারে সারের দোকান ও সার প্রয়োগের পরামর্শ।": "Proprietor: Md. Furkan Ali. Fertilizer shop at Kachua Bazar with usage advice.",
 "দোকান দেখুন": "Visit shop",
 "ইংরেজি ও বাংলা বাক্যকে ১২টি টেন্সে রূপান্তর করুন।": "Convert English and Bangla sentences into 12 tenses.",
 "টেন্স শিখুন": "Learn tenses",
 "যেকোনো বাক্য লিখে present, past ও future রূপ দেখুন।": "Type any sentence to see its present, past and future forms.",
 "রূপান্তর করুন": "Convert",
 "ইংরেজিতে বহুল ব্যবহৃত ৫০০টি ভার্ব।": "The 500 most used English verbs.",
 "ভার্ব দেখুন": "See verbs",
 "ভার্ব ফর্ম": "Verb Forms",
 "Present, Past ও Past Participle, বাংলা উচ্চারণ ও অর্থসহ।": "Present, Past and Past Participle with Bangla pronunciation and meaning.",
 "ফর্ম শিখুন": "Learn forms",
 "Preposition-এর বাংলা ব্যাখ্যা, উদাহরণ ও কুইজ।": "Prepositions explained with Bangla, examples and a quiz.",
 "গাইড পড়ুন": "Read guide",
 "নূরানী কুরআন শিক্ষা": "Noorani Quran Learning",
 "আরবী হরফ, মাখরাজ, মদ্দ ও তাজবীদ ধাপে ধাপে শিখুন।": "Learn Arabic letters, makhraj, madd and tajweed step by step.",
 "শেখা শুরু করুন": "Start learning",
 "Senior Web Developer। Laravel, React, Vue.js ও WordPress।": "Senior Web Developer. Laravel, React, Vue.js and WordPress.",
 "পোর্টফোলিও দেখুন": "View portfolio"
};
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const nodes = [];
while (walker.nextNode()) {
  const node = walker.currentNode, key = node.nodeValue.trim();
  if (en[key] && !node.parentElement.closest(".lang")) nodes.push({ node, bn: node.nodeValue, key });
}
function setLang(lang) {
  const isEn = lang === "en";
  nodes.forEach(n => n.node.nodeValue = isEn ? n.bn.replace(n.key, en[n.key]) : n.bn);
  document.documentElement.lang = lang;
  document.getElementById("year").textContent = new Date().getFullYear().toLocaleString(isEn ? "en-US" : "bn-BD", { useGrouping: false });
  document.querySelectorAll('a[href*="/weather/"]').forEach(a => a.href = a.href.replace(/lang=(bn|en)/, "lang=" + lang));
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
if (new URLSearchParams(location.search).get("lang") === "en") setLang("en");

// short menu names: [Bangla, English]
const short = {
  "worldinfo": ["বিশ্ব তথ্য", "World Info"],
  "land": ["ভূমি তথ্য", "Land Info"],
  "moulovi-gosti": ["মৌলভী গোষ্ঠী", "Moulovi Family"],
  "youth-organization": ["যুব সংঘ", "Youth Club"], "mosque-donation-fund": ["মসজিদ", "Mosque"],
  "weather": ["আবহাওয়া", "Weather"], "nasir-uddin": ["সভাপতি", "President"],
  "majnul-haque": ["পেশ ইমাম", "Imam"], "eidgah": ["ঈদগাহ", "Eidgah"],
  "koborstan": ["কবরস্থান", "Graveyard"], "village": ["গ্রাম", "Village"],
  "ariful": ["আরিফুল", "Ariful"], "furkan": ["ট্রেডার্স", "Traders"],
  "tense1": ["টেন্স ১", "Tense 1"], "tense": ["টেন্স ২", "Tense 2"],
  "verb-forms3": ["৫০০ ভার্ব", "500 Verbs"], "verb-forms": ["ভার্ব ফর্ম", "Verb Forms"],
  "prepositions1": ["প্রিপজিশন", "Prepositions"], "arbi-shikka1": ["কুরআন শিক্ষা", "Quran"],
  "portfolio": ["পোর্টফোলিও", "Portfolio"], "php-extensions1": ["PHP রেফারেন্স", "PHP Reference"],
  "php-core": ["PHP অ্যাটলাস", "PHP Atlas"], "vi-editor": ["vi এডিটর", "vi Editor"],
  "resume": ["রিজিউমে", "Resume"]
};

const slug = url => url.split(/[?#]/)[0].replace(/\/$/, "").split("/").pop();
const link = s => {
  const [bn, enName] = short[slug(s.url)] || [s.title, s.title];
  const href = s.url.startsWith("https:") ? s.url : base + s.url;
  return `<li><a href="${href}" target="_blank" rel="noopener" data-bn="${bn}" data-en="${enName}">${bn}</a></li>`;
};
const label = (bn, enName) => `data-bn="${bn}" data-en="${enName}">${bn}`;
const group = (bn, enName, list) => `<li class="more"><details name="menu"><summary ${label(bn, enName)}</summary><ul>${list.map(link).join("")}</ul></details></li>`;

menu.innerHTML = `<li><a href="#" ${label("হোম", "Home")}</a></li>` +
  group("গ্রাম", "Village", sites) + group("শিক্ষা", "Learning", learning) + `<li><a href="#live" ${label("লাইভ", "Live")}</a></li><li><a href="#news" ${label("খবর", "News")}</a></li><li><a href="#hsc" ${label("ফলাফল", "Results")}</a></li><li><a href="#saudinews" ${label("সৌদি", "Saudi")}</a></li><li><a href="#jobs" ${label("চাকরি", "Jobs")}</a></li><li><a href="#newssites" ${label("পত্রিকা", "Media")}</a></li>`;
document.querySelector("footer ul").innerHTML =
  `<li><a href="#" ${label("হোম", "Home")}</a></li>` + [...sites, ...learning].map(link).join("") + `<li><a href="#live" ${label("লাইভ", "Live")}</a></li><li><a href="#news" ${label("খবর", "News")}</a></li><li><a href="#hsc" ${label("ফলাফল", "Results")}</a></li><li><a href="#saudinews" ${label("সৌদি", "Saudi")}</a></li><li><a href="#jobs" ${label("চাকরি", "Jobs")}</a></li><li><a href="#newssites" ${label("পত্রিকা", "Media")}</a></li>`;

const baseSetLang = setLang;
setLang = lang => {
  baseSetLang(lang);
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset[lang]);
};
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
if (new URLSearchParams(location.search).get("lang") === "en") setLang("en");

// language in the address (?lang=bn or ?lang=en), passed on to every site link
const innerSetLang = setLang;
setLang = lang => {
  innerSetLang(lang);
  document.querySelectorAll('a[href*=".github.io/"]').forEach(a => {
    const u = new URL(a.href);
    u.searchParams.set("lang", lang);
    a.href = u.href;
  });
  const page = new URL(location.href);
  page.searchParams.set("lang", lang);
  try { history.replaceState(null, "", page); } catch (e) {}
};
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
setLang(new URLSearchParams(location.search).get("lang") === "en" ? "en" : "bn");

// close menus on outside click or Escape
const closeMenus = keep => document.querySelectorAll("#menu details[open]").forEach(d => { if (d !== keep) d.open = false; });
const closeAll = () => { closeMenus(); menu.classList.remove("open"); toggle.setAttribute("aria-expanded", false); };
document.addEventListener("click", e => {
  if (!e.target.closest("body > nav")) closeAll();
  else closeMenus(e.target.closest("details"));
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

// World Info keeps its language after the # (#home/bn or #home/en)
const hashSetLang = setLang;
setLang = lang => {
  hashSetLang(lang);
  document.querySelectorAll('a[href*="/worldinfo/"]').forEach(a => a.href = a.href.replace(/#home\/(bn|en)/, "#home/" + lang));
};
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
setLang(document.documentElement.lang);

// train box: show the poster first, load the iframe on request
document.querySelectorAll("[data-frame]").forEach(btn => btn.onclick = () => {
  const frame = document.createElement("iframe");
  frame.src = btn.dataset.frame;
  frame.title = "TrainKothay";
  btn.closest(".poster").replaceWith(frame);
});

// popup viewer for the live maps and news videos
const popup = document.createElement("dialog");
popup.id = "popup";
popup.innerHTML = '<div class="popbar"><strong></strong><button type="button" aria-label="Close">✕</button></div><div class="popbody"></div>';
document.body.append(popup);
const popBody = popup.querySelector(".popbody");
popup.querySelector("button").onclick = () => popup.close();
popup.onclick = e => { if (e.target === popup) popup.close(); };
popup.onclose = () => popBody.innerHTML = "";   // stops the video

document.querySelectorAll(".live-box").forEach(box => {
  const source = box.querySelector("iframe");
  if (!source) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn popbtn";
  btn.dataset.bn = "⛶ পপআপে দেখুন";
  btn.dataset.en = "⛶ Open in popup";
  btn.textContent = btn.dataset[document.documentElement.lang];
  btn.onclick = () => {
    const frame = source.cloneNode();
    frame.removeAttribute("loading");
    frame.removeAttribute("class");
    if (frame.src.includes("youtube")) frame.src += "?autoplay=1";
    popBody.replaceChildren(frame);
    popup.querySelector("strong").textContent = box.querySelector("h3").textContent;
    popup.classList.toggle("video", frame.src.includes("youtube"));
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    popup.showModal();
  };
  source.after(btn);
});

// news tiles: thumbnail first, video opens in the popup
document.querySelectorAll("#news .live-box").forEach(box => {
  const frame = box.querySelector("iframe");
  const play = box.querySelector(".popbtn");
  if (!frame || !play) return;
  const id = frame.src.split("/embed/")[1].split("?")[0];
  const title = box.querySelector("h3");
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "tile";
  tile.innerHTML = `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span aria-hidden="true">▶</span>`;
  const openVideo = play.onclick;   // keeps a copy of the player for the popup
  tile.onclick = () => openVideo();
  box.querySelectorAll("iframe, .btn").forEach(el => el.remove());
  box.prepend(tile);
  tile.append(Object.assign(document.createElement("span"), { className: "sr", textContent: title.textContent }));
});

// fallbacks: YouTube will not play inside a page opened from disk, and some sites refuse iframes
const outLink = document.createElement("a");
outLink.className = "outlink";
outLink.target = "_blank";
outLink.rel = "noopener";
popup.append(outLink);

const directUrl = src => {
  const m = src.match(/\/embed\/([\w-]+)/);
  return m ? "https://www.youtube.com/watch?v=" + m[1] : src;
};
new MutationObserver(() => {
  const frame = popBody.querySelector("iframe");
  if (!frame) return;
  outLink.href = directUrl(frame.src);
  outLink.textContent = document.documentElement.lang === "en"
    ? "Not showing? Open in a new tab ↗" : "দেখা যাচ্ছে না? নতুন ট্যাবে খুলুন ↗";
}).observe(popBody, { childList: true });

// page opened as a file (file://): send videos straight to YouTube
if (location.protocol === "file:") {
  document.querySelectorAll("#news .tile").forEach(tile => {
    const id = tile.querySelector("img").src.split("/vi/")[1].split("/")[0];
    tile.onclick = () => window.open("https://www.youtube.com/watch?v=" + id, "_blank", "noopener");
  });
}

// live TV player, same method as the World Info site
const player = document.createElement("dialog");
player.id = "player";
player.innerHTML = '<div class="bar"><b></b><button type="button" aria-label="Close">✕</button></div><div></div>';
document.body.append(player);
const playerBox = player.lastElementChild;
player.querySelector("button").onclick = () => player.close();
player.onclose = () => { playerBox.textContent = ""; };
document.getElementById("news").addEventListener("click", e => {
  const b = e.target.closest("[data-video]");
  if (!b) return;
  const v = b.dataset.video;
  // YouTube refuses embedded players on local files (Error 153): open its own page in a popup window there
  if (!location.protocol.startsWith("http")) {
    const w = Math.min(960, screen.availWidth), h = Math.min(640, screen.availHeight);
    window.open(`https://www.youtube.com/watch?v=${v}`, "livetv", `popup,width=${w},height=${h},left=${(screen.availWidth - w) / 2},top=${(screen.availHeight - h) / 2}`);
    return;
  }
  player.querySelector("b").textContent = b.parentElement.querySelector("figcaption b").textContent;
  playerBox.innerHTML = `<iframe src="https://www.youtube.com/embed/${v}?autoplay=1" title="Live TV" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  player.showModal();
});


// page sections and their order: [id, Bangla heading, English heading, [[card, Bangla title, English title]]]
const layout = [
 [
  "kachua",
  "কচুয়া কারিগর পাড়া",
  "Kachua Karigor Para",
  [
   [
    "youth-organization",
    "কচুয়া কারিগর পাড়া সমাজ কল্যাণ যুব সংঘ",
    "Kachua Karigor Para Social Welfare Youth Club"
   ],
   [
    "mosque-donation-fund",
    "কচুয়া কারিগর পাড়া জামে মসজিদ অনুদান তহবিল",
    "Kachua Karigor Para Jame Mosque Donation Fund"
   ],
   [
    "eidgah",
    "কচুয়া কারিগর পাড়া ঈদগাহ",
    "Kachua Karigor Para Eidgah"
   ],
   [
    "koborstan",
    "কচুয়া কারিগর পাড়া কবরস্থান",
    "Kachua Karigor Para Graveyard"
   ],
   [
    "village",
    "কচুয়া কারিগর পাড়া আমাদের গ্রাম",
    "Kachua Karigor Para Our Village"
   ],
   [
    "weather",
    "কচুয়া কারিগর পাড়া আবহাওয়া ও সূর্য-পৃথিবী-চাঁদের অবস্থান",
    "Kachua Karigor Para Weather and Sun-Earth-Moon positions"
   ]
  ]
 ],
 [
  "quran",
  "কোরআন শিক্ষা",
  "Quran learning",
  [
   [
    "arbi-shikka1",
    "নূরানী কোরআন শিক্ষা",
    "Noorani Quran Learning"
   ]
  ]
 ],
 [
  "person",
  "ব্যক্তি",
  "People",
  [
   [
    "nasir-uddin",
    "সভাপতি: আলহাজ্ব মো. নাসির উদ্দীন",
    "President: Alhaj Md. Nasir Uddin"
   ],
   [
    "majnul-haque",
    "পেশ ইমাম: মোঃ মজনুল হক",
    "Imam: Md. Majnul Haque"
   ],
   [
    "ariful",
    "আরিফুল ইসলাম",
    "Ariful Islam"
   ],
   [
    "furkan",
    "মাহামুদা ট্রেডার্স মোঃ ফুরকান আলী",
    "Mahamuda Traders, Md. Furkan Ali"
   ],
   [
    "portfolio",
    "আমিনুল হক পলাশ - পোর্টফোলিও",
    "Aminul Haque Palash - Portfolio"
   ],
   [
    "resume",
    "আমিনুল হক পলাশ - জীবনবৃত্তান্ত",
    "Aminul Haque Palash - Resume"
   ]
  ]
 ],
 [
  "gosthi",
  "গোষ্ঠী",
  "Family lineage",
  [
   [
    "moulovi-gosti",
    "মৌলভী গোষ্ঠী",
    "Moulovi Family"
   ]
  ]
 ],
 [
  "landinfo",
  "ভূমি",
  "Land",
  [
   [
    "land",
    "ভূমি তথ্য ধারণা",
    "Understanding land information"
   ]
  ]
 ],
 [
  "english",
  "ইংরেজি শিক্ষা",
  "English",
  [
   [
    "tense1",
    "TenseCraft",
    "TenseCraft"
   ],
   [
    "tense",
    "12 Tenses Converter",
    "12 Tenses Converter"
   ],
   [
    "verb-forms3",
    "Top 500 Verbs",
    "Top 500 Verbs"
   ],
   [
    "verb-forms",
    "ভার্ব ফর্ম",
    "Verb Forms"
   ],
   [
    "prepositions1",
    "Prepositions A to Z",
    "Prepositions A to Z"
   ]
  ]
 ],
 [
  "php",
  "PHP এক্সটেনশন ও ফাংশন",
  "PHP extensions and functions",
  [
   [
    "php-extensions1",
    "PHP Extensions Reference",
    "PHP Extensions Reference"
   ],
   [
    "php-core",
    "PHP Extension Atlas",
    "PHP Extension Atlas"
   ],
   [
    "vi-editor",
    "vi Editor on Ubuntu",
    "vi Editor on Ubuntu"
   ]
  ]
 ],
 [
  "world",
  "আবহাওয়া, সূর্যোদয়-সূর্যাস্ত, মুদ্রার বিনিময় হার ও খবর",
  "Weather, sunrise and sunset, exchange rates and news",
  [
   [
    "worldinfo",
    "বিশ্ব তথ্য",
    "World Info"
   ]
  ]
 ]
];
const mainEl = document.querySelector("main");
const cards = {};
mainEl.querySelectorAll(".card").forEach(c => cards[slug(c.querySelector("a").getAttribute("href").split("#")[0])] = c);
const bilingual = (el, bn, enText) => {
  el.dataset.bn = bn; el.dataset.en = enText;
  el.textContent = el.dataset[document.documentElement.lang];
};
const built = layout.map(([id, bn, enText, list]) => {
  const section = document.createElement("section");
  section.id = id;
  section.innerHTML = '<h2 class="section"></h2><div class="grid"></div>';
  bilingual(section.firstChild, bn, enText);
  list.forEach(([key, t, te]) => {
    const c = cards[key];
    if (!c) return;
    bilingual(c.querySelector("h2"), t, te);
    section.lastChild.append(c);
  });
  return section;
});
const fixed = ["live", "news", "fbnews", "newssites", "saudinews", "emergency", "govt", "jobs", "webcompanies"].map(id => document.getElementById(id));
mainEl.replaceChildren(...built, ...fixed);

// menu and footer names follow the same order
const sequence = layout.flatMap(g => g[3].map(item => item[0]));
const rank = li => sequence.indexOf(slug(li.querySelector("a").href.split("#")[0]));
document.querySelectorAll("#menu details ul").forEach(ul => ul.append(...[...ul.children].sort((x, y) => rank(x) - rank(y))));


// first section: its own title and short line
const firstSection = document.getElementById("kachua");
bilingual(firstSection.querySelector("h2"), "কচুয়া কারিগর পাড়া ওয়েবসাইট", "Kachua Karigor Para websites");
const intro = document.createElement("p");
intro.className = "webnote";
bilingual(intro, "আমাদের সব ওয়েবসাইট এক জায়গায়।", "All our websites in one place.");
firstSection.querySelector("h2").after(intro);

// HSC results sit just above the family lineage section
document.getElementById("gosthi").before(document.getElementById("hsc"));

// open the page at the top, on the village website section.
// Outside frames load only when reached, so none can pull the page down to itself.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const frameWatcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.src = entry.target.dataset.src;
  frameWatcher.unobserve(entry.target);
}), { rootMargin: "200px" });
document.querySelectorAll(".webbox iframe, .live-box iframe").forEach(frame => {
  if (frame.closest("#fbnews")) return;
  frame.dataset.src = frame.getAttribute("src");
  frame.removeAttribute("src");
  frameWatcher.observe(frame);
});
if (!location.hash) scrollTo(0, 0);

// Facebook feeds: load when reached, drawn to the width of their box (Facebook allows 180 to 500px)
const fbWatcher = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  const url = new URL(target.dataset.fb);
  url.searchParams.set("width", Math.max(180, Math.min(500, Math.floor(target.clientWidth))));
  target.src = url.href;
  fbWatcher.unobserve(target);
}), { rootMargin: "200px" });
const fbFrames = document.querySelectorAll("#fbnews iframe");
fbFrames.forEach(f => fbWatcher.observe(f));
let fbWidth = innerWidth, fbTimer;
addEventListener("resize", () => {
  clearTimeout(fbTimer);
  fbTimer = setTimeout(() => {
    if (innerWidth === fbWidth) return;
    fbWidth = innerWidth;
    fbFrames.forEach(f => fbWatcher.observe(f));
  }, 300);
});

// top menu: one link for every section, in page order
const sectionNames = {
  kachua: ["গ্রামের সাইট", "Village sites"], quran: ["কোরআন শিক্ষা", "Quran"], person: ["ব্যক্তি", "People"],
  hsc: ["এইচএসসি ফলাফল", "HSC results"], gosthi: ["গোষ্ঠী", "Family"], landinfo: ["ভূমি", "Land"],
  english: ["ইংরেজি", "English"], php: ["PHP", "PHP"], world: ["বিশ্ব তথ্য", "World info"],
  live: ["লাইভ ভিউ", "Live view"], news: ["লাইভ খবর", "Live news"], fbnews: ["ফেসবুক খবর", "Facebook news"],
  newssites: ["সংবাদ ওয়েবসাইট", "News websites"], saudinews: ["সৌদি সংবাদ", "Saudi news"], emergency: ["জরুরি নম্বর", "Emergency"], govt: ["সরকারি সাইট", "Govt sites"], jobs: ["চাকরি", "Jobs"], webcompanies: ["ওয়েব কোম্পানি", "Web companies"]
};
menu.innerHTML = "";
[["", "হোম", "Home"], ...[...mainEl.querySelectorAll(":scope > section")]
  .map(sec => [sec.id, ...(sectionNames[sec.id] || [sec.querySelector("h2").textContent, sec.querySelector("h2").textContent])])]
  .forEach(([id, bn, enText]) => {
    const item = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + id;
    bilingual(a, bn, enText);
    item.append(a);
    menu.append(item);
  });
// keep a jumped-to heading clear of the sticky bar
const topBar = document.querySelector("body > nav");
const clearBar = () => {
  if (!menu.classList.contains("open")) document.documentElement.style.scrollPaddingTop = topBar.offsetHeight + 8 + "px";
};
new ResizeObserver(clearBar).observe(topBar);

// more village websites
[["youth-development", "#1f6f8b", "যুব উন্নয়ন", "কচুয়া কারিগর পাড়া যুব উন্নয়ন", "Kachua Karigor Para Youth Development", "কৃষি ও পশুপালনের তথ্য এবং যুব উন্নয়ন অফিসের সেবা।", "Farming and livestock information and youth development services.", "বিস্তারিত দেখুন", "See details"], ["jobs", "#5b3f99", "চাকরি", "কচুয়া কারিগর পাড়া জব পোর্টাল", "Kachua Karigor Para Job Portal", "দেশ-বিদেশের চাকরি, চাহিদার পেশা ও দক্ষতার তথ্য।", "Jobs at home and abroad, in-demand work and skills.", "চাকরি দেখুন", "See jobs"], ["agriculture", "#3f7d2c", "কৃষি", "কচুয়া কারিগর পাড়া কৃষি", "Kachua Karigor Para Agriculture", "ফসলের পঞ্জিকা, চাষের পরামর্শ ও কৃষি সহায়তা।", "Crop calendar, farming advice and support.", "কৃষি তথ্য দেখুন", "See farm information"], ["solar-system", "#2b3a6b", "সৌরজগৎ", "সৌরজগৎ", "Solar System", "সূর্য, গ্রহ ও তাদের কক্ষপথ সম্পর্কে জানুন।", "Learn about the Sun, the planets and their orbits.", "সৌরজগৎ দেখুন", "Explore the Solar System"]].forEach(([slugName, color, , bn, enText, textBn, textEn, btnBn, btnEn]) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--accent", color);
  card.innerHTML = `<div class="media"><img src="images/${slugName}.svg" alt=""></div><div class="body"><h2></h2><p></p><a class="btn" target="_blank" rel="noopener"></a></div>`;
  const link = card.querySelector("a");
  link.href = `https://kachua-karigorpara.github.io/${slugName}/?lang=${document.documentElement.lang}`;
  bilingual(card.querySelector("h2"), bn, enText);
  bilingual(card.querySelector("p"), textBn, textEn);
  bilingual(link, btnBn, btnEn);
  document.querySelector("#kachua .grid").append(card);
  const item = document.createElement("li"), footLink = link.cloneNode();
  bilingual(footLink, bn, enText);
  item.append(footLink);
  document.querySelector("footer ul").append(item);
});

// weather link in the top menu, right after Home
const weatherItem = document.createElement("li");
const weatherLink = document.createElement("a");
weatherLink.href = "https://kachua-karigorpara.github.io/weather/?lang=" + document.documentElement.lang;
weatherLink.target = "_blank";
weatherLink.rel = "noopener";
bilingual(weatherLink, "আবহাওয়া", "Weather");
weatherItem.append(weatherLink);
menu.children[0].after(weatherItem);

// more learning sites
[["article", "english", "#1f6f8b", "a · an · the", "Articles", "Articles", "ইংরেজি Article (a, an, the) শিখুন।", "Learn English articles: a, an and the.", "Article শিখুন", "Learn articles"], ["tongue-twisters", "english", "#8a2f4d", "Say it fast!", "Tongue Twisters", "Tongue Twisters", "দ্রুত উচ্চারণের অনুশীলনে ইংরেজি বলার জড়তা কাটান।", "Practise English pronunciation with tongue twisters.", "অনুশীলন করুন", "Practise"], ["arbi-horof", "quran", "#0e6b4f", "ـبـ ب بـ", "আরবি হরফ", "শব্দে ২৯টি আরবি হরফের আকৃতি কীভাবে পরিবর্তিত হয়", "How the shapes of the 29 Arabic letters change in words", "হরফের শুরু, মাঝ ও শেষের রূপ শিখুন।", "Learn the first, middle and last forms of each letter.", "হরফ শিখুন", "Learn letters"], ["al-quran-surah-summary", "quran", "#14532d", "১১৪", "সূরা", "পবিত্র আল-কুরআনের ১১৪টি সূরার সারসংক্ষেপ", "Summaries of the 114 surahs of the Holy Quran", "প্রতিটি সূরার সংক্ষিপ্ত পরিচিতি পড়ুন।", "Read a short introduction to each surah.", "সারসংক্ষেপ পড়ুন", "Read summaries"]].forEach(([slugName, sectionId, color, , , bn, enText, textBn, textEn, btnBn, btnEn]) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--accent", color);
  card.innerHTML = `<div class="media"><img src="images/${slugName}.svg" alt=""></div><div class="body"><h2></h2><p></p><a class="btn" target="_blank" rel="noopener"></a></div>`;
  const link = card.querySelector("a");
  link.href = `https://aminulhaque-webdev.github.io/${slugName}/?lang=${document.documentElement.lang}`;
  bilingual(card.querySelector("h2"), bn, bn === enText ? bn : enText);
  bilingual(card.querySelector("p"), textBn, textEn);
  bilingual(link, btnBn, btnEn);
  document.querySelector(`#${sectionId} .grid`).append(card);
  const item = document.createElement("li"), footLink = link.cloneNode();
  bilingual(footLink, bn, enText);
  item.append(footLink);
  document.querySelector("footer ul").append(item);
});
