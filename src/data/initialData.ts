import { NewsArticle, Category, BreakingNews, VideoNews, PhotoStory, AdConfiguration, AdsterraScripts, SiteSettings, SiteThemeId, OpinionPoll } from '../types';

export const DEFAULT_LOGO_URL = '/assets/aistudio/file_00000000e5d8920b8dc7920d0fe4ba7a_f4ce80f1.png';

export const SITE_THEMES: Array<{
  id: SiteThemeId;
  name: string;
  description: string;
  primaryHex: string;
  secondaryHex: string;
  themeColor: string;
}> = [
  {
    id: 'classic-red',
    name: 'ক্লাসিক লাল',
    description: 'ঐতিহ্যবাহী সংবাদপত্রের লাল থিম',
    primaryHex: '#b91c1c',
    secondaryHex: '#dc2626',
    themeColor: '#b91c1c'
  },
  {
    id: 'bangla-green',
    name: 'সবুজ বাংলা',
    description: 'সতেজ গাঢ় সবুজ ও সাদা পোর্টাল লুক',
    primaryHex: '#047857',
    secondaryHex: '#059669',
    themeColor: '#047857'
  },
  {
    id: 'royal-blue',
    name: 'রয়্যাল ব্লু',
    description: 'আধুনিক টিভি নিউজের নীল থিম',
    primaryHex: '#1d4ed8',
    secondaryHex: '#2563eb',
    themeColor: '#1d4ed8'
  },
  {
    id: 'editorial-gold',
    name: 'এডিটোরিয়াল গোল্ড',
    description: 'প্রিমিয়াম অ্যাম্বার ও সোনালি প্রেস লুক',
    primaryHex: '#b45309',
    secondaryHex: '#d97706',
    themeColor: '#b45309'
  }
];

export const SAKHIPUR_UNIONS = [
  'কাকড়াজান',
  'বহেড়াতৈল',
  'গজারিয়া',
  'যাদবপুর',
  'হাতীবান্ধা',
  'কালিয়া',
  'দাড়িয়াপুর',
  'বহুরিয়া',
  'হতেয়া রাজাবাড়ী',
  'বড়চওনা'
];

export const SAKHIPUR_UNION_LABELS = [
  'সখিপুর পৌরসভা',
  ...SAKHIPUR_UNIONS.map((name) => `${name} ইউনিয়ন`)
];

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'all', name: 'হোম', nameEn: 'Home', slug: 'home', order: 1 },
  { id: 'sakhipur', name: 'সখিপুর সংবাদ', nameEn: 'Sakhipur', slug: 'sakhipur', order: 2, subcategories: ['পৌরসভা', ...SAKHIPUR_UNIONS] },
  { id: 'national', name: 'জাতীয়', nameEn: 'National', slug: 'national', order: 3 },
  { id: 'politics', name: 'রাজনীতি', nameEn: 'Politics', slug: 'politics', order: 4 },
  { id: 'local', name: 'স্থানীয় সংবাদ', nameEn: 'Local', slug: 'local', order: 5 },
  { id: 'agriculture', name: 'কৃষি ও প্রকৃতি', nameEn: 'Agriculture', slug: 'agriculture', order: 6 },
  { id: 'sports', name: 'খেলাধুলা', nameEn: 'Sports', slug: 'sports', order: 7 },
  { id: 'economy', name: 'অর্থনীতি', nameEn: 'Economy', slug: 'economy', order: 8 },
  { id: 'international', name: 'আন্তর্জাতিক', nameEn: 'International', slug: 'international', order: 9 },
  { id: 'technology', name: 'প্রযুক্তি', nameEn: 'Technology', slug: 'technology', order: 10 },
  { id: 'education', name: 'শিক্ষা', nameEn: 'Education', slug: 'education', order: 11 },
  { id: 'health', name: 'স্বাস্থ্য', nameEn: 'Health', slug: 'health', order: 12 },
  { id: 'entertainment', name: 'বিনোদন', nameEn: 'Entertainment', slug: 'entertainment', order: 13 },
  { id: 'jobs', name: 'চাকরি', nameEn: 'Jobs', slug: 'jobs', order: 14 },
  { id: 'religion', name: 'ধর্ম', nameEn: 'Religion', slug: 'religion', order: 15 },
];

