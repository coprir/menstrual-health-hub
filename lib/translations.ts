export type Lang = "en" | "sw";

export const t: Record<string, { en: string; sw: string }> = {
  // Nav
  home: { en: "Home", sw: "Nyumbani" },
  learn: { en: "Learn", sw: "Jifunze" },
  products: { en: "Products", sw: "Bidhaa" },
  community: { en: "Community", sw: "Jamii" },
  schools: { en: "Schools & Orgs", sw: "Shule na Mashirika" },
  directory: { en: "Find Support", sw: "Pata Msaada" },
  emergency: { en: "Emergency", sw: "Dharura" },
  tracker: { en: "Tracker", sw: "Fuatilia" },
  chat: { en: "Ask AI", sw: "Uliza AI" },
  getInvolved: { en: "Get Involved", sw: "Jiunge Nasi" },

  // Hero
  heroTitle: { en: "Knowledge. Dignity. Support. Period.", sw: "Maarifa. Heshima. Msaada. Hedhi." },
  heroSub: {
    en: "Kenya's trusted digital home for menstrual health education, honest answers, and real support — for every girl, woman, school and community.",
    sw: "Makao ya kidijitali ya Kenya yanayoaminika kwa elimu ya afya ya hedhi, majibu ya kweli, na msaada halisi — kwa kila msichana, mwanamke, shule na jamii.",
  },
  ctaLearn: { en: "Learn About Your Cycle", sw: "Jifunze Kuhusu Mzunguko Wako" },
  ctaAsk: { en: "Ask Anonymous Questions", sw: "Uliza Maswali Bila Jina" },
  ctaSupport: { en: "Find Support Services", sw: "Tafuta Huduma za Msaada" },
  ctaSchools: { en: "For Schools & Organizations", sw: "Kwa Shule na Mashirika" },

  // Common
  readMore: { en: "Read more", sw: "Soma zaidi" },
  medicallyReviewed: { en: "Medically reviewed", sw: "Imekaguliwa kitabibu" },
  verified: { en: "Verified", sw: "Imethibitishwa" },
  darkMode: { en: "Dark mode", sw: "Hali ya giza" },
  language: { en: "Kiswahili", sw: "English" },
  accessibility: { en: "Accessibility", sw: "Ufikivu" },
  search: { en: "Search", sw: "Tafuta" },
  allCounties: { en: "All counties", sw: "Kaunti zote" },
  free: { en: "Free", sw: "Bure" },
  paid: { en: "Paid", sw: "Kwa malipo" },
  upvote: { en: "Helpful", sw: "Inasaidia" },
  askQuestion: { en: "Ask a question", sw: "Uliza swali" },
  send: { en: "Send", sw: "Tuma" },
  demoNote: {
    en: "Demo mode — sample data shown. No account or internet data needed.",
    sw: "Hali ya majaribio — data ya mfano imeonyeshwa. Hakuna akaunti inayohitajika.",
  },
};

export function tr(key: string, lang: Lang): string {
  return t[key]?.[lang] ?? t[key]?.en ?? key;
}
