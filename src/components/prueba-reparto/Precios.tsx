import { Check } from "lucide-react";
import { Container } from "@/src/components/ui/Container";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

// Página de prueba del reparto Claude + Codex. Parte de Claude.
// Precios de ejemplo para la prueba: no son la lista oficial de AionSite.
const planes = [
  { nombre: "Básico", precio: "Desde $X,XXX", para: "Para empezar a tener presencia", incluye: ["Hasta 3 páginas", "Botón de WhatsApp", "SSL y dominio"], destacado: false },
  { nombre: "Negocio", precio: "Desde $X,XXX", para: "Para conseguir más contactos", incluye: ["Hasta 6 páginas", "SEO local", "Formulario de contacto", "1 mes de mantenimiento"], destacado: true },
  { nombre: "Tienda", precio: "Desde $X,XXX", para: "Para vender en línea", incluye: ["Catálogo y carrito", "Pagos en línea", "Hasta 8 páginas"], destacado: false },
];

export function Precios() {
  return (
    <section id="precios" className="bg-slate-950 py-24">
      <Container>
        <SectionHeading title="Planes y precios" subtitle="Precios de ejemplo para esta página de prueba." />
        <div className="grid gap-6 md:grid-cols-3">
          {planes.map((plan) => (
            <article
              key={plan.nombre}
              className={
                "flex flex-col rounded-2xl border p-6 " +
                (plan.destacado ? "border-blue-500 bg-blue-500/[0.07]" : "border-white/10 bg-white/[0.03]")
              }
            >
              {plan.destacado && (
                <p className="mb-3 self-start rounded-full bg-blue-500 px-3 py-0.5 text-xs font-semibold text-white">
                  El más elegido
                </p>
              )}
              <h3 className="text-xl font-semibold text-white">{plan.nombre}</h3>
              <p className="mt-1 text-slate-300">{plan.para}</p>
              <p className="mt-5 text-3xl font-bold text-white">{plan.precio}</p>
              <ul className="mt-6 space-y-3">
                {plan.incluye.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-300">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
