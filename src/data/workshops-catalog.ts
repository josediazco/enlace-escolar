export const WORKSHOP_CATEGORIES = [
  "Talleres para Docentes",
  "Talleres para Apoderados",
  "Talleres para Estudiantes",
] as const;

export type WorkshopCategory = (typeof WORKSHOP_CATEGORIES)[number];

export type Workshop = {
  id: string;
  category: WorkshopCategory;
  title: string;
  is_active: boolean;
  display_order: number;
  description?: string | null;
  modality?: string | null;
  methodology?: string | null;
};

const docentes = [
  "Difusión de actualización Reglamento Interno y Manual de Convivencia Educativa",
  "Ley TEA - Protocolo de actuación de abordaje de desregulación emocional y/o conductual",
  "Aula segura y su procedimiento",
  "Implementación de la Ley N° 21.809 sobre Convivencia, Buen Trato y Bienestar de las Comunidades Educativas",
  "Faltas, medidas disciplinarias y su procedimiento",
  "Gestión legal de la Convivencia Educativa",
  "Debido Proceso",
  "Ley Karin",
  "Técnicas de regulación emocional en aula",
  "Conociendo a mis apoderados",
  "Protocolos de actuación exigidos por la normativa y sus principios comunes",
  "Marco normativo de la inclusión",
  "Promoción de la Buena Convivencia Educativa y Solución Pacífica de Conflictos",
  "Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa",
  "TEA y discapacidad intelectual",
  "Necesidades educativas especiales",
  "Vulneración de derechos",
  "Aplicación de medidas formativas",
  "Marco normativo en Identidad de género y diversidad sexual",
  "Habilidades Socioemocionales y Mediación educativa",
  "Conociendo mi mundo emocional",
  "Estrategias para el manejo y cuidado de la voz",
  "Inducción Obligación de Informar D.S. 40 - art. 21",
  "Protocolo de riesgos psicosociales",
  "Psicología de la emergencia",
] as const;

const apoderados = [
  "Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa",
  "Responsabilidad penal adolescente y afectiva",
  "Comprender para decidir: Drogas y Alcohol",
  "Difusión de actualización Reglamento Interno y Manual de Convivencia Educativa",
  "Identidad de género y diversidad sexual: Marco normativo",
  "Acoso, violencia y maltrato en el contexto educativo",
  "Relaciones saludables y violencia en el pololeo",
  "Prevenir la deserción escolar",
] as const;

const estudiantes = [
  "Responsabilidad penal adolescente y afectiva",
  "Comprender para decidir: Drogas y Alcohol",
  "Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa",
  "La educación como llave de oportunidades",
  "Acoso, violencia y maltrato en el contexto educativo",
  "Relaciones saludables y violencia en el pololeo",
  "Prevenir la deserción escolar",
] as const;

function toWorkshops(
  category: WorkshopCategory,
  titles: readonly string[],
  prefix: string,
): Workshop[] {
  return titles.map((title, index) => ({
    id: `${prefix}-${index + 1}`,
    category,
    title,
    is_active: true,
    display_order: index + 1,
  }));
}

/** Catálogo de respaldo cuando Supabase aún no está configurado. */
export const SAMPLE_WORKSHOPS: Workshop[] = [
  ...toWorkshops("Talleres para Docentes", docentes, "docentes"),
  ...toWorkshops("Talleres para Apoderados", apoderados, "apoderados"),
  ...toWorkshops("Talleres para Estudiantes", estudiantes, "estudiantes"),
];

export function isWorkshopCategory(value: string): value is WorkshopCategory {
  return (WORKSHOP_CATEGORIES as readonly string[]).includes(value);
}

export function workshopsByCategory(
  workshops: Workshop[],
  category: WorkshopCategory,
): Workshop[] {
  return workshops
    .filter((workshop) => workshop.category === category && workshop.is_active)
    .sort((a, b) => a.display_order - b.display_order);
}
