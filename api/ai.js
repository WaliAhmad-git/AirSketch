const PROMPTS = {
  guess: () => 'You are judging a hand-drawn doodle made in the air, so lines are shaky. Guess what it shows. Reply as JSON: {"title": best guess (1-3 words), "text": one friendly sentence on why, "items": [two other possible guesses]}',
  score: t => `The player was asked to draw: "${t}". Judge the doodle fairly (it was drawn in the air). Reply as JSON: {"title": "Score: N/10", "text": one sentence of honest feedback, "items": [two concrete ways to improve]}`,
  learn: () => 'Identify the doodle and teach a child about it. If unclear, say so. Reply as JSON: {"title": the word, "text": a simple two-sentence explanation, "items": [three short true facts]}',
  story: () => 'Identify the doodle and write a story for a young child about it. Reply as JSON: {"title": story title, "text": the story in under 90 words, "items": [two questions to ask the child]}'
};

let next = 0;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const { mode, image, target } = req.body || {};
  if (!Object.hasOwn(PROMPTS, mode) || typeof image !== 'string' || image.length > 2e6)
    return res.status(400).json({ error: 'Invalid request' });
  const keys = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || '').split(',').map(k => k.trim()).filter(Boolean);
  if (!keys.length) return res.status(500).json({ error: 'GEMINI_API_KEYS is not set on the server' });
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  try {
    const call = (key, m) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: 'POST',
      signal: AbortSignal.timeout(12000),
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [
          { text: PROMPTS[mode](String(target || '').slice(0, 30)) },
          { inline_data: { mime_type: 'image/png', data: image } }
        ] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
    let r;
    // Try the main model first, then a backup if it is busy or rate limited
    for (const m of ['gemini-3.5-flash-lite', model]) {
      for (let i = 0; i < keys.length; i++) {
        const n = next++ % keys.length;
        r = await call(keys[n], m).catch(() => ({ ok: false, status: 503, json: async () => ({ error: { message: 'The AI is taking too long. Try again.' } }) }));
        if (r.ok) break;
        console.warn(`${m}: key ${n + 1} failed with status ${r.status}`);
        if (![400, 401, 403, 429].includes(r.status)) break;
      }
      if (![404, 429, 500, 503].includes(r.status)) break;
    }
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: data.error?.message || 'AI request failed' });
    const text = data.candidates[0].content.parts.map(p => p.text || '').join('');
    res.status(200).json(JSON.parse(text));
  } catch {
    res.status(502).json({ error: 'The AI reply could not be read. Try again.' });
  }
}