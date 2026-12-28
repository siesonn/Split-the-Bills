// The site's code on Cloudflare. The quiz counter is untouched; this adds the site's two forms.
// POST /api/answer ("Why are you single?") saves the day, the range they picked, what they wrote and a random code.
// POST /api/message (Say hello) saves the day, the subject, the message, and a name and email only if they gave them.
// Neither saves an internet address or a time of day.
import quiz from './quiz.js';
const YEARS = ['under-1', '1-3', '4-6', '7-9', '10-up', 'always', 'skip'];
const ABOUT = ['question', 'broken', 'idea', 'remove', 'press', 'other'];
const PER_DAY = 200; // For each form. Stops a flood from filling the database. Real days should be far below this.
const LETTERS = 'ABCDEFGHJKMNPQRTUVWXYZ2346789';
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const words = (v, max) => typeof v === 'string' && v.trim().length <= max ? v.trim() : null;
const newCode = () => {
  const c = [];
  while (c.length < 8) for (const n of crypto.getRandomValues(new Uint8Array(8))) if (n < 232 && c.length < 8) c.push(LETTERS[n % 29]);
  return c.slice(0, 4).join('') + '-' + c.slice(4).join('');
};

const saveAnswer = async (a, day, env) => {
  const why = words(a.why, 600);
  if (!YEARS.includes(a.years) || !why || why.length < 2 || a.mine !== true || a.post !== true) return reply({ error: 'bad answer' }, 400);
  if (/https?:|www\.|\S@\S+\.\S/i.test(why)) return reply({ error: 'links' }, 400);
  const code = newCode();
  const { meta } = await env.DB.prepare('INSERT INTO answers (code, day, years, why) SELECT ?1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM answers WHERE day = ?2) < ?5').bind(code, day, a.years, why, PER_DAY).run();
  return meta.changes ? reply({ code }) : reply({ error: 'full' }, 503);
};
const saveMessage = async (a, day, env) => {
  const message = words(a.message, 2000), name = words(a.name, 80), email = words(a.email, 200);
  if (!ABOUT.includes(a.about) || !message || message.length < 2 || name === null || email === null || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return reply({ error: 'bad message' }, 400);
  const { meta } = await env.DB.prepare('INSERT INTO messages (day, about, message, name, email) SELECT ?1, ?2, ?3, ?4, ?5 WHERE (SELECT COUNT(*) FROM messages WHERE day = ?1) < ?6').bind(day, a.about, message, name, email, PER_DAY).run();
  return meta.changes ? reply({ ok: true }) : reply({ error: 'full' }, 503);
};
const FORMS = { '/api/answer': saveAnswer, '/api/message': saveMessage };

export default {
  async fetch(request, env) {
    const url = new URL(request.url), save = Object.hasOwn(FORMS, url.pathname) && FORMS[url.pathname];
    if (!save) return quiz.fetch(request, env);
    try {
      if (request.method !== 'POST') return reply({ error: 'not allowed' }, 405);
      if (request.headers.get('Origin') !== url.origin) return reply({ error: 'not allowed' }, 403);
      // The address is only used for this check and is never saved.
      if (env.LIMIT && !(await env.LIMIT.limit({ key: url.pathname + ' ' + (request.headers.get('CF-Connecting-IP') || 'none') })).success) return reply({ error: 'slow down' }, 429);
      const text = await request.text();
      let a;
      try { a = text.length < 16000 && JSON.parse(text); } catch {}
      // "website" is a box people never see, so only a bot fills it in.
      if (!a || typeof a !== 'object' || a.website) return reply({ error: 'bad form' }, 400);
      return await save(a, new Date().toISOString().slice(0, 10), env);
    } catch {
      return reply({ error: 'unavailable' }, 503);
    }
  }
};
