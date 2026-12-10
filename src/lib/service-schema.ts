import { resolvePageHref } from "@/src/lib/site-pages";

const SITE_URL = "https://aionsite.com.mx";

export function buildServiceSchema(service: { path: string; name: string; description: string }) {
  const url = new URL(resolvePageHref(service.path), SITE_URL).toString();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    description: service.description,
    url,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "México" },
  };
}