export const INITIAL_BREAKING_NEWS: BreakingNews[] = [
  {
    id: 'brk-1',
    title: 'সখিপুরের পাহাড়ি অঞ্চলে রসালো আনারসের বাম্পার ফলন, দূর-দূরান্ত থেকে পাইকারদের ভিড়',
    articleId: 'sakhipur-pineapple-bumper-harvest',
    createdAt: '2026-09-01T07:30:00.000Z',
    isActive: true,
    priority: 1
  },
  {
    id: 'brk-2',
    title: 'টাঙ্গাইল-সখিপুর-ঢাকা মহাসড়ক চার লেনে উন্নীতকরণ প্রকল্পের কাজ দ্রুত গতিতে এগিয়ে চলেছে',
    articleId: 'sakhipur-tangail-highway-expansion',
    createdAt: '2026-09-01T07:15:00.000Z',
    isActive: true,
    priority: 2
  },
  {
    id: 'brk-3',
    title: 'এশিয়া কাপ ক্রিকেটে বাংলাদেশের ঐতিহাসিক জয়, সখিপুরে আনন্দ মিছিল',
    articleId: 'asia-cup-bangladesh-cricket-win',
    createdAt: '2026-09-01T06:50:00.000Z',
    isActive: true,
    priority: 3
  },
  {
    id: 'brk-4',
    title: 'সখিপুর শালবনের জীববৈচিত্র্য রক্ষায় পরিবেশ অধিদপ্তরের বিশেষ অভিযান',
    articleId: 'sakhipur-sal-forest-protection',
    createdAt: '2026-09-01T06:20:00.000Z',
    isActive: true,
    priority: 4
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'sakhipur-pineapple-bumper-harvest',
    title: 'সখিপুরের পাহাড়ি অঞ্চলে রসালো আনারস ও মাল্টার বাম্পার ফলন: চাষিদের মুখে সোনালী হাসি',
    slug: 'sakhipur-pineapple-bumper-harvest',
    summary: 'টাঙ্গাইলের সখিপুর উপজেলার পাহাড়ি লাল মাটির টিলায় চলতি মৌসুমে বিষমুক্ত রসালো জায়ান্ট কিউ ও ক্যালেন্ডার জাতের আনারস এবং মিষ্টি মাল্টার বাম্পার ফলন হয়েছে। বাজারে ন্যায্যমূল্য পেয়ে আনন্দিত স্থানীয় চাষিরা।',
    content: `টাঙ্গাইলের সখিপুর উপজেলার পাহাড়ি ও টিলাবেষ্টিত লাল মাটির উর্বর ভূমিতে চলতি বছর মিষ্টি রসালো আনারস ও মাল্টার বাম্পার ফলন হয়েছে। অনুকূল আবহাওয়া এবং সময়মতো কৃষি বিভাগের নিবিড় পরামর্শের ফলে রোগবালাইমুক্ত ফল উৎপাদন সম্ভব হয়েছে বলে জানিয়েছেন স্থানীয় চাষিরা।

উপজেলার বহেড়াতৈল, গজারিয়া, কালিয়া, বড়চওনা ও হাতীবান্ধা ইউনিয়নের বিস্তীর্ণ পাহাড়ি টিলা ঘুরে দেখা গেছে, থোকায় থোকায় গাছে ঝুলছে সোনালী রঙের সুমিষ্ট আনারস। সকাল থেকেই বাগানগুলোতে চাষি ও পাইকারদের কর্মব্যস্ততা চোখে পড়ার মতো। ঢাকা, চট্টগ্রাম, সিলেটসহ দেশের বিভিন্ন জেলা থেকে প্রতিদিন শত শত ট্রাকবোঝাই আনারস বাজারজাত হচ্ছে।

উপজেলা কৃষি কর্মকর্তা জানান, "চলতি মৌসুমে সখিপুরে প্রায় ৩ হাজার হেক্টর জমিতে আনারস চাষ হয়েছে। পরিবেশবান্ধব ও হরমোনমুক্ত উপায়ে ফল চাষের জন্য কৃষকদের বিশেষ প্রশিক্ষণ দেওয়া হয়েছে। কৃষকরা স্থানীয় বাজারে প্রতি পিস আনারস আকারভেদে ৪০ থেকে ৭০ টাকায় বিক্রি করছেন।"

বহেড়াতৈল ইউনিয়নের সফল আনারস চাষি মো. শফিকুল ইসলাম বলেন, "এবার টানা বৃষ্টি ও রোদের ভারসাম্য ভালো থাকায় ফলের মিষ্টিভাব অনেক বেশি হয়েছে। বাগান থেকেই পাইকাররা কিনে নিচ্ছেন, ফলে পরিবহনের ঝামেলা অনেকটাই কমে গেছে।"

চাষিরা আরও জানান, সখিপুরে যদি একটি আধুনিক ফল প্রক্রিয়াজাতকরণ কারখানা বা কোল্ড স্টোরেজ স্থাপন করা যায়, তবে ফলের অপচয় রোধ হবে এবং স্থানীয় অর্থনীতি আরও সমৃদ্ধ হবে।`,
    category: 'sakhipur',
    subcategory: 'বহেড়াতৈল',
    union: 'বহেড়াতৈল ইউনিয়ন',
    featuredImage: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'সখিপুরের পাহাড়ি বাগানে পরিপক্ব বিষমুক্ত আনারস সংগ্রহ করছেন চাষিরা। ছবি: সখিপুর নিউজ',
    author: {
      name: 'মো. রফিকুল ইসলাম',
      role: 'সখিপুর প্রতিনিধি',
      location: 'সখিপুর, টাঙ্গাইল'
    },
    publishedAt: '2026-09-01T07:10:00.000Z',
    status: 'published',
    views: 1842,
    tags: ['সখিপুর', 'আনারস চাষ', 'কৃষি সংবাদ', 'টাঙ্গাইল', 'বহেড়াতৈল'],
    isBreaking: true,
    isFeatured: true,
    isHero: true,
    isTrending: true,
    isEditorChoice: true
  },
  {
    id: 'sakhipur-tangail-highway-expansion',
    title: 'ঢাকা-সখিপুর-টাঙ্গাইল আঞ্চলিক মহাসড়ক আধুনিকায়নে বদলে যাচ্ছে যোগাযোগ ব্যবস্থা',
    slug: 'sakhipur-tangail-highway-expansion',
    summary: 'গুরুত্বপূর্ণ আঞ্চলিক সংযোগ সড়ক হিসেবে সখিপুরের প্রধান সড়কটি প্রশস্তকরণের কাজ দ্রুত এগিয়ে চলেছে। এর ফলে ঢাকার সাথে সখিপুর ও সংলগ্ন পাহাড়ি অঞ্চলের দূরত্ব কমবে প্রায় ১ ঘণ্টা।',
    content: `সখিপুর পৌরসভা ও আশেপাশের ইউনিয়নগুলোর প্রধান যোগাযোগ লাইফলাইন ঢাকা-সখিপুর-টাঙ্গাইল আঞ্চলিক মহাসড়ক চার লেনে উন্নীতকরণ ও আধুনিকায়নের কাজ দ্রুত গতিতে এগিয়ে চলেছে। সড়ক ও জনপথ বিভাগের তত্ত্বাবধানে ইতিমধ্যে মূল সড়কের কার্পেটিং এবং বাঁক সরলীকরণের কাজ প্রায় শেষ পর্যায়ে।

সড়কটি সম্পূর্ণ প্রস্তুত হলে সখিপুর থেকে রাজধানী ঢাকায় পৌঁছাতে সময় লাগবে মাত্র দুই থেকে আড়াই ঘণ্টা। এতে সখিপুরের কৃষিপণ্য দ্রুততম সময়ে ঢাকার কাওরান বাজার ও পাইকারি আড়তে পৌঁছানো সহজ হবে।

উপজেলা নির্বাহী কর্মকর্তা বলেন, "সড়কটির কাজ শেষ হলে শুধু যোগাযোগ ব্যবস্থারই উন্নতি হবে না, বরং সখিপুরের পর্যটন ও ক্ষুদ্র কুটির শিল্পের ব্যাপক বিকাশ ঘটবে।" স্থানীয় ব্যবসায়ী ও সাধারণ যাত্রীরা এই মেগা উন্নয়ন উদ্যোগকে স্বাগত জানিয়েছেন।`,
    category: 'sakhipur',
    subcategory: 'পৌরসভা',
    union: 'সখিপুর পৌরসভা',
    featuredImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'সখিপুর-ঢাকা সংযোগ সড়কের আধুনিকায়ন কাজ পরিদর্শন করছেন প্রকৌশলীরা।',
    author: {
      name: 'শাহ আলম শিকদার',
      role: 'স্টাফ রিপোর্টার',
      location: 'সখিপুর সদর'
    },
    publishedAt: '2026-09-01T06:30:00.000Z',
    status: 'published',
    views: 1420,
    tags: ['সখিপুর মহাসড়ক', 'উন্নয়ন', 'টাঙ্গাইল', 'যোগাযোগ'],
    isFeatured: true,
    isTrending: true,
  },
  {
    id: 'sakhipur-sal-forest-protection',
    title: 'সখিপুরের প্রাকৃতিক শালবন ও বন্যপ্রাণী সংরক্ষণে কমিউনিটি ফরেস্ট্রি উদ্যোগ',
    slug: 'sakhipur-sal-forest-protection',
    summary: 'শালবনের অপরূপ সৌন্দর্যে ঘেরা সখিপুরের গজারিয়া ও কালিয়া রেঞ্জে পরিবেশবান্ধব পর্যটন ও পাখি সংরক্ষণ কার্যক্রম জোরদার করা হয়েছে।',
    content: `সবুজ শ্যামল শালবনের জন্য টাঙ্গাইলের সখিপুর উপজেলা বরাবরই প্রকৃতিপ্রেমীদের পছন্দের শীর্ষে। স্থানীয় বন বিভাগ ও যুবসমাজের যৌথ উদ্যোগে 'আমাদের বন, আমাদের ঐতিহ্য' স্লোগানে শালবন সংরক্ষণে সমন্বিত পাহারা ও বনায়ন শুরু হয়েছে।

শালবনের অভ্যন্তরে বিভিন্ন দেশি পাখির অভয়াশ্রম গড়ে তোলার পাশাপাশি বিলুপ্তপ্রায় উদ্ভিদের চারা রোপণ করা হচ্ছে। সখিপুর বহেড়াতৈল রেঞ্জের বন কর্মকর্তা জানান, "আমরা পর্যটকদের প্লাস্টিক ও শব্দদূষণ মুক্ত পরিবেশ বজায় রাখার আহ্বান জানাচ্ছি। সখিপুরের শালবন আমাদের অক্সিজেন ব্যাংক।"`,
    category: 'agriculture',
    subcategory: 'প্রকৃতি ও পরিবেশ',
    union: 'গজারিয়া ইউনিয়ন',
    featuredImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'সখিপুরের শালবনের মনোমুগ্ধকর সবুজ প্রকৃতি।',
    author: {
      name: 'তানভীর আহমেদ',
      role: 'পরিবেশ ও প্রকৃতি প্রতিবেদক',
      location: 'গজারিয়া'
    },
    publishedAt: '2026-09-01T05:45:00.000Z',
    status: 'published',
    views: 980,
    tags: ['শালবন', 'সখিপুর প্রকৃতি', 'পর্যটন', 'বন সংরক্ষণ'],
    isFeatured: true,
    isEditorChoice: true
  },
  {
    id: 'national-economic-remittance-growth',
    title: 'রেমিট্যান্সে নতুন রেকর্ড: প্রবাসীদের পাঠানো অর্থে শক্তিশালী হচ্ছে বৈদেশিক মুদ্রার রিজার্ভ',
    slug: 'national-economic-remittance-growth',
    summary: 'চলতি মাসে প্রবাসীদের প্রেরিত রেমিট্যান্সের পরিমাণ অতীতের সকল রেকর্ড ছাড়িয়েছে। ব্যাংকিং চ্যানেলে রেমিট্যান্স প্রেরণে উৎসাহ প্রদানে ব্যাংকিং ব্যবস্থার আধুনিকায়ন ইতিবাচক ভূমিকা রাখছে।',
    content: `বাংলাদেশ ব্যাংকের সর্বশেষ তথ্যানুযায়ী, চলতি মাসে প্রবাসীদের পাঠানো রেমিট্যান্স প্রবাহে ব্যাপক প্রবৃদ্ধি লক্ষ্য করা গেছে। বৈধ চ্যানেলে প্রবাসী আয় বৃদ্ধি পাওয়ায় দেশের বৈদেশিক মুদ্রার রিজার্ভ উল্লেখযোগ্য পরিমাণে বৃদ্ধি পেয়েছে।

অর্থনীতিবিদরা বলছেন, প্রণোদনা ও ডলারের উন্মুক্ত বাজারমূল্যের সামঞ্জস্যের কারণে হুন্ডি কমেছে এবং প্রবাসীরা ব্যাংকের মাধ্যমে অর্থ পাঠাতে বেশি স্বাচ্ছন্দ্যবোধ করছেন। টাঙ্গাইল ও সখিপুর অঞ্চলের বহু প্রবাসী রেমিট্যান্স প্রেরণে অগ্রণী ভূমিকা পালন করে যাচ্ছেন।`,
    category: 'economy',
    subcategory: 'ব্যাংকিং ও বৈদেশিক বাণিজ্য',
    featuredImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'বৈদেশিক মুদ্রার লেনদেন ও ব্যাংক ব্যবস্থার দৃশ্য।',
    author: {
      name: 'মাসুদ রানা',
      role: 'অর্থনীতি বিশ্লেষক',
      location: 'ঢাকা'
    },
    publishedAt: '2026-09-01T05:00:00.000Z',
    status: 'published',
    views: 2150,
    tags: ['জাতীয় অর্থনীতি', 'রেমিট্যান্স', 'বাংলাদেশ ব্যাংক', 'ডলার রিজার্ভ'],
    isFeatured: true,
    isTrending: true
  },
  {
    id: 'asia-cup-bangladesh-cricket-win',
    title: 'এশিয়া কাপের রোমাঞ্চকর ম্যাচে দুর্দান্ত জয় টাইগারদের: দেশজুড়ে আনন্দের বন্যা',
    slug: 'asia-cup-bangladesh-cricket-win',
    summary: 'শেষ ওভারের টানটান উত্তেজনায় প্রতিপক্ষকে হারিয়ে জয় তুলে নিলো বাংলাদেশ ক্রিকেট দল। বল ও ব্যাট হাতে অলরাউন্ড নৈপুণ্যে ম্যাচসেরা টাইগার অধিনায়ক।',
    content: `এশিয়া কাপের গুরুত্বপূর্ণ ম্যাচে অসাধারণ লড়াকু ক্রিকেট প্রদর্শন করে জয় তুলে নিয়েছে বাংলাদেশ জাতীয় ক্রিকেট দল। শেষ ওভারে জয়ের জন্য প্রয়োজনীয় ১২ রান মাত্র ৪ বলেই তুলে নেয় টাইগাররা।

সখিপুর পৌর শহরের বিভিন্ন মোড়ে বড় পর্দায় খেলা উপভোগ করেন হাজার হাজার ক্রিকেটপ্রেমী দর্শক। ম্যাচ শেষের সাথে সাথেই সখিপুর ডাকবাংলো মোড় ও তালতলা চত্বরে আনন্দ মিছিল ও মিষ্টি বিতরণ করা হয়।`,
    category: 'sports',
    subcategory: 'ক্রিকেট',
    featuredImage: 'https://images.unsplash.com/photo-1531415074868-036b1c57e3ce?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'টাইগার ক্রিকেটারদের অসাধারণ ফিল্ডিং ও বোলিং নৈপুণ্য।',
    author: {
      name: 'আরিফুল ইসলাম',
      role: 'ক্রীড়া প্রতিবেদক',
      location: 'ক্রীড়া ডেস্ক'
    },
    publishedAt: '2026-09-01T04:20:00.000Z',
    status: 'published',
    views: 3100,
    tags: ['বাংলাদেশ ক্রিকেট', 'এশিয়া কাপ', 'টাইগার্স', 'খেলাধুলা'],
    isBreaking: true,
    isFeatured: true
  },
  {
    id: 'sakhipur-education-smart-campus',
    title: 'সখিপুরের সরকারি মুজিব কলেজ ও পাইলট উচ্চ বিদ্যালয়ে আধুনিক আইসিটি ল্যাব উদ্বোধন',
    slug: 'sakhipur-education-smart-campus',
    summary: 'শিক্ষার্থীদের ডিজিটাল দক্ষতা বৃদ্ধি ও কৃত্রিম বুদ্ধিমত্তা ও ফ্রিল্যান্সিং বিষয়ে দক্ষ করে গড়ে তুলতে সখিপুরের শীর্ষ দুটি শিক্ষাপ্রতিষ্ঠানে অত্যাধুনিক স্মার্ট ল্যাব স্থাপন।',
    content: `সখিপুরের ঐতিহ্যবাহী সরকারি মুজিব কলেজ এবং সখিপুর পি.এম পাইলট মডেল সরকারি স্কুল অ্যান্ড কলেজে শিক্ষার্থীদের আধুনিক তথ্যপ্রযুক্তি শিক্ষায় শিক্ষিত করার লক্ষ্যে অত্যাধুনিক কম্পিউটার ও রোবোটিক্স ল্যাব উদ্বোধন করা হয়েছে।

এতে প্রত্যন্ত অঞ্চলের শিক্ষার্থীরাও কোডিং, গ্রাফিক্স ডিজাইন ও ডিজিটাল মার্কেটিংয়ের বাস্তবমুখী প্রশিক্ষণ গ্রহণের সুযোগ পাবে। কলেজের অধ্যক্ষ জানান, "আমাদের লক্ষ্য সখিপুরের তরুণদের বিশ্বমানের দক্ষ জনশক্তিতে রূপান্তর করা।"`,
    category: 'education',
    subcategory: 'ডিজিটাল শিক্ষা',
    union: 'সখিপুর পৌরসভা',
    featuredImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'সখিপুরের স্মার্ট কম্পিউটার ল্যাবে শিক্ষার্থীদের বাস্তবমুখী শিক্ষা গ্রহণ।',
    author: {
      name: 'অধ্যাপক এম. এ. লতিফ',
      role: 'শিক্ষা প্রতিবেদক',
      location: 'সখিপুর'
    },
    publishedAt: '2026-09-01T03:50:00.000Z',
    status: 'published',
    views: 1120,
    tags: ['সখিপুর শিক্ষা', 'সরকারি মুজিব কলেজ', 'আইসিটি ল্যাব', 'ডিজিটাল বাংলাদেশ'],
    isEditorChoice: true
  },
  {
    id: 'tangail-sari-geographical-pride',
    title: 'বিশ্বমঞ্চে টাঙ্গাইল তাঁতের শাড়ি: ঐতিহ্যবাহী কারিগরদের আধুনিক বিপণন সহায়তা',
    slug: 'tangail-sari-geographical-pride',
    summary: 'জিআই স্বীকৃতি অর্জনের পর বিশ্ববাজারে টাঙ্গাইল শাড়ির চাহিদা বহুগুণ বেড়েছে। অনলাইনে সরাসরি ক্রেতাদের কাছে পৌঁছানোর জন্য তৈরি হচ্ছে বিশেষ ই-কমার্স প্ল্যাটফর্ম।',
    content: `টাঙ্গাইলের ঐতিহ্যবাহী সুতি ও জামদানি শাড়ির বুননশৈলী যুগ যুগ ধরে বিশ্বনন্দিত। আন্তর্জাতিক জিআই স্বীকৃতির পর এর কদর আরও বেড়েছে। সখিপুর, কালিহাতী ও বাজিতপুরের তাঁতিপল্লীতে এখন দিনরাত চলছে নিপুণ হাতের কাজ।

সরকারের পক্ষ থেকে তাঁতিদের সহজ শর্তে ঋণ এবং অনলাইন ই-কমার্সে পণ্য তালিকাভুক্ত করার জন্য প্রশিক্ষণ দেওয়া হচ্ছে। ফলে মধ্যস্বত্বভোগীদের দৌরাত্ম্য কমে তাঁতিরা পাচ্ছেন ন্যায্য পারিশ্রমিক।`,
    category: 'local',
    subcategory: 'ঐতিহ্য ও সংস্কৃতি',
    featuredImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'ঐতিহ্যবাহী তাঁতে নিখুঁত নকশা ফুটিয়ে তুলছেন দক্ষ কারিগর।',
    author: {
      name: 'মাহমুদুল হাসান',
      role: 'কালচারাল ডেস্ক',
      location: 'টাঙ্গাইল'
    },
    publishedAt: '2026-08-31T18:00:00.000Z',
    status: 'published',
    views: 1650,
    tags: ['টাঙ্গাইল শাড়ি', 'তাঁতশিল্প', 'ঐতিহ্য', 'জিআই পণ্য'],
    isFeatured: true
  },
  {
    id: 'ai-technology-bangla-language-model',
    title: 'বাংলা ভাষার সর্ববৃহৎ কৃত্রিম বুদ্ধিমত্তা মডেল উন্মোচন: স্বাস্থ্য ও শিক্ষায় নতুন দিগন্ত',
    slug: 'ai-technology-bangla-language-model',
    summary: 'বাংলা ভাষা ও প্রমিত উচ্চারণে নিখুঁত উত্তর দিতে সক্ষম উন্নত এআই মডেল চালু হয়েছে, যা তৃণমূল পর্যায়ে স্বাস্থ্য পরামর্শ ও কৃষি সমাধান দিতে সক্ষম।',
    content: `বাংলাদেশের তথ্যপ্রযুক্তি গবেষকদের নিরলস পরিশ্রমে সম্পূর্ণ বাংলায় প্রশিক্ষণপ্রাপ্ত সর্বাধুনিক এআই ল্যাঙ্গুয়েজ মডেল উন্মোচিত হয়েছে। এটি কৃষকদের ফসলের রোগের ছবি দেখে তাৎক্ষণিক প্রতিকার এবং শিক্ষার্থীদের স্থানীয় ভাষায় জটিল বিষয় সহজভাবে বুঝিয়ে দিতে সক্ষম।

প্রযুক্তি বিশেষজ্ঞরা বলছেন, এর ফলে প্রান্তিক অঞ্চলের মানুষও ডিজিটাল সেবার সর্বোচ্চ সুফল ভোগ করতে পারবেন।`,
    category: 'technology',
    subcategory: 'কৃত্রিম বুদ্ধিমত্তা',
    featuredImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'ভবিষ্যতের প্রযুক্তি ও এআই নেটওয়ার্কের প্রতীকী চিত্র।',
    author: {
      name: 'ইঞ্জি. সাজিদ চৌধুরী',
      role: 'আইটি ডেস্ক',
      location: 'ঢাকা'
    },
    publishedAt: '2026-08-31T16:20:00.000Z',
    status: 'published',
    views: 1890,
    tags: ['এআই প্রযুক্তি', 'বাংলা এআই', 'প্রযুক্তি সংবাদ', 'উদ্ভাবন'],
    isTrending: true
  },
  {
    id: 'sakhipur-health-upazila-hospital-upgrade',
    title: 'সখিপুর উপজেলা স্বাস্থ্য কমপ্লেক্সে ৫০ শয্যার নতুন আধুনিক ভবন ও ডায়ালাইসিস সেবা চালু',
    slug: 'sakhipur-health-upazila-hospital-upgrade',
    summary: 'উপজেলা স্বাস্থ্য কমপ্লেক্সে আধুনিক যন্ত্রপাতি ও বিশেষজ্ঞ চিকিৎসকদের উপস্থিতিতে রোগীদের সেবার মান ব্যাপকভাবে বৃদ্ধি পেয়েছে। দূরবর্তী টাঙ্গাইল বা ঢাকা যাওয়ার ভোগান্তি কমেছে।',
    content: `সখিপুর উপজেলা ৫০ শয্যাবিশিষ্ট স্বাস্থ্য কমপ্লেক্সে নতুন ডায়ালাইসিস ইউনিট, ডিজিটাল এক্স-রে ও সার্বক্ষণিক জরুরি প্রসূতি সেবা কার্যক্রম চালু হয়েছে। প্রতিদিন শত শত মানুষ নামমাত্র মূল্যে মানসম্মত চিকিৎসাসেবা পাচ্ছেন।

উপজেলা স্বাস্থ্য ও পরিবার পরিকল্পনা কর্মকর্তা বলেন, "হাসপাতালটিতে নিয়মিত বিনামূল্যে প্রয়োজনীয় ওষুধ সরবরাহ নিশ্চিত করা হয়েছে। যেকোনো জরুরি পরিস্থিতিতে অ্যাম্বুলেন্স সেবা সার্বক্ষণিক প্রস্তুত রয়েছে।"`,
    category: 'health',
    subcategory: 'স্বাস্থ্যসেবা',
    union: 'সখিপুর পৌরসভা',
    featuredImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'সখিপুর উপজেলা স্বাস্থ্য কমপ্লেক্সের আধুনিক চিকিৎসাসেবা কক্ষ।',
    author: {
      name: 'ডা. সজিব হাসান',
      role: 'স্বাস্থ্য বিষয়ক প্রতিবেদক',
      location: 'সখিপুর'
    },
    publishedAt: '2026-08-31T14:10:00.000Z',
    status: 'published',
    views: 1430,
    tags: ['সখিপুর স্বাস্থ্য', 'উপজেলা হাসপাতাল', 'চিকিৎসাসেবা'],
    isEditorChoice: true
  },
  {
    id: 'politics-local-governance-development',
    title: 'সখিপুরের সার্বিক শান্তি-শৃঙ্খলা বজায় রাখতে প্রশাসন ও সুশীল সমাজের বিশেষ মতবিনিময়',
    slug: 'politics-local-governance-development',
    summary: 'উপজেলা মিলনায়তনে সব রাজনৈতিক দল, শিক্ষক, সাংবাদিক ও গণ্যমান্য ব্যক্তিবর্গের উপস্থিতিতে সৌহার্দ্যপূর্ণ আলোচনা অনুষ্ঠিত।',
    content: `সখিপুর উপজেলার সার্বিক উন্নয়ন, মাদকবিরোধী সামাজিক আন্দোলন এবং সৌহার্দ্যপূর্ণ পরিবেশ বজায় রাখার লক্ষ্যে এক উন্মুক্ত মতবিনিময় সভা অনুষ্ঠিত হয়েছে। সভায় বক্তারা সখিপুরের গৌরবময় ঐতিহ্য ধরে রেখে ভবিষ্যৎ প্রজন্মের জন্য একটি নিরাপদ ও সমৃদ্ধ উপজেলা গড়ার অঙ্গীকার ব্যক্ত করেন।`,
    category: 'politics',
    subcategory: 'রাজনীতি ও সুশাসন',
    union: 'সখিপুর পৌরসভা',
    featuredImage: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'সখিপুরের সার্বিক অগ্রগতি নিয়ে আয়োজিত মতবিনিময় সভা।',
    author: {
      name: 'নিজস্ব প্রতিবেদক',
      role: 'সিনিয়র রিপোর্টার',
      location: 'সখিপুর'
    },
    publishedAt: '2026-08-31T12:00:00.000Z',
    status: 'published',
    views: 1205,
    tags: ['রাজনীতি', 'সুশাসন', 'সখিপুর শান্তি', 'মতবিনিময়']
  }
];

