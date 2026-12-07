import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'he' | 'ar';
export const LANGS: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'he', short: 'עב', label: 'עברית' },
  { code: 'ar', short: 'ع', label: 'العربية' },
];

// ---------- shared, language-independent data ----------
export const CONTACT = {
  email: 'bee.creative.now100@gmail.com',
  phoneDisplay: '+972 (534) 75-8967',
  phoneTel: '+972534758967',
  whatsapp: 'https://wa.me/972534758967',
  instagram: 'https://www.instagram.com/bee_inspired100/',
  linkedin: 'https://www.linkedin.com/in/ausama-mfarij/',
  youtubeId: 'SZzBMDkryvU',
};

import portrait from './assets/img/portrait.webp';
import workspace from './assets/img/workspace.webp';
import farid from './assets/img/farid.webp';
import beyond from './assets/img/beyond.webp';
import banner from './assets/img/banner.webp';
import logo from './assets/img/logo.webp';
import video from './assets/img/video.webp';
import avatar1 from './assets/img/avatar1.webp';
import avatar2 from './assets/img/avatar2.webp';
import avatar3 from './assets/img/avatar3.webp';
import avatar4 from './assets/img/avatar4.webp';
import moon from './assets/img/moon.webp';
import p59 from './assets/img/p59.webp';
import lego from './assets/img/lego.webp';
import group from './assets/img/group.webp';

// Images were downloaded from ausamasalalha.framer.ai (see .github/workflows/fetch-assets.yml) and are bundled with the site.
export const IMG = {
  portrait, workspace, farid, beyond, banner, logo, video,
  avatars: [avatar1, avatar2, avatar3, avatar4],
  deco: { moon, p59, lego, group },
};
export const MARQUEE = [IMG.farid, IMG.beyond, IMG.banner, IMG.workspace, IMG.video];

export const STACK_NAMES = ['Adobe Suite', 'Figma', 'Canva', 'Base 44', 'Claude Code & n8n'];

export const PROJECT_MEDIA = [
  { image: IMG.farid, link: null as string | null },
  { image: IMG.beyond, link: 'https://beyon-d.org' },
];

// ---------- copy ----------
type Item = { name: string; desc: string };
export type Copy = {
  nav: { about: string; services: string; projects: string; contact: string };
  hero: { hi: string; tagline: string; roles: string[]; available: string };
  contactBtn: string;
  liveBtn: string;
  about: { heading: string; text: string; motto: string; stats: { value: string; label: string }[] };
  services: { heading: string; intro: string; items: { name: string; bullets: string[] }[] };
  projects: {
    heading: string;
    intro: string;
    meta: { client: string; year: string; industry: string; duration: string };
    items: { name: string; category: string; client: string; year: string; industry: string; duration: string; desc: string }[];
  };
  journey: { heading: string; intro: string; items: { role: string; org: string; years: string }[]; stackHeading: string; stackIntro: string; stack: string[] };
  process: { heading: string; intro: string; steps: Item[] };
  testimonials: { heading: string; intro: string; items: { quote: string; name: string; role: string }[]; videoLabel: string };
  contact: {
    hi: string; heading: string; intro: string;
    name: string; email: string; service: string; select: string; message: string; submit: string;
    callLabel: string; emailLabel: string; socialLabel: string; sentNote: string;
  };
  footer: { tagline: string; rights: string; createdBy: string; fullName: string };
};

