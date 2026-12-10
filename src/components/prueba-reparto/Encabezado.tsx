import { Container } from "@/src/components/ui/Container";

// Página de prueba del reparto Claude + Codex. Parte de Claude.
export function Encabezado() {
  return (
    <section id="inicio" className="bg-slate-950 pb-20 pt-32 md:pt-40">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-block rounded-full border border-white/10 bg-white/[0.03] px-4 py-1 text-sm text-blue-400">
            Sitios web para negocios en Ciudad del Carmen
          </p>
          <h1 className="text-heading-fluid font-display font-bold text-white">
            Un sitio web que trabaja para tu negocio todos los días
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Diseñamos sitios rápidos, claros y fáciles de encontrar en Google, para que más clientes te contacten por
            WhatsApp o por correo.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#precios"
              className="rounded-full bg-blue-500 px-7 py-3 font-semibold text-white transition-colors hover:bg-blue-400"
            >
              Ver precios
            </a>
            <a
              href="#preguntas"
              className="rounded-full border border-white/15 px-7 py-3 font-semibold text-white transition-colors hover:border-white/30"
            >
              Resolver dudas
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
