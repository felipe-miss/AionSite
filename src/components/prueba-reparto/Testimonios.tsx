import { Container } from "@/src/components/ui/Container";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

const testimonios = [
  {
    cita:
      "Ahora nuestros clientes encuentran la información que necesitan y nos contactan con mucha más facilidad.",
    nombre: "Mariana López",
    giro: "Consultoría de servicios profesionales",
  },
  {
    cita:
      "AionSite entendió nuestro negocio y convirtió nuestras ideas en un sitio claro, rápido y fácil de actualizar.",
    nombre: "Jorge Ramírez",
    giro: "Comercio local",
  },
  {
    cita:
      "El proceso fue cercano y ordenado. Hoy tenemos una presencia digital que refleja mejor la calidad de nuestro trabajo.",
    nombre: "Patricia Méndez",
    giro: "Servicios para el hogar",
  },
] as const;

export function Testimonios() {
  return (
    <section id="testimonios" className="bg-slate-950 py-24">
      <Container>
        <SectionHeading
          title="Lo que dicen nuestros clientes"
          subtitle="Historias de negocios que dieron el siguiente paso con una presencia digital más clara."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonios.map((testimonio) => (
            <article
              key={testimonio.nombre}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div
                className="mb-6 flex items-center gap-1 text-blue-400"
                role="img"
                aria-label="5 de 5"
              >
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
                <span aria-hidden="true">★</span>
              </div>
              <blockquote className="text-slate-300">“{testimonio.cita}”</blockquote>
              <footer className="mt-6">
                <p className="font-semibold text-white">{testimonio.nombre}</p>
                <p className="mt-1 text-sm text-slate-400">{testimonio.giro}</p>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
