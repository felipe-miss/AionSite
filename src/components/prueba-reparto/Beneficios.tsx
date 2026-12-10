import { Gauge, Search, Smartphone, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/src/components/ui/Container";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

// Página de prueba del reparto Claude + Codex. Parte de Claude.
const beneficios = [
  { icon: Gauge, titulo: "Carga rápida", texto: "Tu sitio abre en segundos, incluso con señal débil, para que nadie se vaya antes de verte." },
  { icon: Search, titulo: "Listo para Google", texto: "Títulos, descripciones y estructura pensados para que te encuentren en tu ciudad." },
  { icon: Smartphone, titulo: "Hecho para celular", texto: "La mayoría de tus clientes te busca desde el teléfono; ahí se ve y se usa perfecto." },
  { icon: MessageCircle, titulo: "Contacto directo", texto: "Botones de WhatsApp y formularios que llegan a tu correo, sin pasos de más." },
  { icon: ShieldCheck, titulo: "Seguro", texto: "Certificado SSL incluido y renovado solo, para que el navegador nunca te marque como inseguro." },
  { icon: Wrench, titulo: "Mantenimiento", texto: "Cambios, respaldos y revisiones mensuales para que tu sitio no se quede atrás." },
];

export function Beneficios() {
  return (
    <section id="beneficios" className="bg-slate-950 py-24">
      <Container>
        <SectionHeading title="Por qué un sitio con AionSite" subtitle="Lo importante, resuelto desde el primer día." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map(({ icon: Icon, titulo, texto }) => (
            <li key={titulo} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Icon aria-hidden="true" className="mb-4 h-7 w-7 text-blue-400" />
              <h3 className="font-semibold text-white">{titulo}</h3>
              <p className="mt-2 text-slate-300">{texto}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