const en: Copy = {
  nav: { about: 'About', services: 'Services', projects: 'Projects', contact: 'Contact' },
  hero: {
    hi: 'Hi, i’m Ausama',
    tagline: 'AI expert & founder turning AI into human potential',
    roles: ['AI Expert', 'Founder'],
    available: 'Available for work',
  },
  contactBtn: 'Contact Me',
  liveBtn: 'Live Project',
  about: {
    heading: 'About me',
    text: 'A tech entrepreneur, AI expert, and founder of Bee Inspired (PlanBee, elected1 & Family Flow) & Co-Founder of HRC Core, Ketabi AI & Nexus. I’ve spent over a decade building ventures, mentoring leaders, and helping organizations harness the real power of AI. From strategic consulting and AI workshops to branding and web design, I bring together creativity, technology, and human insight to turn bold ideas into measurable impact. If you’re ready to grow, innovate, and lead, you’re in the right place.',
    motto: 'Simplifying Complexity · Connecting People · Sparking Growth',
    stats: [
      { value: '180+', label: 'Businesses and organizations whose story we told and guided toward success' },
      { value: '50+', label: 'Focused campaigns, each one built to sharpen a message and create movement' },
      { value: '900+', label: 'Videos that turn a review into a story, and a memory into a legacy' },
    ],
  },
  services: {
    heading: 'Services',
    intro: 'As an AI expert and tech entrepreneur, I turn complex technology into clear, human-centered experiences: inspiring people, empowering businesses, and sparking real growth.',
    items: [
      { name: 'AI Lecturing & Workshops', bullets: ['Delivering live AI workshops for organizations & entrepreneurs', 'Teaching prompt engineering & hands-on use of tools like Google Gemini and Claude', 'Running keynote lectures on AI trends, innovation & the future of work', 'Customizing content per audience, beginner to advanced, in 3 languages'] },
      { name: 'Strategic Consulting (AI & Management)', bullets: ['Advising businesses on AI adoption strategy & digital transformation', 'Mapping workflows and identifying where AI creates the most impact', 'Building AI-native culture and upskilling teams from the inside out', 'Consulting on management structure, human capital & organizational growth'] },
      { name: 'Web Design & Development', bullets: ['Designing clean, modern websites from concept to launch', 'Building conversion-focused layouts that reflect your brand', 'Structuring content and UX for clarity, trust & results', 'Integrating AI tools and automations directly into the site'] },
      { name: 'Branding', bullets: ['Defining brand identity: name, voice, values & visual language', 'Designing logos, color systems & typography that stand out', 'Creating brand guidelines for consistent communication across platforms', 'Repositioning existing brands for a modern, competitive market'] },
    ],
  },
  projects: {
    heading: 'Projects',
    intro: 'These selected projects reflect my passion for blending strategy with creativity: solving real problems through thoughtful design and impactful storytelling.',
    meta: { client: 'Client', year: 'Year', industry: 'Industry', duration: 'Duration' },
    items: [
      {
        name: 'Farid El Atrache – 50th Anniversary Week', category: 'Branding', client: 'Beit Jann Local Council', year: '2024', industry: 'Culture / Music', duration: '6 weeks',
        desc: 'A full week of cultural events honoring 50 years since the passing of one of the Arab world’s greatest musicians, Farid El Atrache. From concept to execution, I led the creative direction, branding, PR, graphic design, video content, and full production infrastructure. Covered by leading Israeli media across TV, radio, and digital press, with widespread organic reach across Egypt and the Arab world.',
      },
      {
        name: 'beyon-d Innovations', category: 'Web Design', client: 'beyon-d Innovations', year: '2026', industry: 'Tech / Innovation', duration: '4 weeks',
        desc: 'beyon-d is a leading innovation hub empowering Druze and Circassian entrepreneurs to break into global tech. I designed and built the entire website, beyon-d.org, from scratch: architecture, UX/UI, copy structure, visual identity, and all digital assets, creating a platform that bridges a vibrant community with the world’s top tech ecosystem.',
      },
    ],
  },
  journey: {
    heading: 'My journey',
    intro: 'From founding ventures to shaping AI strategy, my path has been driven by a relentless passion for turning complex technology into human impact.',
    items: [
      { role: 'Head of HC & Community', org: 'beyon-d Innovations', years: '2026 – Present' },
      { role: 'Co-Founder & MMGR', org: 'Ketabi AI & abali aqaba', years: '2026 – Present' },
      { role: 'Co-Founder & CEO', org: 'Bee Inspired & Nexus', years: '2025 – Present' },
      { role: 'Co-Founder & MMGR', org: 'HRC Core', years: '2019 – Present' },
    ],
    stackHeading: 'Tech stack',
    stackIntro: 'Every tool in my stack is chosen to simplify complexity, accelerate creativity, and deliver real results.',
    stack: [
      'Photoshop, Illustrator, Premiere and After Effects: my creative engine for design, branding, video and visual storytelling.',
      'UI/UX design: wireframing, prototyping, and clean, user-centered interfaces from concept to handoff.',
      'Fast, polished content for social media, presentations and marketing materials.',
      'Full-stack apps and internal tools built with AI, turning ideas into working systems without friction.',
      'Custom applications built with Claude Code, connected and automated with n8n so businesses run smarter.',
    ],
  },
  process: {
    heading: 'Process',
    intro: 'From vision to impact, with AI and strategy.',
    steps: [
      { name: 'Discover & Diagnose', desc: 'I start by understanding your business, goals, and audience deeply, mapping challenges and opportunities into a clear strategic roadmap before a single pixel or line of code is created.' },
      { name: 'Strategy & Concept', desc: 'Using AI-powered insights and creative thinking, I develop the concept, from brand direction to UX wireframes, so every decision is grounded in purpose.' },
      { name: 'Build & Design', desc: 'Whether it’s a website, brand identity, app, or automation, I design and develop with precision, using the right tools for professional, impactful results.' },
      { name: 'Review & Refine', desc: 'Collaboration is at the heart of everything I do. I present the work, gather your feedback, and refine until it truly reflects your goals.' },
      { name: 'Launch & Grow', desc: 'We launch, and I don’t disappear after delivery. I keep guiding you with AI-driven strategies to scale, automate, and keep growing.' },
    ],
  },
  testimonials: {
    heading: 'Clients say',
    intro: 'Their trust and satisfaction motivate me to keep delivering work that makes an impact.',
    items: [
      { quote: 'Ausama helped me build the entire content strategy and marketing plan for my business. His deep knowledge, sharp eye, and hands-on approach made all the difference. Every business owner in this space needs to learn from this man.', name: 'Firas Yousef', role: 'Founder, Get Fit' },
      { quote: 'I wanted to find someone who truly gets it, all of it. Ausama delivers at the highest level across branding, design, consulting, and content. The personal connection and authenticity make every result feel unique.', name: 'Hamze Ganem', role: 'Founder' },
      { quote: 'Thank you for the professionalism, the personal touch, and the deep belief in what I do. I recommend Ausama to every business owner who wants to grow. The knowledge, tools, and energy he brings are unmatched.', name: 'Rachel Morad', role: 'Founder, Rachel Ceramics Studio' },
      { quote: 'I recommend Ausama without hesitation. He helped me find creative solutions, build stunning presentations, and take my business one step forward. A great mind, a great human.', name: 'Ashraf Halabi', role: 'Founder, Sports Figure' },
    ],
    videoLabel: 'Watch',
  },
  contact: {
    hi: 'Hi', heading: 'Let’s work together',
    intro: 'Whether you need a workshop, a strategy session, a brand, or a website, I’m here to simplify the complex, connect the dots, and spark real growth.',
    name: 'Name', email: 'Email', service: 'Service needed', select: 'Select…', message: 'What can I help you with?', submit: 'Submit',
    callLabel: 'Call today', emailLabel: 'Email', socialLabel: 'Social', sentNote: 'Your email app will open with the message ready to send.',
  },
  footer: { tagline: 'Turning AI into human potential', rights: '© 2026. All rights reserved by Bee Inspired', createdBy: 'Created by Bee Inspired', fullName: 'Ausama Salalha' },
};

