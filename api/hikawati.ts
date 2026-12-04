import {
  checkRateLimit,
  generateHikawatiReply,
  validateHikawatiPayload,
} from '../shared/hikawatiEngine.js';

interface NodeReq {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
  on?: (event: string, cb: (chunk: { toString: (enc: string) => string }) => void) => void;
}

interface NodeRes {
  statusCode: number;
  setHeader: (name: string, val: string) => void;
  end: (data: string) => void;
}

async function readBody(req: NodeReq): Promise<unknown> {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  if (!req.on) return null;
  return new Promise((resolve) => {
    let raw = '';
    req.on?.('data', (chunk) => {
      if (raw.length < 16384) raw += chunk.toString('utf8');
    });
    req.on?.('end', () => {
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(null);
      }
    });
  });
}

export default async function handler(req: NodeReq, res: NodeRes) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]?.trim()) ||
    req.socket?.remoteAddress ||
    'unknown';

  if (!checkRateLimit(clientIp)) {
    res.statusCode = 429;
    res.end(JSON.stringify({ error: 'Too many requests. Please pause briefly.' }));
    return;
  }

  const body = await readBody(req);
  const parsed = validateHikawatiPayload(body);
  if (!parsed.valid) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: parsed.error }));
    return;
  }

  try {
    const result = await generateHikawatiReply(parsed.lang, parsed.messages);
    res.statusCode = 200;
    res.end(JSON.stringify(result));
  } catch {
    res.statusCode = 500;
    res.end(JSON.stringify({ error: 'Unable to reach Hikawati storyteller right now.' }));
  }
}