export const INITIAL_VIDEOS: VideoNews[] = [
  {
    id: 'vid-1',
    title: 'সখিপুরের চোখজুড়ানো শালবন ও পাহাড়ি আনারস বাগান: পর্যটকদের উপচে পড়া ভিড়',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    duration: '৪:১৫',
    publishedAt: '2026-09-01T06:00:00.000Z',
    views: 4850,
    category: 'ভিডিও ফিচার'
  },
  {
    id: 'vid-2',
    title: 'টাঙ্গাইলের পোড়াবাড়ির খাঁটি চমচমের শতবর্ষী ইতিহাস ও প্রস্তুত প্রণালী',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    duration: '৬:৩০',
    publishedAt: '2026-08-31T15:00:00.000Z',
    views: 6200,
    category: 'ঐতিহ্য ও খাদ্য'
  },
  {
    id: 'vid-3',
    title: 'সখিপুরের কৃষকদের মাল্টা ও ড্রাগন ফল চাষে অভাবনীয় সাফল্য',
    youtubeId: 'dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526346698789-22fd84314424?w=800&auto=format&fit=crop&q=80',
    duration: '৫:২০',
    publishedAt: '2026-08-30T10:00:00.000Z',
    views: 3940,
    category: 'কৃষি বিপ্লব'
  }
];

