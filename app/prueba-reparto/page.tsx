import type { Metadata } from "next";
import { Encabezado } from "@/src/components/prueba-reparto/Encabezado";
import { Beneficios } from "@/src/components/prueba-reparto/Beneficios";
import { Precios } from "@/src/components/prueba-reparto/Precios";
import { Testimonios } from "@/src/components/prueba-reparto/Testimonios";
import { PreguntasFrecuentes } from "@/src/components/prueba-reparto/PreguntasFrecuentes";

// Página de prueba del reparto Claude + Codex (no se indexa).
// Claude: encabezado, beneficios y precios. Codex: testimonios y preguntas frecuentes.
export const metadata: Metadata = {
  title: "Prueba de reparto | AionSite",
  description: "Página de prueba interna: secciones hechas en paralelo por Claude y Codex.",
  robots: { index: false, follow: false },
};

export default function PruebaRepartoPage() {
  return (
    <main>
      <Encabezado />
      <Beneficios />
      <Precios />
      <Testimonios />
      <PreguntasFrecuentes />
    </main>
  );
}