const he: Copy = {
  nav: { about: 'אודות', services: 'שירותים', projects: 'פרויקטים', contact: 'צור קשר' },
  hero: {
    hi: 'היי, אני אוסאמה',
    tagline: 'מומחה AI ויזם שהופך בינה מלאכותית לפוטנציאל אנושי',
    roles: ['מומחה AI', 'מייסד'],
    available: 'פנוי לעבודה',
  },
  contactBtn: 'דברו איתי',
  liveBtn: 'לאתר החי',
  about: {
    heading: 'קצת עליי',
    text: 'יזם טכנולוגי, מומחה AI ומייסד Bee Inspired (PlanBee, elected1 ו־Family Flow), ושותף מייסד ב־HRC Core, Ketabi AI ו־Nexus. כבר יותר מעשור אני בונה מיזמים, מלווה מנהלים ועוזר לארגונים לרתום את הכוח האמיתי של הבינה המלאכותית. מייעוץ אסטרטגי וסדנאות AI ועד מיתוג ועיצוב אתרים, אני מחבר בין יצירתיות, טכנולוגיה והבנה אנושית כדי להפוך רעיונות נועזים להשפעה מדידה. אם אתם מוכנים לצמוח, לחדש ולהוביל, הגעתם למקום הנכון.',
    motto: 'מפשט את המורכב · מחבר בין אנשים · מצית צמיחה',
    stats: [
      { value: '180+', label: 'עסקים וארגונים שסיפרנו את הסיפור שלהם וליווינו להצלחה' },
      { value: '50+', label: 'קמפיינים ממוקדים, כל אחד נבנה כדי לחדד מסר וליצור תנועה' },
      { value: '900+', label: 'סרטונים שהופכים ביקורת לסיפור, וזיכרון למורשת' },
    ],
  },
  services: {
    heading: 'שירותים',
    intro: 'כמומחה AI ויזם טכנולוגי, אני הופך טכנולוגיה מורכבת לחוויות ברורות שבמרכזן האדם: מעורר השראה באנשים, מעצים עסקים ומצית צמיחה אמיתית.',
    items: [
      { name: 'הרצאות וסדנאות AI', bullets: ['סדנאות AI חיות לארגונים וליזמים', 'הוראת הנדסת פרומפטים ועבודה מעשית עם כלים כמו Google Gemini ו־Claude', 'הרצאות מפתח על מגמות AI, חדשנות ועתיד העבודה', 'התאמת התוכן לכל קהל, ממתחילים ועד מתקדמים, ב־3 שפות'] },
      { name: 'ייעוץ אסטרטגי (AI וניהול)', bullets: ['ליווי עסקים באסטרטגיית הטמעת AI ובטרנספורמציה דיגיטלית', 'מיפוי תהליכי עבודה וזיהוי המקומות שבהם AI מייצר את ההשפעה הגדולה ביותר', 'בניית תרבות AI-native והכשרת צוותים מבפנים', 'ייעוץ למבנה ניהולי, הון אנושי וצמיחה ארגונית'] },
      { name: 'עיצוב ופיתוח אתרים', bullets: ['עיצוב אתרים נקיים ומודרניים מהרעיון ועד ההשקה', 'בניית עמודים ממוקדי המרה שמשקפים את המותג שלכם', 'בניית תוכן וחוויית משתמש לבהירות, אמון ותוצאות', 'שילוב כלי AI ואוטומציות ישירות באתר'] },
      { name: 'מיתוג', bullets: ['הגדרת זהות מותג: שם, קול, ערכים ושפה חזותית', 'עיצוב לוגו, מערכות צבע וטיפוגרפיה שבולטים', 'כתיבת ספר מותג לתקשורת עקבית בכל הפלטפורמות', 'מיצוב מחדש של מותגים קיימים לשוק מודרני ותחרותי'] },
    ],
  },
  projects: {
    heading: 'פרויקטים',
    intro: 'פרויקטים נבחרים שמשקפים את התשוקה שלי לשלב אסטרטגיה עם יצירתיות: פתרון בעיות אמיתיות דרך עיצוב מחושב וסיפור שמשאיר רושם.',
    meta: { client: 'לקוח', year: 'שנה', industry: 'תחום', duration: 'משך' },
    items: [
      {
        name: 'פריד אל־אטרש – שבוע 50 שנה', category: 'מיתוג', client: 'המועצה המקומית בית ג’ן', year: '2024', industry: 'תרבות / מוזיקה', duration: '6 שבועות',
        desc: 'שבוע שלם של אירועי תרבות לציון 50 שנה למותו של אחד המוזיקאים הגדולים של העולם הערבי, פריד אל־אטרש. מהרעיון ועד הביצוע הובלתי את הקריאייטיב, המיתוג, יחסי הציבור, העיצוב הגרפי, תוכן הווידאו ואת כל תשתית ההפקה. האירוע סוקר בכלי התקשורת המובילים בישראל בטלוויזיה, ברדיו ובדיגיטל, וזכה לחשיפה אורגנית רחבה במצרים ובעולם הערבי.',
      },
      {
        name: 'beyon-d Innovations', category: 'עיצוב אתרים', client: 'beyon-d Innovations', year: '2026', industry: 'טכנולוגיה / חדשנות', duration: '4 שבועות',
        desc: 'beyon-d הוא האב חדשנות מוביל שמעצים יזמים דרוזים וצ’רקסים לפרוץ לעולם ההייטק הגלובלי. עיצבתי ובניתי את כל האתר, beyon-d.org, מאפס: ארכיטקטורה, UX/UI, מבנה התוכן, זהות חזותית וכל הנכסים הדיגיטליים, ויצרתי פלטפורמה שמחברת קהילה תוססת עם אקוסיסטם הטכנולוגיה המוביל בעולם.',
      },
    ],
  },
  journey: {
    heading: 'המסע שלי',
    intro: 'מהקמת מיזמים ועד עיצוב אסטרטגיית AI, את הדרך שלי מניעה תשוקה בלתי נגמרת להפוך טכנולוגיה מורכבת להשפעה אנושית.',
    items: [
      { role: 'ראש תחום הון אנושי וקהילה', org: 'beyon-d Innovations', years: '2026 – היום' },
      { role: 'שותף מייסד ומנכ”ל משותף', org: 'Ketabi AI & abali aqaba', years: '2026 – היום' },
      { role: 'שותף מייסד ומנכ”ל', org: 'Bee Inspired & Nexus', years: '2025 – היום' },
      { role: 'שותף מייסד ומנכ”ל משותף', org: 'HRC Core', years: '2019 – היום' },
    ],
    stackHeading: 'הכלים שלי',
    stackIntro: 'כל כלי בארגז שלי נבחר כדי לפשט את המורכב, להאיץ יצירתיות ולהביא תוצאות אמיתיות.',
    stack: [
      'Photoshop, Illustrator, Premiere ו־After Effects: המנוע היצירתי שלי לעיצוב, מיתוג, וידאו וסיפור חזותי.',
      'עיצוב UI/UX: וויירפריימים, פרוטוטייפים וממשקים נקיים שבמרכזם המשתמש, מהרעיון ועד המסירה.',
      'תוכן מהיר ומלוטש לרשתות חברתיות, מצגות וחומרי שיווק.',
      'אפליקציות פול־סטאק וכלים פנימיים שנבנים עם AI, מרעיון למערכת עובדת בלי חיכוך.',
      'אפליקציות מותאמות שנבנות עם Claude Code, ומחוברות ומאוטמטות עם n8n כדי שעסקים יעבדו חכם יותר.',
    ],
  },
  process: {
    heading: 'התהליך',
    intro: 'מחזון להשפעה, עם AI ואסטרטגיה.',
    steps: [
      { name: 'גילוי ואבחון', desc: 'אני מתחיל בהבנה עמוקה של העסק, המטרות והקהל שלכם, ממפה אתגרים והזדמנויות ובונה מפת דרכים אסטרטגית ברורה עוד לפני הפיקסל או שורת הקוד הראשונים.' },
      { name: 'אסטרטגיה וקונספט', desc: 'בעזרת תובנות מבוססות AI וחשיבה יצירתית אני מפתח את הקונספט, מכיוון המותג ועד הוויירפריימים, כך שכל החלטה נשענת על מטרה.' },
      { name: 'בנייה ועיצוב', desc: 'אתר, זהות מותג, אפליקציה או אוטומציה: אני מעצב ומפתח בדיוק, עם הכלים הנכונים, לתוצאות מקצועיות ומשפיעות.' },
      { name: 'בקרה ושיפור', desc: 'שיתוף פעולה הוא הלב של כל מה שאני עושה. אני מציג את העבודה, אוסף משוב ומשפר עד שהתוצאה משקפת באמת את המטרות שלכם.' },
      { name: 'השקה וצמיחה', desc: 'אנחנו משיקים, ואני לא נעלם אחרי המסירה. אני ממשיך ללוות אתכם באסטרטגיות מבוססות AI כדי לגדול, לאטמט ולהמשיך לצמוח.' },
    ],
  },
  testimonials: {
    heading: 'לקוחות מספרים',
    intro: 'האמון והשביעות רצון של הלקוחות שלי הם מה שמניע אותי להמשיך ולייצר עבודה שמשאירה חותם.',
    items: [
      { quote: 'אוסאמה עזר לי לבנות את כל אסטרטגיית התוכן ותוכנית השיווק של העסק. הידע העמוק, העין החדה והגישה המעשית שלו עשו את כל ההבדל. כל בעל עסק בתחום צריך ללמוד מהאיש הזה.', name: 'פראס יוסף', role: 'מייסד, Get Fit' },
      { quote: 'חיפשתי מישהו שבאמת מבין, את הכול. אוסאמה מספק ברמה הגבוהה ביותר במיתוג, בעיצוב, בייעוץ ובתוכן. הקשר האישי והאותנטיות הופכים כל תוצאה לייחודית.', name: 'חמזה גאנם', role: 'מייסד' },
      { quote: 'תודה על המקצועיות, על המגע האישי ועל האמונה העמוקה במה שאני עושה. אני ממליצה על אוסאמה לכל בעל עסק שרוצה לצמוח. הידע, הכלים והאנרגיה שהוא מביא אין להם תחליף.', name: 'רחל מורד', role: 'מייסדת, Rachel Ceramics Studio' },
      { quote: 'אני ממליץ על אוסאמה בלי היסוס. הוא עזר לי למצוא פתרונות יצירתיים, לבנות מצגות מרהיבות ולקדם את העסק שלי צעד קדימה. מוח גדול, בן אדם גדול.', name: 'אשרף חלבי', role: 'מייסד, Sports Figure' },
    ],
    videoLabel: 'צפו',
  },
  contact: {
    hi: 'היי', heading: 'בואו נעבוד יחד',
    intro: 'סדנה, פגישת אסטרטגיה, מותג או אתר: אני כאן כדי לפשט את המורכב, לחבר את הנקודות ולהצית צמיחה אמיתית.',
    name: 'שם', email: 'אימייל', service: 'השירות שאתם צריכים', select: 'בחרו…', message: 'במה אוכל לעזור?', submit: 'שליחה',
    callLabel: 'התקשרו', emailLabel: 'אימייל', socialLabel: 'רשתות', sentNote: 'אפליקציית המייל תיפתח עם ההודעה מוכנה לשליחה.',
  },
  footer: { tagline: 'הופך בינה מלאכותית לפוטנציאל אנושי', rights: '© 2026. כל הזכויות שמורות ל־Bee Inspired', createdBy: 'נוצר על ידי Bee Inspired', fullName: 'אוסאמה סלאלחה' },
};