export const INITIAL_PHOTOS: PhotoStory[] = [
  {
    id: 'photo-1',
    title: 'সখিপুরের লাল মাটির পথে সোনালী ভোরের রূপ',
    imageUrl: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=1200&auto=format&fit=crop&q=80',
    caption: 'কুয়াশামুক্ত মনোরম ভোরের আলোয় সখিপুরের পাহাড়ি পথ।',
    photographer: 'আহমেদ জুবায়ের',
    publishedAt: '2026-09-01T07:00:00.000Z',
    location: 'বহেড়াতৈল, সখিপুর'
  },
  {
    id: 'photo-2',
    title: 'শালবনে বন্য পাখির কোলাহল',
    imageUrl: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200&auto=format&fit=crop&q=80',
    caption: 'গজারিয়া রেঞ্জের গভীর বনে দেশীয় দোয়েল ও শ্যামার বিচরণ।',
    photographer: 'ফারহান সাদিক',
    publishedAt: '2026-08-31T16:00:00.000Z',
    location: 'গজারিয়া বন'
  },
  {
    id: 'photo-3',
    title: 'সখিপুরের গ্রামীণ মেলা ও লোকজ উৎসব',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&auto=format&fit=crop&q=80',
    caption: 'যাদবপুরে অনুষ্ঠিত ঐতিহ্যবাহী গ্রামীণ মেলায় রঙিন পণ্যের পসরা।',
    photographer: 'কাজী মিজানুর রহমান',
    publishedAt: '2026-08-30T14:00:00.000Z',
    location: 'যাদবপুর'
  },
  {
    id: 'photo-4',
    title: 'সোনালী ধানের দোলা মাঠে মাঠে',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&auto=format&fit=crop&q=80',
    caption: 'কালিয়া ইউনিয়নের বিস্তীর্ণ ফসলের মাঠে সবুজের সমারোহ।',
    photographer: 'তানভীর হাসান',
    publishedAt: '2026-08-29T11:00:00.000Z',
    location: 'কালিয়া'
  }
];

