import { ProcessAnimation } from "./process-animation/ProcessAnimation";

const HOME_STEPS = [
  { id: "entrevista", title: "Nos conocemos", detail: "1 hora, presencial" },
  { id: "diseno", title: "Diseño y presupuesto", detail: "2 a 3 encuentros" },
  { id: "pruebas", title: "Confección y pruebas", detail: "5 pruebas, cada 10 días" },
  { id: "entrega", title: "Tu vestido listo", detail: "15 días antes del evento" },
] as const;

export function Process() {
  return (
    <section id="proceso" aria-labelledby="process-heading" className="bg-accent">
      <ProcessAnimation steps={HOME_STEPS} />
    </section>
  );
}
