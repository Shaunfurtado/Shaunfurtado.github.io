const allowedOrigins = new Set([
  'https://shaunfurtado.is-a.dev',
  'http://127.0.0.1:4321',
  'http://localhost:4321',
]);
const localOrigin = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
const maxBytes = 65536;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const from = request.headers.get('Origin');
    const local = localOrigin.test(url.origin) && localOrigin.test(from);
    if (url.pathname !== '/submit') return new Response(null,{status:404});
    if (!local && !allowedOrigins.has(from)) return new Response(null,{status:403});
    const headers = {
      'Access-Control-Allow-Origin': from,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    };
    const respond = status => Response.json({ok:status===201},{status,headers});
    if (request.method === 'OPTIONS') return new Response(null, {status:204,headers});
    if (request.method !== 'POST') return respond(405);
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/x-www-form-urlencoded') return respond(415);
    const size = Number(request.headers.get('Content-Length'));
    if (!size || size > maxBytes) return respond(413);

    const {success} = await env.LIMITER.limit({key:request.headers.get('CF-Connecting-IP') || 'local'});
    if (!success) return respond(429);

    const form = new URLSearchParams(await request.text());
    const name = form.get('name')?.trim();
    const email = form.get('email')?.trim();
    const message = form.get('message')?.trim();
    if (form.get('website') || !name || name.length>100 || /[\r\n]/.test(name) ||
        !email || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !message || message.length>4000) return respond(400);

    const received = new Date().toISOString();
    try {
      await env.INBOX.put('message:'+received+':'+crypto.randomUUID(),
        JSON.stringify({received,name,email,message}));
    } catch {
      return respond(503);
    }
    if (request.headers.get('Accept')?.includes('text/html')) {
      return Response.redirect(from+'/thanks/',303);
    }
    return respond(201);
  },
};