export const INITIAL_ADS: AdConfiguration[] = [
  {
    id: 'ad-header',
    placement: 'header_top',
    title: 'টপ ব্যানার বিজ্ঞাপন (৭২৮x৯০)',
    type: 'image_link',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&auto=format&fit=crop&q=80',
    targetUrl: 'https://sakhipurnews.com/advertise',
    isActive: true,
    impressions: 4200,
    clicks: 145
  },
  {
    id: 'ad-sidebar',
    placement: 'sidebar_square',
    title: 'সাইডবার বিজ্ঞাপন বক্স (৩০০x২৫০)',
    type: 'image_link',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
    targetUrl: 'https://sakhipurnews.com/advertise',
    isActive: true,
    impressions: 3100,
    clicks: 89
  },
  {
    id: 'ad-article',
    placement: 'in_article',
    title: 'নিবন্ধের মধ্যবর্তী ব্যানার',
    type: 'image_link',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1000&auto=format&fit=crop&q=80',
    targetUrl: 'https://sakhipurnews.com/advertise',
    isActive: true,
    impressions: 5400,
    clicks: 210
  },
  {
    id: 'ad-footer',
    placement: 'footer_banner',
    title: 'ফুটার বিশেষ ব্যানার',
    type: 'image_link',
    imageUrl: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200&auto=format&fit=crop&q=80',
    targetUrl: 'https://sakhipurnews.com/advertise',
    isActive: true,
    impressions: 2900,
    clicks: 67
  }
];

