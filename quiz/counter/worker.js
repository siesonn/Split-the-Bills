// The quiz's answer counter. GET /api/quiz gives the totals; POST adds one finished quiz.
// It saves two totals per card and nothing else: no visitor ids, addresses, times or sets of answers.
const CARDS = ['stood-up', 'split-bill', 'you-ghosted', 'photos', 'marriage', 'scam-money', 'looked-up', 'ghosted', 'situationship', 'fake-emergency', 'scam-crisis', 'the-ex', 'second-date'];
const reply = (data, status = 200, cache = 'no-store') => Response.json(data, { status, headers: { 'Cache-Control': cache } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/quiz') return reply({ error: 'not found' }, 404);
    try {
      if (request.method === 'GET') {
        const { results } = await env.DB.prepare('SELECT card, yes, no FROM tally').all();
        return reply(Object.fromEntries(results.map(r => [r.card, { yes: r.yes, no: r.no }])), 200, 'public, max-age=60');
      }
      if (request.method !== 'POST') return reply({ error: 'not allowed' }, 405);
      if (request.headers.get('Origin') !== url.origin) return reply({ error: 'not allowed' }, 403);
      // Slows down anyone stuffing the box. The address is only used for this check and is never saved.
      if (env.LIMIT && !(await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'none' })).success) return reply({ error: 'slow down' }, 429);
      const text = await request.text();
      let answers;
      try { answers = text.length < 1000 && JSON.parse(text); } catch {}
      if (!answers || Object.keys(answers).length !== CARDS.length || !CARDS.every(c => typeof answers[c] === 'boolean')) return reply({ error: 'bad answers' }, 400);
      const add = env.DB.prepare('UPDATE tally SET yes = yes + ?1, no = no + ?2 WHERE card = ?3');
      await env.DB.batch(CARDS.map(c => add.bind(answers[c] ? 1 : 0, answers[c] ? 0 : 1, c)));
      return reply({ ok: true });
    } catch {
      return reply({ error: 'unavailable' }, 503); // the quiz carries on without a comparison
    }
  }
};
