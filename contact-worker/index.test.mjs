import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.mjs";

const origin = "https://shaunfurtado.is-a.dev";
const body = new URLSearchParams({
  name: "Visitor",
  email: "visitor@example.com",
  message: "Hello!",
});
function send(path, method, forward, size = body.toString().length) {
  const request = new Request("https://contact.example" + path, {
    method,
    body: method === "POST" ? body : undefined,
    headers: {
      Origin: origin,
      Accept: "application/json",
      "Content-Length": String(size),
      Cookie: "secret=example",
      Authorization: "Bearer private",
      "CF-Connecting-IP": "192.0.2.1",
    },
  });
  return worker.fetch(request, { FORMS: { fetch: forward } });
}

test("forwards just the contact fields and required headers to Forms", async () => {
  const result = await send(
    "/submit?key=ignored",
    "POST",
    async (url, init) => {
      assert.equal(url, "https://contact.example/submit");
      const forwarded = new Request(url, init);
      assert.equal(forwarded.method, "POST");
      assert.equal(forwarded.headers.get("Origin"), origin);
      assert.equal(forwarded.headers.get("CF-Connecting-IP"), "192.0.2.1");
      assert.equal(forwarded.headers.has("Cookie"), false);
      assert.equal(forwarded.headers.has("Authorization"), false);
      assert.equal(await forwarded.text(), body.toString());
      assert.equal(init.redirect, "manual");
      return Response.json({ ok: true }, { status: 201 });
    },
  );
  assert.equal(result.status, 201);
  assert.deepEqual(await result.json(), { ok: true });
});

test("dashboard, login, inbox reads and oversized requests never reach the binding", async () => {
  for (const path of [
    "/",
    "/login",
    "/submissions",
    "/delete-submission",
    "/signup",
  ]) {
    assert.equal((await send(path, "POST", assert.fail)).status, 404);
  }
  assert.equal((await send("/submit", "GET", assert.fail)).status, 405);
  assert.equal((await send("/submit", "POST", assert.fail, 70000)).status, 413);
});

test("preserves preflight, redirects and errors from Forms", async () => {
  for (const status of [204, 303, 400, 403, 429, 503]) {
    const response = new Response(null, { status });
    assert.equal(
      await send(
        "/submit",
        status === 204 ? "OPTIONS" : "POST",
        () => response,
      ),
      response,
    );
  }
});
