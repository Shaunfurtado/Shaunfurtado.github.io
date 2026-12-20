// Keep the original write-only address. Forms owns validation, storage and delivery.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/submit") return new Response(null, { status: 404 });
    if (!["POST", "OPTIONS"].includes(request.method))
      return new Response(null, { status: 405 });
    const headers = new Headers();
    for (const name of [
      "Origin",
      "Accept",
      "Content-Type",
      "CF-Connecting-IP",
    ]) {
      if (request.headers.has(name))
        headers.set(name, request.headers.get(name));
    }
    if (request.method === "POST") {
      const size = Number(request.headers.get("Content-Length"));
      if (!size || size > 65536) return new Response(null, { status: 413 });
    }
    url.search = "";
    return env.FORMS.fetch(url.href, {
      method: request.method,
      headers,
      body: request.method === "POST" ? await request.arrayBuffer() : undefined,
      redirect: "manual",
    });
  },
};
