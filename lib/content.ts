export const APP_BASE_URL = "https://test-tube-phi.vercel.app";
export const LOGIN_URL = `${APP_BASE_URL}/login`;
export type L = readonly [en: string, hi: string];
const l = (en: string, hi: string): L => [en, hi];

export const t = {
  nav: [["showcase", l("Showcase", "झलक")], ["exams", l("Exams", "परीक्षाएँ")], ["features", l("Features", "खूबियाँ")], ["pricing", l("Pricing", "कीमत")]] as const,
  signIn: l("Sign in", "साइन इन"),
  badge: l("Built for every Indian government exam aspirant", "हर सरकारी परीक्षा के अभ्यर्थी के लिए"),
  h1: l("Practice like it’s exam day.", "अभ्यास ऐसा, जैसे आज ही परीक्षा हो।"),
  sub: l("Exam-pattern mock tests and clear score analysis in English and Hindi, on your phone. Start free. Pro from ₹5.", "आपके फ़ोन पर अंग्रेज़ी और हिंदी में परीक्षा-पैटर्न मॉक टेस्ट और स्कोर का साफ़ विश्लेषण। मुफ़्त शुरू करें। प्रो सिर्फ़ ₹5 से।"),
  start: l("Start free mock", "मुफ़्त मॉक शुरू करें"),
  install: l("Download Now", "अभी डाउनलोड करें"),
  visits: l("visits so far", "विज़िट अब तक"),
  showH: l("From choosing an exam to fixing weak topics", "परीक्षा चुनने से कमज़ोर टॉपिक सुधारने तक"),
  examH: l("Built to cover central and state government exams", "केंद्र और राज्य की सरकारी परीक्षाओं के लिए"),
  filters: [l("All", "सभी"), l("Live now", "अभी उपलब्ध"), l("Expanding next", "आगे आने वाली")],
  featH: l("More practice, less friction", "ज़्यादा अभ्यास, कम झंझट"),
  priceH: l("Start with ₹5, not a big bundle", "बड़े पैकेज से नहीं, ₹5 से शुरू करें"),
  faqH: l("Common questions", "अक्सर पूछे जाने वाले सवाल"),
  finalH: l("Your free mock for today is waiting.", "आज का आपका मुफ़्त मॉक तैयार है।"),
  finalSub: l("Sign in with Google in seconds. No credit card, no auto-renewal.", "गूगल से सेकंडों में साइन इन करें। कोई कार्ड नहीं, कोई ऑटो-रिन्यूअल नहीं।"),
  selected: l("Selected plan:", "चुना गया प्लान:"),
  launch: l("Launch TestTube", "TestTube खोलें"),
  sample: l("Screens show sample data", "स्क्रीन में नमूना डेटा है"),
};

export const steps: [L, L][] = [
  [l("Lock your exam", "अपनी परीक्षा चुनें"), l("Switch target exam any time. See today’s mocks left; the limit resets at midnight IST.", "कभी भी परीक्षा बदलें। आज के बचे मॉक देखें; सीमा रात 12 बजे (IST) रीसेट होती है।")],
  [l("Take a focused mock", "पूरे ध्यान से मॉक दें"), l("A sticky timer, one question and its options. No scrolling, no clutter.", "स्थिर टाइमर, एक प्रश्न और उसके विकल्प। न स्क्रॉल, न भटकाव।")],
  [l("Know what to study next", "जानें आगे क्या पढ़ना है"), l("Performance insight, section-wise performance, and question review with step-by-step solutions.", "परफ़ॉर्मेंस इनसाइट, सेक्शन-वार प्रदर्शन और चरण-दर-चरण हल के साथ प्रश्न समीक्षा।")],
];

export const liveExams: L[] = [l("SSC GD Constable", "SSC GD कांस्टेबल"), l("SSC MTS", "SSC MTS"), l("DSSSB Peon/MTS", "DSSSB चपरासी/MTS")];
export const nextExams: L[] = [l("Railways RRB", "रेलवे RRB"), l("Banking", "बैंकिंग"), l("Police", "पुलिस"), l("State Boards", "राज्य बोर्ड"), l("Teaching", "शिक्षक भर्ती")];

