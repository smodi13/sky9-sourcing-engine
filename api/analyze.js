function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

function clean(value, limit = 1400) {
  return String(value || '').replace(/[<>]/g, '').slice(0, limit);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST.' });
  }

  const apiKey = process.env.NVIDIA_API_KEY;
  const model = process.env.NVIDIA_MODEL || 'meta/llama-3.1-70b-instruct';

  if (!apiKey) {
    return res.status(503).json({
      error: 'NVIDIA_API_KEY is not configured on this deployment.'
    });
  }

  const body = parseBody(req);
  const company = clean(body.company, 160);
  const context = clean(body.context, 2200);
  const question = clean(body.question, 900);

  const messages = [
    {
      role: 'system',
      content: 'You are a venture capital associate preparing a concise, source-aware diligence note for Sky9 Capital. Be direct, avoid hype, separate facts from hypotheses, and provide next diligence questions.'
    },
    {
      role: 'user',
      content: `Company: ${company}\nContext: ${context}\nQuestion: ${question}\nReturn: thesis, risk, likely buyer, key diligence questions, and recommendation.`
    }
  ];

  try {
    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.2,
        top_p: 0.8,
        max_tokens: 650
      })
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(response.status).json({ error: text.slice(0, 600) });
    }

    const data = await response.json();
    const analysis = data?.choices?.[0]?.message?.content || 'No analysis returned.';
    return res.status(200).json({ analysis });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Server error.' });
  }
}
