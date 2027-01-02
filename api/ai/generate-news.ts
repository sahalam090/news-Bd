import { generateBengaliNews, NewsWriterError } from '../../server/newsWriter.ts';

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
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
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body as Record<string, unknown>;
    }

    const draft = await generateBengaliNews({
      topic: String(payload.topic ?? ''),
      category: typeof payload.category === 'string' ? payload.category : undefined,
      union: typeof payload.union === 'string' ? payload.union : undefined,
      tone: typeof payload.tone === 'string' ? (payload.tone as 'news' | 'breaking' | 'feature' | 'opinion') : undefined,
      length: typeof payload.length === 'string' ? (payload.length as 'short' | 'medium' | 'long') : undefined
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
