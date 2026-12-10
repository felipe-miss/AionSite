import { Container } from "@/src/components/ui/Container";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

const preguntas = [
  {
    pregunta: "¿Cuánto tiempo tarda en estar listo mi sitio web?",
    respuesta:
      "El tiempo depende del alcance y de la rapidez con la que reunamos tus materiales. Después de conocer tu negocio, te compartimos un calendario claro para avanzar desde la estructura hasta la publicación.",
  },
  {
    pregunta: "¿Qué incluye el servicio de AionSite?",
    respuesta:
      "Incluye la planeación de la página, diseño adaptado a tu marca, desarrollo responsive para celular y computadora, configuración básica para buscadores y acompañamiento durante la entrega.",
  },
  {
    pregunta: "¿Quién se encarga del mantenimiento después de publicar?",
    respuesta:
      "Podemos apoyarte con actualizaciones, ajustes de contenido y mejoras posteriores. También te explicamos lo necesario para que puedas administrar las partes sencillas de tu sitio con confianza.",
  },
  {
    pregunta: "¿AionSite puede ayudarme a registrar o conectar mi dominio?",
    respuesta:
      "Sí. Te orientamos para elegir un dominio disponible y conectar el que ya tengas con tu sitio. El registro y la renovación del dominio se realizan a nombre de tu negocio.",
  },
  {
    pregunta: "¿Cómo funcionan los pagos del proyecto?",
    respuesta:
      "Definimos el alcance y las etapas antes de comenzar. El esquema de pago se acuerda de forma transparente según el proyecto, con cada entrega y condición claramente explicadas.",
  },
] as const;

export function PreguntasFrecuentes() {
  return (
    <section id="preguntas" className="bg-slate-950 py-24">
      <Container>
        <SectionHeading
          title="Preguntas frecuentes"
          subtitle="Resolvemos las dudas más comunes sobre crear y mantener un sitio web para tu negocio en Ciudad del Carmen."
        />

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {preguntas.map(({ pregunta, respuesta }) => (
            <details
              key={pregunta}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-white font-semibold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
                <span>{pregunta}</span>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-500 text-lg leading-none text-white"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-5 text-slate-300">{respuesta}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
