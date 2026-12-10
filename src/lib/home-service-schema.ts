import { homeServices } from "@/src/data/home-services";
import { buildServiceSchema } from "@/src/lib/service-schema";

export function buildHomeServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios de AionSite",
    itemListElement: homeServices.filter(service => !service.href.includes("#")).map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: buildServiceSchema({ path: service.href, name: service.name, description: service.text }),
    })),
  };
}
