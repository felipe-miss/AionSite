import assert from "node:assert/strict";
import test from "node:test";
import { forwardContactToLeads } from "../src/lib/leads/contact-form";

const input = { name: "Ana", email: "ana@example.com", message: "Hola", page: "/contacto" };
const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  delete process.env.LEADS_CONTACT_FORM_SECRET;
  delete process.env.LEADS_CONTACT_FORM_URL;
});

test("omite el reenvío sin secreto", async () => {
  delete process.env.LEADS_CONTACT_FORM_SECRET;
  const result = await forwardContactToLeads(input);
  assert.deepEqual(result, { skipped: true });
});

test("reenvía y devuelve el prospectId con respuesta 200", async () => {
  process.env.LEADS_CONTACT_FORM_SECRET = "secret";
  process.env.LEADS_CONTACT_FORM_URL = "https://leads.test/contact-form";
  let request: RequestInit | undefined;
  globalThis.fetch = async (_url, init) => {
    request = init;
    return new Response(JSON.stringify({ ok: true, prospectId: "prospect-1", created: true }), { status: 200 });
  };

  const result = await forwardContactToLeads(input);
  assert.deepEqual(result, { ok: true, prospectId: "prospect-1" });
  assert.equal(request?.method, "POST");
  assert.equal((request?.headers as Record<string, string>).Authorization, "Bearer secret");
  assert.deepEqual(JSON.parse(String(request?.body)), input);
});

test("devuelve ok:false ante 500 sin lanzar", async () => {
  process.env.LEADS_CONTACT_FORM_SECRET = "secret";
  globalThis.fetch = async () => new Response(null, { status: 500 });
  await assert.doesNotReject(async () => {
    assert.deepEqual(await forwardContactToLeads(input), { ok: false, status: 500 });
  });
});

test("devuelve ok:false ante timeout abortado sin lanzar", async () => {
  process.env.LEADS_CONTACT_FORM_SECRET = "secret";
  globalThis.fetch = async (_url, init) => {
    assert.ok(init?.signal);
    throw new DOMException("The operation was aborted", "AbortError");
  };
  await assert.doesNotReject(async () => {
    assert.deepEqual(await forwardContactToLeads(input), { ok: false });
  });
});