export const INITIAL_ADSTERRA_SCRIPTS: AdsterraScripts = {
  popunderEnabled: false,
  popunderCode: '',
  socialBarEnabled: false,
  socialBarCode: '',
  nativeBannerEnabled: false,
  nativeBannerCode: '',
  banner728x90Enabled: false,
  banner728x90Code: '',
  banner468x60Enabled: false,
  banner468x60Code: '',
  banner300x250Enabled: false,
  banner300x250Code: '',
  banner320x50Enabled: false,
  banner320x50Code: '',
  banner160x600Enabled: false,
  banner160x600Code: '',
  directLinkEnabled: false,
  directLinkUrl: '',
  directLinkLabel: 'স্পন্সরড অফার দেখুন'
};

export const INITIAL_SETTINGS: SiteSettings = {
  siteTitle: 'BD NEWS',
  siteSubtitle: 'সঠিক খবর, সবার আগে',
  metaDescription: 'সখিপুর ও দেশ-বিদেশের সর্বশেষ তাজা খবর, রাজনীতি, খেলাধুলা, কৃষি ও সখিপুর উপজেলা সংবাদের প্রিমিয়াম অনলাইন পোর্টাল।',
  metaKeywords: 'BD NEWS, বিডি নিউজ, সখিপুর নিউজ, Sakhipur News, Tangail News, টাঙ্গাইল সংবাদ, সখিপুর উপজেলা, কাকড়াজান, বহেড়াতৈল, গজারিয়া, যাদবপুর, হাতীবান্ধা, কালিয়া, দাড়িয়াপুর, বহুরিয়া, হতেয়া রাজাবাড়ী, বড়চওনা, বাংলাদেশ সংবাদ',
  editorName: 'শাহ আলম শিকদার',
  publisherName: 'সখিপুর মিডিয়া পাবলিকেশন্স লিমিটেড',
  registrationNumber: 'নিবন্ধন নং: SKP/TAN/২০২৬-৭৮৬',
  contactAddress: 'সখিপুর, শালগ্রামপুর রোড, সখিপুর, টাঙ্গাইল',
  contactPhone: '০১৭৬৮৬৬১৮২৩/০১৭৭৮৯৪৩৯৯৬',
  contactEmail: 'contact@sakhipurnews.com, niloychowdhury724@gmail.com',
  facebookUrl: 'https://facebook.com/sakhipurnews',
  youtubeUrl: 'https://youtube.com/@sakhipurnews',
  telegramUrl: 'https://t.me/sakhipurnews',
  instagramUrl: 'https://instagram.com/sakhipurnews',
  whatsappNumber: '+8801768661823',
  logoUrl: DEFAULT_LOGO_URL,
  themeId: 'classic-red',
  breakingNewsEnabled: true,
  weatherLocation: 'সখিপুর, টাঙ্গাইল'
};

export const INITIAL_POLL: OpinionPoll = {
  id: 'poll-1',
  question: 'সখিপুরের গ্রামীণ রাস্তাঘাট সংস্কার ও বনায়ন কার্যক্রম কি সন্তোষজনক বলে আপনি মনে করেন?',
  options: [
    { text: 'হ্যাঁ', votes: 842 },
    { text: 'না', votes: 231 },
    { text: 'মন্তব্য নেই', votes: 47 }
  ],
  totalVotes: 1120,
  createdAt: '2026-09-01T00:00:00.000Z',
  isActive: true
};
