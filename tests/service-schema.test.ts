import assert from "node:assert/strict";
import test from "node:test";
import { buildServiceSchema } from "../src/lib/service-schema";
import { webDesignConfig, ecommerceConfig, seoMexicoConfig } from "../src/components/local/configs";

test("service entities reuse visible copy and link to the existing organization", () => {
  const schemas = [webDesignConfig, ecommerceConfig, seoMexicoConfig].map(config => {
    const schema = buildServiceSchema({ path: config.path, name: config.eyebrow, description: config.description });
    assert.equal(schema["@type"], "Service");
    assert.equal(schema.name, config.eyebrow);
    assert.equal(schema.description, config.description);
    assert.equal(schema.url, `https://aionsite.com.mx${config.path}`);
    assert.equal(schema.provider["@id"], "https://aionsite.com.mx/#organization");
    assert.deepEqual(schema.areaServed, { "@type": "Country", name: "México" });
    assert.ok(!("aggregateRating" in schema) && !("offers" in schema));
    return schema;
  });
  assert.equal(new Set(schemas.map(schema => schema["@id"])).size, 3);
});

test("service URLs follow managed canonical routes", () => {
  const schema = buildServiceSchema({ path: "/productos/", name: "Servicio", description: "Descripción" });
  assert.equal(schema.url, "https://aionsite.com.mx/cotizar-proyecto/");
  assert.equal(schema["@id"], `${schema.url}#service`);
});
