import { GoogleGenAI } from '@google/genai';

type NewsTone = 'news' | 'breaking' | 'feature' | 'opinion';
type NewsLength = 'short' | 'medium' | 'long';

interface GeneratedNewsDraft {
  title: string;
  summary: string;
  content: string;
  tags: string[];
  suggestedImageCaption: string;
}

class NewsWriterError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const TONE_LABELS: Record<NewsTone, string> = {
  news: 'নিরপেক্ষ ও তথ্যনিষ্ঠ সাধারণ সংবাদ প্রতিবেদন (উল্টা পিরামিড শৈলী)',
  breaking: 'সংক্ষিপ্ত, দ্রুত ও স্পষ্ট ব্রেকিং নিউজ প্রতিবেদন',
  feature: 'প্রাণবন্ত ও মানবিক ফিচার প্রতিবেদন',
  opinion: 'বিশ্লেষণধর্মী ও যুক্তিনিষ্ঠ সম্পাদকীয় মতামত'
};

const LENGTH_GUIDANCE: Record<NewsLength, string> = {
  short: 'আনুমানিক ১৮০ থেকে ২৫০ শব্দের মধ্যে ৩-৪টি অনুচ্ছেদে লিখুন।',
  medium: 'আনুমানিক ৩৫০ থেকে ৫০০ শব্দের মধ্যে ৫-৬টি অনুচ্ছেদে লিখুন।',
  long: 'আনুমানিক ৬০০ থেকে ৮৫০ শব্দের মধ্যে ৭-৯টি অনুচ্ছেদে বিস্তারিত ও সাবহেডিং ছাড়া পরিচ্ছন্ন অনুচ্ছেদে লিখুন।'
};

let cachedAi: GoogleGenAI | null = null;
let cachedApiKey = '';

const getGeminiClient = (): GoogleGenAI => {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    throw new NewsWriterError(
      'সার্ভারে GEMINI_API_KEY সেট করা নেই। অনুগ্রহ করে Vercel Environment Variables-এ GEMINI_API_KEY যোগ করুন।',
      503
    );
  }
  if (!cachedAi || cachedApiKey !== apiKey) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
    cachedApiKey = apiKey;
  }
  return cachedAi;
};

