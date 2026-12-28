// Article reactions. GET /api/reaction?article=name gives one article's totals, which everyone can see. POST adds to them or takes back. Everything else goes to the site's other code.
// It saves totals and nothing else: no visitor ids, addresses, times or sets of taps.
import site from './worker.js';
const ALLOWED = {/*articles*/}; // build.mjs fills this in: which reactions each article offers
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const ADD = 'INSERT INTO reactions (article, reaction, total) VALUES (?1, ?2, 1) ON CONFLICT (article, reaction) DO UPDATE SET total = total + 1';
const DROP = 'UPDATE reactions SET total = total - 1 WHERE article = ?1 AND reaction = ?2 AND total > 0';
const totals = async (env, article) => Object.fromEntries((await env.DB.prepare('SELECT reaction, total FROM reactions WHERE article = ?1 AND total > 0').bind(article).all()).results.filter(r => ALLOWED[article].includes(r.reaction)).map(r => [r.reaction, r.total]));

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/reaction') return site.fetch(request, env);
    try {
      if (request.method === 'GET') {
        const article = url.searchParams.get('article') || '';
        return Object.hasOwn(ALLOWED, article) ? reply({ totals: await totals(env, article) }) : reply({ error: 'no such article' }, 404);
      }
      if (request.method !== 'POST') return reply({ error: 'not allowed' }, 405);
      if (request.headers.get('Origin') !== url.origin) return reply({ error: 'not allowed' }, 403);
      // The address is only used for this check and is never saved.
      if (env.LIMIT && !(await env.LIMIT.limit({ key: url.pathname + ' ' + (request.headers.get('CF-Connecting-IP') || 'none') })).success) return reply({ error: 'slow down' }, 429);
      const text = await request.text();
      let a;
      try { a = text.length < 500 && JSON.parse(text); } catch {}
      // changes: {"felt": true, "laugh": false} means add one to felt and take one back from laugh.
      const offered = a && typeof a.article === 'string' && Object.hasOwn(ALLOWED, a.article) && ALLOWED[a.article], changes = Object.entries(a?.changes || {});
      if (!offered || !changes.length || !changes.every(([k, v]) => offered.includes(k) && typeof v === 'boolean')) return reply({ error: 'bad reaction' }, 400);
      await env.DB.batch(changes.map(([k, v]) => env.DB.prepare(v ? ADD : DROP).bind(a.article, k)));
      return reply({ totals: await totals(env, a.article) });
    } catch {
      return reply({ error: 'unavailable' }, 503);
    }
  }
};