export const features: [L, L][] = [
  [l("5 mock tests a day", "रोज़ 5 मॉक टेस्ट"), l("Pro gives you five full mocks daily. Free users build the habit with one.", "प्रो में रोज़ पाँच पूरे मॉक। मुफ़्त में एक मॉक से आदत बनाएँ।")],
  [l("Performance insight", "परफ़ॉर्मेंस इनसाइट"), l("Instant score, accuracy percentage, and weak-topic highlights right after you submit.", "मॉक सबमिट करते ही तुरंत स्कोर, सटीकता प्रतिशत और कमज़ोर टॉपिक की पहचान।")],
  [l("Section-wise performance", "सेक्शन-वार परफ़ॉर्मेंस"), l("Clear breakdown across Maths, Reasoning, GK, and English/Hindi to spot strong and weak subjects.", "गणित, रीज़निंग, सामान्य ज्ञान और अंग्रेज़ी/हिंदी में अलग-अलग प्रदर्शन देखकर मज़बूत व कमज़ोर विषय जानें।")],
  [l("Question review with solutions", "हल सहित प्रश्न समीक्षा"), l("Revisit every attempted, skipped, and wrong question with clear step-by-step bilingual solutions.", "हर हल किए, छोड़े और गलत प्रश्न को अंग्रेज़ी व हिंदी में चरण-दर-चरण हल के साथ दोबारा देखें।")],
  [l("Truly bilingual", "सच में द्विभाषी"), l("One tap switches English and Hindi on every screen.", "हर स्क्रीन पर एक टैप में अंग्रेज़ी या हिंदी।")],
  [l("Real exam timer & pattern", "असली परीक्षा जैसा टाइमर और पैटर्न"), l("Sectional timers, negative marking, and bilingual toggle just like the real CBT.", "असली CBT जैसे सेक्शन टाइमर, नेगेटिव मार्किंग और भाषा बदलने का विकल्प।")],
  [l("₹5 instant top-up", "₹5 में तुरंत टॉप-अप"), l("Pro users who finish 5 mocks get 5 more for the same day.", "5 मॉक पूरे करने वाले प्रो यूज़र उसी दिन 5 और पाएँ।")],
  [l("Installs under 1 MB", "1 MB से कम में इंस्टॉल"), l("Full-screen app on Android, iPhone and desktop. No app store needed.", "Android, iPhone और डेस्कटॉप पर फ़ुल-स्क्रीन ऐप। ऐप स्टोर की ज़रूरत नहीं।")],
];

export const plans = [
  { name: l("Quick Try", "आज़माकर देखें"), price: 5, per: l("1 day", "1 दिन"), note: l("Try Pro before committing.", "लंबा प्लान लेने से पहले प्रो आज़माएँ।") },
  { name: l("Popular Monthly", "लोकप्रिय मासिक"), price: 51, per: l("30 days", "30 दिन"), note: l("For active exam-season preparation.", "परीक्षा के मौसम की तैयारी के लिए।") },
  { name: l("Best Value Yearly", "सबसे किफ़ायती सालाना"), price: 599, per: l("1 year", "1 साल"), note: l("For multiple exam cycles.", "कई परीक्षा चक्रों की तैयारी के लिए।") },
];
export const free = l("Free forever: 1 full-length mock a day and a basic score summary.", "हमेशा मुफ़्त: रोज़ 1 पूरा मॉक और साधारण स्कोर सारांश।");
export const topup = l("Pro Extra Mocks: +5 today for ₹5, valid till 12 AM IST.", "प्रो एक्स्ट्रा मॉक: ₹5 में आज 5 और, रात 12 बजे (IST) तक मान्य।");

