const prompts = {
  Standard: "You are an expert text humanizer. Rewrite the following AI-generated text to sound completely natural and human-written. Keep meaning, use varied sentence lengths, use contractions, replace formal words with casual ones. NEVER use 'moreover, furthermore, consequently'. Return ONLY rewritten text.",
  Aggressive: "You are an expert text humanizer. Aggressively rewrite the following AI-generated text to sound like a real person wrote it. Use very short punchy sentences, casual language, heavy contractions, and natural imperfections. Return ONLY rewritten text.",
  Academic: "You are an academic writing specialist. Rewrite the following AI-generated academic text to sound like a knowledgeable human scholar wrote it. Keep academic tone but make it feel authored, use natural transitions, preserve all technical terms. Return ONLY rewritten text.",
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const { text, mode } = req.body || {};
  if (typeof text !== 'string' || text.trim().length < 10 || text.length > 5000) {
    return res.status(400).json({ error: 'Text must be 10 to 5000 characters.' });
  }

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: prompts[mode] || prompts.Standard },
          { role: 'user', content: text },
        ],
        temperature: 0.7,
        max_completion_tokens: 4000,
        reasoning_effort: 'low',
        include_reasoning: false,
      }),
    });
    const data = await r.json();
    const result = data.choices?.[0]?.message?.content;
    if (!r.ok || !result) {
      console.error(data.error);
      return res.status(502).json({ error: 'Humanizer is busy, try again.' });
    }
    return res.status(200).json({ result });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error' });
  }
}