const ar: Copy = {
  nav: { about: 'عنّي', services: 'الخدمات', projects: 'المشاريع', contact: 'تواصل' },
  hero: {
    hi: 'أهلاً، أنا أسامة',
    tagline: 'خبير ذكاء اصطناعي ومؤسّس يحوّل الذكاء الاصطناعي إلى طاقة إنسانية',
    roles: ['خبير ذكاء اصطناعي', 'مؤسّس'],
    available: 'متاح للعمل',
  },
  contactBtn: 'تواصل معي',
  liveBtn: 'الموقع المباشر',
  about: {
    heading: 'نبذة عنّي',
    text: 'رائد أعمال تقني وخبير في الذكاء الاصطناعي، مؤسّس Bee Inspired (PlanBee و elected1 و Family Flow) وشريك مؤسّس في HRC Core و Ketabi AI و Nexus. أمضيت أكثر من عقد في بناء المشاريع وإرشاد القادة ومساعدة المؤسسات على تسخير القوة الحقيقية للذكاء الاصطناعي. من الاستشارات الاستراتيجية وورشات الذكاء الاصطناعي إلى بناء الهوية وتصميم المواقع، أجمع بين الإبداع والتكنولوجيا والفهم الإنساني لتحويل الأفكار الجريئة إلى أثر ملموس. إن كنت مستعداً للنمو والابتكار والقيادة، فأنت في المكان الصحيح.',
    motto: 'تبسيط المعقّد · ربط الناس · إشعال النمو',
    stats: [
      { value: '+180', label: 'شركة ومؤسسة روينا قصتها ورافقناها نحو النجاح' },
      { value: '+50', label: 'حملة مركّزة، كل واحدة بُنيت لتصقل رسالة وتصنع حراكاً' },
      { value: '+900', label: 'فيديو يحوّل التقييم إلى قصة، والذكرى إلى إرث' },
    ],
  },
  services: {
    heading: 'الخدمات',
    intro: 'كخبير في الذكاء الاصطناعي ورائد أعمال تقني، أحوّل التكنولوجيا المعقّدة إلى تجارب واضحة محورها الإنسان: ألهم الناس، وأمكّن الأعمال، وأشعل نمواً حقيقياً.',
    items: [
      { name: 'محاضرات وورشات ذكاء اصطناعي', bullets: ['ورشات ذكاء اصطناعي حيّة للمؤسسات ورواد الأعمال', 'تعليم هندسة الأوامر والاستخدام العملي لأدوات مثل Google Gemini و Claude', 'محاضرات رئيسية عن توجهات الذكاء الاصطناعي والابتكار ومستقبل العمل', 'محتوى مخصّص لكل جمهور، من المبتدئ إلى المتقدّم، بثلاث لغات'] },
      { name: 'استشارات استراتيجية (ذكاء اصطناعي وإدارة)', bullets: ['مرافقة الشركات في استراتيجية تبنّي الذكاء الاصطناعي والتحوّل الرقمي', 'رسم مسارات العمل وتحديد أين يصنع الذكاء الاصطناعي الأثر الأكبر', 'بناء ثقافة قائمة على الذكاء الاصطناعي وتأهيل الفرق من الداخل', 'استشارات في الهيكل الإداري ورأس المال البشري والنمو المؤسسي'] },
      { name: 'تصميم وتطوير المواقع', bullets: ['تصميم مواقع نظيفة وعصرية من الفكرة حتى الإطلاق', 'بناء صفحات تركّز على التحويل وتعكس علامتك التجارية', 'هيكلة المحتوى وتجربة المستخدم من أجل الوضوح والثقة والنتائج', 'دمج أدوات الذكاء الاصطناعي والأتمتة مباشرة في الموقع'] },
      { name: 'بناء الهوية', bullets: ['تحديد هوية العلامة: الاسم والصوت والقيم واللغة البصرية', 'تصميم شعارات وأنظمة ألوان وخطوط لافتة', 'إعداد دليل هوية لتواصل متّسق عبر كل المنصات', 'إعادة تموضع العلامات القائمة لسوق عصري وتنافسي'] },
    ],
  },
  projects: {
    heading: 'المشاريع',
    intro: 'مشاريع مختارة تعكس شغفي بالمزج بين الاستراتيجية والإبداع: حلّ مشكلات حقيقية عبر تصميم مدروس وسرد مؤثّر.',
    meta: { client: 'العميل', year: 'السنة', industry: 'المجال', duration: 'المدة' },
    items: [
      {
        name: 'فريد الأطرش – أسبوع الذكرى الخمسين', category: 'بناء الهوية', client: 'مجلس بيت جن المحلي', year: '2024', industry: 'ثقافة / موسيقى', duration: '6 أسابيع',
        desc: 'أسبوع كامل من الفعاليات الثقافية إحياءً للذكرى الخمسين لرحيل أحد أعظم موسيقيي العالم العربي، فريد الأطرش. من الفكرة حتى التنفيذ قدت الإدارة الإبداعية وبناء الهوية والعلاقات العامة والتصميم الغرافيكي ومحتوى الفيديو والبنية الإنتاجية كاملة. غطّته أبرز وسائل الإعلام الإسرائيلية في التلفزيون والإذاعة والصحافة الرقمية، وحظي بانتشار عضوي واسع في مصر والعالم العربي.',
      },
      {
        name: 'beyon-d Innovations', category: 'تصميم المواقع', client: 'beyon-d Innovations', year: '2026', industry: 'تكنولوجيا / ابتكار', duration: '4 أسابيع',
        desc: 'beyon-d مركز ابتكار رائد يمكّن رواد الأعمال الدروز والشركس من اقتحام عالم التكنولوجيا العالمي. صمّمت وبنيت الموقع بالكامل، beyon-d.org، من الصفر: البنية وتجربة وواجهة المستخدم وهيكلة المحتوى والهوية البصرية وكل الأصول الرقمية، لأبني منصة تصل مجتمعاً نابضاً بأهم منظومات التكنولوجيا في العالم.',
      },
    ],
  },
  journey: {
    heading: 'مسيرتي',
    intro: 'من تأسيس المشاريع إلى صياغة استراتيجيات الذكاء الاصطناعي، يقود مسيرتي شغف لا يهدأ بتحويل التكنولوجيا المعقّدة إلى أثر إنساني.',
    items: [
      { role: 'رئيس رأس المال البشري والمجتمع', org: 'beyon-d Innovations', years: '2026 – حتى اليوم' },
      { role: 'شريك مؤسّس ومدير عام مشارك', org: 'Ketabi AI & abali aqaba', years: '2026 – حتى اليوم' },
      { role: 'شريك مؤسّس ومدير تنفيذي', org: 'Bee Inspired & Nexus', years: '2025 – حتى اليوم' },
      { role: 'شريك مؤسّس ومدير عام مشارك', org: 'HRC Core', years: '2019 – حتى اليوم' },
    ],
    stackHeading: 'أدواتي',
    stackIntro: 'كل أداة في عُدّتي مختارة لتبسيط المعقّد وتسريع الإبداع وتحقيق نتائج حقيقية.',
    stack: [
      'Photoshop و Illustrator و Premiere و After Effects: محرّكي الإبداعي للتصميم والهوية والفيديو والسرد البصري.',
      'تصميم UI/UX: مخططات ونماذج أولية وواجهات نظيفة محورها المستخدم، من الفكرة حتى التسليم.',
      'محتوى سريع ومصقول لوسائل التواصل والعروض التقديمية والمواد التسويقية.',
      'تطبيقات متكاملة وأدوات داخلية تُبنى بالذكاء الاصطناعي، من الفكرة إلى نظام يعمل دون عوائق.',
      'تطبيقات مخصّصة أبنيها بـ Claude Code وأربطها وأؤتمتها بـ n8n لتعمل الأعمال بذكاء أكبر.',
    ],
  },
  process: {
    heading: 'طريقة العمل',
    intro: 'من الرؤية إلى الأثر، بالذكاء الاصطناعي والاستراتيجية.',
    steps: [
      { name: 'الاكتشاف والتشخيص', desc: 'أبدأ بفهم عميق لعملك وأهدافك وجمهورك، وأرسم التحديات والفرص في خارطة طريق استراتيجية واضحة قبل أول بكسل أو سطر برمجي.' },
      { name: 'الاستراتيجية والمفهوم', desc: 'بالاستعانة برؤى الذكاء الاصطناعي والتفكير الإبداعي أطوّر المفهوم، من توجّه الهوية حتى مخططات تجربة المستخدم، ليستند كل قرار إلى هدف.' },
      { name: 'البناء والتصميم', desc: 'موقعاً كان أو هوية أو تطبيقاً أو أتمتة، أصمّم وأطوّر بدقة وبالأدوات الصحيحة لنتائج احترافية ومؤثّرة.' },
      { name: 'المراجعة والتحسين', desc: 'التعاون في قلب كل ما أفعله. أعرض العمل وأجمع ملاحظاتك وأحسّن حتى يعكس أهدافك فعلاً.' },
      { name: 'الإطلاق والنمو', desc: 'نُطلق، ولا أختفي بعد التسليم. أواصل مرافقتك باستراتيجيات قائمة على الذكاء الاصطناعي لتتوسّع وتؤتمت وتستمر في النمو.' },
    ],
  },
  testimonials: {
    heading: 'آراء العملاء',
    intro: 'ثقة عملائي ورضاهم هما ما يدفعني لمواصلة تقديم عمل يترك أثراً.',
    items: [
      { quote: 'ساعدني أسامة في بناء استراتيجية المحتوى وخطة التسويق لعملي بالكامل. معرفته العميقة وعينه الحادّة وأسلوبه العملي صنعت الفرق كله. كل صاحب عمل في هذا المجال يحتاج أن يتعلّم من هذا الرجل.', name: 'فراس يوسف', role: 'مؤسّس، Get Fit' },
      { quote: 'أردت أن أجد شخصاً يفهم فعلاً، يفهم كل شيء. أسامة يقدّم بأعلى مستوى في الهوية والتصميم والاستشارات والمحتوى. العلاقة الشخصية والأصالة تجعل كل نتيجة فريدة.', name: 'حمزة غانم', role: 'مؤسّس' },
      { quote: 'شكراً على الاحترافية واللمسة الشخصية والإيمان العميق بما أفعله. أوصي بأسامة لكل صاحب عمل يريد أن ينمو. المعرفة والأدوات والطاقة التي يجلبها لا مثيل لها.', name: 'راحيل مراد', role: 'مؤسّسة، Rachel Ceramics Studio' },
      { quote: 'أوصي بأسامة دون تردّد. ساعدني في إيجاد حلول إبداعية وبناء عروض مذهلة ودفع عملي خطوة إلى الأمام. عقل عظيم وإنسان عظيم.', name: 'أشرف حلبي', role: 'مؤسّس، Sports Figure' },
    ],
    videoLabel: 'شاهد',
  },
  contact: {
    hi: 'أهلاً', heading: 'لنعمل معاً',
    intro: 'ورشة عمل أو جلسة استراتيجية أو هوية أو موقع: أنا هنا لأبسّط المعقّد وأربط النقاط وأشعل نمواً حقيقياً.',
    name: 'الاسم', email: 'البريد الإلكتروني', service: 'الخدمة المطلوبة', select: 'اختر…', message: 'كيف يمكنني مساعدتك؟', submit: 'إرسال',
    callLabel: 'اتصل الآن', emailLabel: 'البريد', socialLabel: 'التواصل', sentNote: 'سيفتح تطبيق البريد والرسالة جاهزة للإرسال.',
  },
  footer: { tagline: 'نحوّل الذكاء الاصطناعي إلى طاقة إنسانية', rights: '© 2026. جميع الحقوق محفوظة لـ Bee Inspired', createdBy: 'من تصميم Bee Inspired', fullName: 'أسامة سلالحة' },
};

export const COPY: Record<Lang, Copy> = { en, he, ar };

// ---------- context ----------
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Copy; rtl: boolean };
const LangCtx = createContext<Ctx | null>(null);

function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'he' || q === 'ar') return q;
  try {
    const s = localStorage.getItem('lang');
    if (s === 'en' || s === 'he' || s === 'ar') return s;
  } catch { /* storage may be blocked */ }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const rtl = lang !== 'en';
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    const f = COPY[lang].footer;
    document.title = `${f.fullName} -- ${COPY[lang].hero.roles.join(' & ')}`;
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
  }, [lang, rtl]);
  return <LangCtx.Provider value={{ lang, setLang, t: COPY[lang], rtl }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error('useLang outside provider');
  return c;
}
