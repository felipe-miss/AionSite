import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
import { homeServices } from "../src/data/home-services";
import { buildHomeServiceSchema } from "../src/lib/home-service-schema";

test("homepage service entities match visible copy and dedicated destinations", () => {
  const schema = buildHomeServiceSchema();
  assert.equal(schema.itemListElement.length, 3);
  schema.itemListElement.forEach((entry, index) => {
    const service = homeServices[index];
    assert.equal(entry.position, index + 1);
    assert.equal(entry.item.name, service.name);
    assert.equal(entry.item.description, service.text);
    assert.equal(entry.item.url, `https://aionsite.com.mx${service.href}`);
    assert.ok(existsSync(`app${service.href}page.tsx`));
  });
});

test("llms guide uses public existing routes and excludes private endpoints", () => {
  const text = readFileSync("public/llms.txt", "utf8");
  assert.match(text, /^# AionSite\n\n> /);
  assert.doesNotMatch(text, /\/(admin|api|clientes)\//);
  for (const [, href] of text.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
    const url = new URL(href);
    assert.equal(url.origin, "https://aionsite.com.mx");
    assert.ok(existsSync(url.pathname === "/sitemap.xml" ? "app/sitemap.xml/route.ts" : url.pathname === "/" ? "app/page.tsx" : `app${url.pathname}page.tsx`), href);
  }
});
