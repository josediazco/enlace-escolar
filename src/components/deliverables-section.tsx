const DELIVERABLES = [
  {
    title: "Programa / Ficha técnica del taller",
    description:
      "Documento con objetivo específico (vinculado al Plan de Gestión de Convivencia), contenidos abordados, metodología, curso/estamento destinatario, fecha, lugar y nombre / credenciales del relator responsable.",
  },
  {
    title: "Lista de asistencia firmada",
    description:
      "Registro con nombre, curso/cargo y firma de los participantes (o firma del docente a cargo del curso en el caso de niños pequeños, más registro del equipo directivo/convivencia presente).",
  },
  {
    title: "Material utilizado",
    description:
      "Presentación (PDF/PPT), guías de trabajo o dípticos entregados a docentes, estudiantes o apoderados durante el taller.",
  },
  {
    title: "Registro fotográfico panorámico",
    description:
      "Fotografías del desarrollo de la jornada (cuidando no exponer primeros planos identificables de rostros de menores sin autorización).",
  },
  {
    title: "Informe breve de ejecución y evaluación",
    description:
      "Reporte post-taller elaborado por el relator con resultados de la encuesta de satisfacción o clima observado durante la sesión, firmado por el relator responsable.",
  },
  {
    title: "Respaldo administrativo",
    description:
      "Cotización aprobada, orden de compra y factura o boleta electrónica.",
  },
] as const;

export function DeliverablesSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#1E6F6D] uppercase">
            Respaldo para fiscalización
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2A44] sm:text-4xl">
            Entregables que incluye nuestro servicio
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-[#1E293B]/85">
            Según las Orientaciones para la implementación de la Ley N° 21.809
            publicadas por el MINEDUC y la SUPEREDUC, &quot;lo que no está
            documentado, para efectos del Plan, no ocurrió&quot;.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-[#1E293B]/85">
            Por eso nuestro servicio incluye la entrega de una carpeta (física y
            digital) con evidencia por cada actividad realizada.
          </p>
          <p className="mt-6 inline-flex rounded-xl bg-[#0F2A44] px-4 py-2 text-sm font-semibold text-white">
            Dossier de Evidencia listo para SUPEREDUC
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {DELIVERABLES.map((item, index) => (
            <li
              key={item.title}
              className="flex gap-4 rounded-2xl bg-[#F8FAFC] p-5 shadow-sm ring-1 ring-[#0F2A44]/8"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1E6F6D] text-sm font-semibold text-white">
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#0F2A44]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#1E293B]/80">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