async function generateBengaliNews(input: {
  topic: string;
  category?: string;
  union?: string;
  tone?: NewsTone;
  length?: NewsLength;
}): Promise<GeneratedNewsDraft> {
  const topic = typeof input.topic === 'string' ? input.topic.trim() : '';
  if (!topic || topic.length < 5) {
    throw new NewsWriterError(
      'অনুগ্রহ করে সংবাদের বিষয় বা কয়েকটি মূল তথ্য লিখুন (কমপক্ষে ৫ অক্ষর)।',
      400
    );
  }
  if (topic.length > 2500) {
    throw new NewsWriterError(
      'তথ্যের লেখাটি অতিরিক্ত বড় (সর্বোচ্চ ২৫০০ অক্ষর)। অনুগ্রহ করে সংক্ষিপ্ত করে লিখুন।',
      400
    );
  }

  const category = typeof input.category === 'string' ? input.category.trim().slice(0, 80) : '';
  const union = typeof input.union === 'string' ? input.union.trim().slice(0, 80) : '';
  const tone: NewsTone =
    input.tone && input.tone in TONE_LABELS ? input.tone : 'news';
  const length: NewsLength =
    input.length && input.length in LENGTH_GUIDANCE ? input.length : 'medium';

  const ai = getGeminiClient();

  const systemInstruction = [
    'আপনি বাংলাদেশের একটি পেশাদার ও দায়িত্বশীল বাংলা অনলাইন নিউজ পোর্টাল (BD NEWS)-এর জ্যেষ্ঠ বার্তা সম্পাদক।',
    'আপনার কাজ হলো প্রতিবেদকের দেওয়া সংক্ষিপ্ত নোট বা বিষয় থেকে পরিচ্ছন্ন, প্রমিত ও পাঠযোগ্য বাংলা সংবাদ খসড়া তৈরি করা।',
    'কঠোর সাংবাদিকতা নিয়মাবলি:',
    '১. প্রতিবেদক যেসব তথ্য, নাম, সংখ্যা, উদ্ধৃতি বা তারিখ দেবেন কেবল সেগুলোর ওপর ভিত্তি করেই লিখবেন। নিজে থেকে কোনো ভুয়া ব্যক্তির নাম, ভুয়া উক্তি, কাল্পনিক পরিসংখ্যান বা নিশ্চিত নয় এমন তারিখ বানিয়ে লিখবেন না।',
    '২. কোনো গুরুত্বপূর্ণ তথ্য (যেমন সঠিক তারিখ বা কর্মকর্তার নাম) প্রতিবেদকের নোটে না থাকলে তা সাধারণভাবে বর্ণনা করুন অথবা প্রয়োজন হলে [যাচাই করুন] চিহ্ন দিয়ে রাখুন।',
    '৩. লেখার ভাষা হবে আধুনিক বাংলাদেশের সংবাদপত্রের স্বাভাবিক, স্পষ্ট ও নিরপেক্ষ বাংলা। কোনো মার্কডাউন স্টার চিহ্ন (**) বা কোড চিহ্ন ব্যবহার করবেন না।',
    '৪. content ফিল্ডে প্রতিটি অনুচ্ছেদ দুটি নতুন লাইন (\\n\\n) দিয়ে আলাদা করুন।',
    '৫. title হবে আকর্ষণীয় কিন্তু বাস্তবসম্মত ও ক্লিকবেটমুক্ত বাংলা শিরোনাম (সর্বোচ্চ ১২-১৪ শব্দ)।',
    '৬. summary হবে SEO-উপযোগী ২ বাক্যের সংক্ষিপ্ত সারসংক্ষেপ (১২০-১৬০ অক্ষরের কাছাকাছি)।',
    '৭. tags হবে ৫-৭টি প্রাসঙ্গিক বাংলা SEO কীওয়ার্ডের তালিকা।'
  ].join('\n');

  const promptParts = [
    `প্রতিবেদনের ধরন: ${TONE_LABELS[tone]}`,
    `লক্ষ্য দৈর্ঘ্য: ${LENGTH_GUIDANCE[length]}`,
    category ? `বিভাগ: ${category}` : '',
    union ? `এলাকা / ইউনিয়ন: ${union}` : '',
    '',
    'প্রতিবেদকের দেওয়া মূল বিষয় ও তথ্য:',
    topic
  ].filter(Boolean);

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptParts.join('\n'),
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              description: 'একটি আকর্ষণীয়, স্পষ্ট ও বাস্তবসম্মত বাংলা সংবাদ শিরোনাম।'
            },
            summary: {
              type: 'string',
              description: 'সংবাদটির সংক্ষিপ্ত ও SEO-বান্ধব বাংলা সারসংক্ষেপ (১-২ বাক্য)।'
            },
            content: {
              type: 'string',
              description: 'সম্পূর্ণ বাংলা সংবাদ প্রতিবেদন, অনুচ্ছেদগুলো \\n\\n দিয়ে আলাদা করা, মার্কডাউন ছাড়া।'
            },
            tags: {
              type: 'array',
              items: { type: 'string' },
              description: '৫ থেকে ৭টি প্রাসঙ্গিক বাংলা SEO ট্যাগ।'
            },
            suggestedImageCaption: {
              type: 'string',
              description: 'সংবাদের ছবির জন্য একটি সংক্ষিপ্ত বাংলা ক্যাপশন।'
            }
          },
          required: ['title', 'summary', 'content', 'tags', 'suggestedImageCaption']
        }
      }
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new NewsWriterError('AI থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।', 502);
    }

    const parsed = JSON.parse(rawText) as Partial<GeneratedNewsDraft>;
    const title = typeof parsed.title === 'string' ? parsed.title.trim() : '';
    const summary = typeof parsed.summary === 'string' ? parsed.summary.trim() : '';
    const content = typeof parsed.content === 'string' ? parsed.content.trim() : '';
    const suggestedImageCaption =
      typeof parsed.suggestedImageCaption === 'string' ? parsed.suggestedImageCaption.trim() : '';
    const tags = Array.isArray(parsed.tags)
      ? parsed.tags
          .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          .map((t) => t.trim())
          .slice(0, 8)
      : [];

    if (!title || !content) {
      throw new NewsWriterError(
        'AI থেকে সম্পূর্ণ সংবাদ খসড়া তৈরি করা যায়নি। অনুগ্রহ করে আরেকটু বিস্তারিত তথ্য দিয়ে চেষ্টা করুন।',
        502
      );
    }

    return {
      title,
      summary: summary || content.slice(0, 155),
      content,
      tags,
      suggestedImageCaption
    };
  } catch (err: unknown) {
    if (err instanceof NewsWriterError) {
      throw err;
    }
    const status = (err as { status?: number })?.status;
    const message = (err as { message?: string })?.message || '';
    if (
      status === 401 ||
      status === 403 ||
      message.includes('API_KEY_INVALID') ||
      message.includes('PERMISSION_DENIED')
    ) {
      throw new NewsWriterError(
        'GEMINI_API_KEY সঠিক নয় বা অনুমতি নেই। অনুগ্রহ করে Secrets / Environment Variables থেকে API Key যাচাই করুন।',
        403
      );
    }
    if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
      throw new NewsWriterError(
        'API ব্যবহারের সীমা সাময়িকভাবে শেষ হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
        429
      );
    }
    throw new NewsWriterError(
      'AI সংবাদ তৈরিতে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
      502
    );
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    let payload: Record<string, unknown> = {};
    if (typeof req.body === 'string') {
      payload = JSON.parse(req.body || '{}');
    } else if (Buffer.isBuffer(req.body)) {
      payload = JSON.parse(req.body.toString('utf8') || '{}');
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body as Record<string, unknown>;
    }

    const draft = await generateBengaliNews({
      topic: String(payload.topic ?? ''),
      category: typeof payload.category === 'string' ? payload.category : undefined,
      union: typeof payload.union === 'string' ? payload.union : undefined,
      tone:
        typeof payload.tone === 'string'
          ? (payload.tone as NewsTone)
          : undefined,
      length:
        typeof payload.length === 'string'
          ? (payload.length as NewsLength)
          : undefined
    });

    res.status(200).json(draft);
  } catch (err: unknown) {
    if (err instanceof NewsWriterError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    console.error('Vercel AI news generation error:', err);
    res.status(500).json({ error: 'সার্ভারে একটি অপ্রত্যাশিত সমস্যা হয়েছে।' });
  }
}