const yes = l("Included", "शामिल"), no = l("Locked", "लॉक"), on = l("Unlocked", "अनलॉक");
export const compare: [L, L, L][] = [
  [l("Daily mocks", "रोज़ के मॉक"), l("1 / day", "1 / दिन"), l("5 / day (+5 for ₹5)", "5 / दिन (₹5 में +5)")],
  [l("Timed mocks (EN / HI)", "टाइमर वाले मॉक (EN / HI)"), yes, yes],
  [l("Score, accuracy, history", "स्कोर, सटीकता, इतिहास"), yes, yes],
  [l("Step-by-step solutions", "चरण-दर-चरण हल"), no, on],
  [l("Section and weak-topic analysis", "सेक्शन और कमज़ोर टॉपिक विश्लेषण"), no, on],
  [l("Progress comparison", "पिछले प्रयास से तुलना"), no, on],
  [l("Instant retry", "तुरंत दोबारा प्रयास"), no, on],
];

export const faqs: [L, L][] = [
  [
    l("Will Pro auto-renew or deduct money automatically?", "क्या प्रो प्लान अपने-आप रिन्यू होगा या पैसे कटेंगे?"),
    l("Never. Every Pro plan is a one-time payment. When your plan expires, your account simply returns to the Free tier with zero recurring charges.", "बिल्कुल नहीं। हर प्रो प्लान वन-टाइम पेमेंट है। प्लान खत्म होने पर आपका अकाउंट अपने-आप मुफ़्त प्लान पर लौट आता है, कोई अतिरिक्त शुल्क नहीं कटता।"),
  ],
  [
    l("Can I switch between English and Hindi during a mock?", "क्या मैं मॉक टेस्ट के बीच में अंग्रेज़ी और हिंदी बदल सकता हूँ?"),
    l("Yes. You can switch between English and Hindi at any time with one tap—on the dashboard, during a live test, and while reading solutions.", "हाँ। आप डैशबोर्ड, लाइव टेस्ट और हल पढ़ते समय कभी भी एक टैप में अंग्रेज़ी और हिंदी के बीच स्विच कर सकते हैं।"),
  ],
  [
    l("When does the daily mock limit reset?", "रोज़ के मॉक टेस्ट की सीमा कब रीसेट होती है?"),
    l("Daily limits reset every night at 12:00 AM IST. Free accounts get 1 full mock every day; Pro accounts get 5, with an optional +5 same-day top-up for ₹5.", "रोज़ की सीमा हर रात 12:00 बजे (IST) रीसेट होती है। मुफ़्त यूज़र को रोज़ 1 और प्रो यूज़र को 5 मॉक मिलते हैं, और ज़रूरत पड़ने पर ₹5 में उसी दिन 5 अतिरिक्त मॉक ले सकते हैं।"),
  ],
  [
    l("Do I need the Play Store to install TestTube?", "क्या TestTube इंस्टॉल करने के लिए Play Store ज़रूरी है?"),
    l("No. TestTube installs straight from Chrome or Safari in under 1 MB and opens full-screen on your home screen like a regular app.", "नहीं। TestTube सीधे Chrome या Safari से 1 MB से कम में इंस्टॉल हो जाता है और आपके होम स्क्रीन पर सामान्य ऐप की तरह फ़ुल-स्क्रीन खुलता है।"),
  ],
];

export const installSteps: { device: string; steps: L[] }[] = [
  { device: "Android", steps: [l("Open TestTube in Chrome.", "Chrome में TestTube खोलें।"), l("Tap the ⋮ menu.", "⋮ मेन्यू पर टैप करें।"), l("Choose “Install app” or “Add to Home screen”.", "“Install app” या “Add to Home screen” चुनें।")] },
  { device: "iPhone", steps: [l("Open TestTube in Safari.", "Safari में TestTube खोलें।"), l("Tap the Share button.", "Share बटन पर टैप करें।"), l("Choose “Add to Home Screen”, then “Add”.", "“Add to Home Screen” चुनें, फिर “Add”।")] },
  { device: "Desktop", steps: [l("Open TestTube in Chrome or Edge.", "Chrome या Edge में TestTube खोलें।"), l("Click the install icon in the address bar.", "एड्रेस बार में इंस्टॉल आइकन पर क्लिक करें।"), l("Confirm with “Install”.", "“Install” दबाकर पुष्टि करें।")] },
];