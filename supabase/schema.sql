-- Enlace Escolar — esquema listo para el SQL Editor de Supabase
-- Ejecutar una sola vez en un proyecto nuevo.

create extension if not exists pgcrypto;

create table if not exists public.workshops (
  id uuid primary key default gen_random_uuid(),
  category text not null
    check (category in (
      'Talleres para Docentes',
      'Talleres para Apoderados',
      'Talleres para Estudiantes'
    )),
  title text not null,
  description text,
  modality text not null default 'Presencial',
  methodology text,
  is_active boolean default true,
  display_order int default 0,
  created_at timestamptz default now(),
  unique (category, title)
);

create index if not exists workshops_active_category_order_idx
  on public.workshops (is_active, category, display_order);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  school text not null,
  email text not null,
  role text check (role in (
    'Encargado/a de Convivencia',
    'Directivo / Orientación',
    'Centro de Padres (CPA)',
    'Docente',
    'Apoderado',
    'Otro'
  )),
  workshop_category text not null,
  selected_workshops text[] not null,
  consent_accepted boolean not null default true,
  created_at timestamptz default now(),
  constraint quote_requests_consent_required check (consent_accepted = true),
  constraint quote_requests_workshops_required check (cardinality(selected_workshops) >= 1)
);

create index if not exists quote_requests_created_at_idx
  on public.quote_requests (created_at desc);

alter table public.workshops enable row level security;
alter table public.quote_requests enable row level security;

revoke all on table public.workshops from anon, authenticated, public;
revoke all on table public.quote_requests from anon, authenticated, public;

grant select on table public.workshops to anon, authenticated;
grant select, insert, update, delete on table public.workshops to service_role;
grant select, insert, update, delete on table public.quote_requests to service_role;

drop policy if exists "Public can read active workshops" on public.workshops;
create policy "Public can read active workshops"
  on public.workshops
  for select
  to anon, authenticated
  using (is_active = true);

-- quote_requests: sin políticas públicas.
-- Solo el backend, con service_role, inserta y lee solicitudes.
--
-- Si la tabla ya existe con el CHECK anterior, actualizar el rol sin borrar datos:
-- alter table public.quote_requests drop constraint if exists quote_requests_role_check;
-- alter table public.quote_requests
--   add constraint quote_requests_role_check
--   check (role in (
--     'Encargado/a de Convivencia',
--     'Directivo / Orientación',
--     'Centro de Padres (CPA)',
--     'Docente',
--     'Apoderado',
--     'Otro'
--   ));

insert into public.workshops (category, title, display_order) values
  ('Talleres para Docentes', 'Difusión de actualización Reglamento Interno y Manual de Convivencia Educativa', 1),
  ('Talleres para Docentes', 'Ley TEA - Protocolo de actuación de abordaje de desregulación emocional y/o conductual', 2),
  ('Talleres para Docentes', 'Aula segura y su procedimiento', 3),
  ('Talleres para Docentes', 'Implementación de la Ley N° 21.809 sobre Convivencia, Buen Trato y Bienestar de las Comunidades Educativas', 4),
  ('Talleres para Docentes', 'Faltas, medidas disciplinarias y su procedimiento', 5),
  ('Talleres para Docentes', 'Gestión legal de la Convivencia Educativa', 6),
  ('Talleres para Docentes', 'Debido Proceso', 7),
  ('Talleres para Docentes', 'Ley Karin', 8),
  ('Talleres para Docentes', 'Técnicas de regulación emocional en aula', 9),
  ('Talleres para Docentes', 'Conociendo a mis apoderados', 10),
  ('Talleres para Docentes', 'Protocolos de actuación exigidos por la normativa y sus principios comunes', 11),
  ('Talleres para Docentes', 'Marco normativo de la inclusión', 12),
  ('Talleres para Docentes', 'Promoción de la Buena Convivencia Educativa y Solución Pacífica de Conflictos', 13),
  ('Talleres para Docentes', 'Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa', 14),
  ('Talleres para Docentes', 'TEA y discapacidad intelectual', 15),
  ('Talleres para Docentes', 'Necesidades educativas especiales', 16),
  ('Talleres para Docentes', 'Vulneración de derechos', 17),
  ('Talleres para Docentes', 'Aplicación de medidas formativas', 18),
  ('Talleres para Docentes', 'Marco normativo en Identidad de género y diversidad sexual', 19),
  ('Talleres para Docentes', 'Habilidades Socioemocionales y Mediación educativa', 20),
  ('Talleres para Docentes', 'Conociendo mi mundo emocional', 21),
  ('Talleres para Docentes', 'Estrategias para el manejo y cuidado de la voz', 22),
  ('Talleres para Docentes', 'Inducción Obligación de Informar D.S. 40 - art. 21', 23),
  ('Talleres para Docentes', 'Protocolo de riesgos psicosociales', 24),
  ('Talleres para Docentes', 'Psicología de la emergencia', 25),
  ('Talleres para Apoderados', 'Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa', 1),
  ('Talleres para Apoderados', 'Responsabilidad penal adolescente y afectiva', 2),
  ('Talleres para Apoderados', 'Comprender para decidir: Drogas y Alcohol', 3),
  ('Talleres para Apoderados', 'Difusión de actualización Reglamento Interno y Manual de Convivencia Educativa', 4),
  ('Talleres para Apoderados', 'Identidad de género y diversidad sexual: Marco normativo', 5),
  ('Talleres para Apoderados', 'Acoso, violencia y maltrato en el contexto educativo', 6),
  ('Talleres para Apoderados', 'Relaciones saludables y violencia en el pololeo', 7),
  ('Talleres para Apoderados', 'Prevenir la deserción escolar', 8),
  ('Talleres para Estudiantes', 'Responsabilidad penal adolescente y afectiva', 1),
  ('Talleres para Estudiantes', 'Comprender para decidir: Drogas y Alcohol', 2),
  ('Talleres para Estudiantes', 'Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa', 3),
  ('Talleres para Estudiantes', 'La educación como llave de oportunidades', 4),
  ('Talleres para Estudiantes', 'Acoso, violencia y maltrato en el contexto educativo', 5),
  ('Talleres para Estudiantes', 'Relaciones saludables y violencia en el pololeo', 6),
  ('Talleres para Estudiantes', 'Prevenir la deserción escolar', 7)
on conflict (category, title) do nothing;

-- Detalle de talleres: descripcion, modalidad y metodologia.
-- 2. Actualizar Talleres para Docentes
UPDATE workshops SET
  description = 'Revisión práctica de las últimas actualizaciones del Reglamento Interno y Manual de Convivencia Escolar, asegurando su correcta aplicación y difusión en la comunidad educativa.',
  modality = 'Presencial',
  methodology = 'Expositivo-participativo con análisis de casos y pauta de verificación normativa.'
WHERE category = 'Talleres para Docentes' AND title = 'Difusión de actualización Reglamento Interno y Manual de Convivencia Educativa';

UPDATE workshops SET
  description = 'Herramientas concretas para aplicar el protocolo DEC ante episodios de desregulación emocional o conductual en el marco de la Ley TEA, priorizando la contención y el resguardo.',
  modality = 'Presencial',
  methodology = 'Estudio de casos reales, simulación de roles y hoja de ruta de intervención.'
WHERE category = 'Talleres para Docentes' AND title = 'Ley TEA - Protocolo de actuación de abordaje de desregulación emocional y/o conductual';

UPDATE workshops SET
  description = 'Aplicación correcta de los procedimientos de Aula Segura: causales, plazos, debido proceso y documentación obligatoria ante faltas gravísimas.',
  modality = 'Presencial',
  methodology = 'Análisis jurídico-práctico de expedientes y taller de redacción de actas.'
WHERE category = 'Talleres para Docentes' AND title = 'Aula segura y su procedimiento';

UPDATE workshops SET
  description = 'Claves operativas para implementar la Ley N° 21.809 en el colegio, articulando el Plan de Gestión de Convivencia Educativa con evidencias auditables por SUPEREDUC.',
  modality = 'Presencial',
  methodology = 'Exposición normativa con matriz de cumplimiento y revisión de entregables.'
WHERE category = 'Talleres para Docentes' AND title LIKE 'Implementación de la Ley N%21.809%';

UPDATE workshops SET
  description = 'Diferenciación clara entre faltas leves, graves y gravísimas, aplicación proporcional de medidas disciplinarias y correcta trazabilidad del procedimiento.',
  modality = 'Presencial',
  methodology = 'Taller práctico de clasificación de situaciones y revisión de flujogramas.'
WHERE category = 'Talleres para Docentes' AND title = 'Faltas, medidas disciplinarias y su procedimiento';

UPDATE workshops SET
  description = 'Visión integral de las obligaciones legales del establecimiento en materia de convivencia escolar para prevenir observaciones, sumarios y sanciones administrativas.',
  modality = 'Presencial',
  methodology = 'Expositivo-reflexivo con análisis de jurisprudencia y resoluciones SUPEREDUC.'
WHERE category = 'Talleres para Docentes' AND title = 'Gestión legal de la Convivencia Educativa';

UPDATE workshops SET
  description = 'Estándares mínimos del debido proceso en procedimientos disciplinarios escolares: notificación, descargos, proporcionalidad, apelación y registro documental.',
  modality = 'Presencial',
  methodology = 'Revisión paso a paso de expedientes modelo y detección de errores frecuentes.'
WHERE category = 'Talleres para Docentes' AND title = 'Debido Proceso';

UPDATE workshops SET
  description = 'Alcances de la Ley Karin en comunidades educativas: prevención del acoso laboral y sexual, canales de denuncia, resguardo y medidas de investigación.',
  modality = 'Presencial',
  methodology = 'Charla técnica participativa con ejemplos aplicados al contexto escolar.'
WHERE category = 'Talleres para Docentes' AND title = 'Ley Karin';

UPDATE workshops SET
  description = 'Estrategias prácticas de contención y regulación grupal para mantener un ambiente propicio para el aprendizaje frente a situaciones de tensión en sala.',
  modality = 'Presencial',
  methodology = 'Taller vivencial con ejercicios prácticos y dinámicas aplicables en aula.'
WHERE category = 'Talleres para Docentes' AND title = 'Técnicas de regulación emocional en aula';

UPDATE workshops SET
  description = 'Herramientas comunicacionales para fortalecer la alianza familia-escuela, manejar entrevistas difíciles y construir acuerdos efectivos con apoderados.',
  modality = 'Presencial',
  methodology = 'Role-playing de entrevistas y pautas de comunicación asertiva.'
WHERE category = 'Talleres para Docentes' AND title = 'Conociendo a mis apoderados';

UPDATE workshops SET
  description = 'Revisión de los protocolos obligatorios exigidos por la normativa educacional chilena y sus principios comunes de actuación, plazos y registro.',
  modality = 'Presencial',
  methodology = 'Expositivo-práctico con mapa resumen de protocolos y checklist de cumplimiento.'
WHERE category = 'Talleres para Docentes' AND title = 'Protocolos de actuación exigidos por la normativa y sus principios comunes';

UPDATE workshops SET
  description = 'Principios legales de inclusión y no discriminación en establecimientos educacionales, orientados a garantizar trayectorias educativas respetuosas.',
  modality = 'Presencial',
  methodology = 'Análisis de normativa vigente y discusión guiada de casos cotidianos.'
WHERE category = 'Talleres para Docentes' AND title = 'Marco normativo de la inclusión';

UPDATE workshops SET
  description = 'Estrategias preventivas y de mediación escolar para fomentar el buen trato, el respeto mutuo y la resolución pacífica de conflictos entre pares.',
  modality = 'Presencial',
  methodology = 'Dinámicas colaborativas, ejercicios de mediación y diseño de acuerdos de curso.'
WHERE category = 'Talleres para Docentes' AND title = 'Promoción de la Buena Convivencia Educativa y Solución Pacífica de Conflictos';

UPDATE workshops SET
  description = 'Abordaje normativo y pedagógico del uso de celulares y tecnologías en el colegio, prevención de ciberacoso y promoción de una ciudadanía digital responsable.',
  modality = 'Presencial',
  methodology = 'Expositivo-participativo con análisis de riesgos digitales y propuestas de regulación.'
WHERE category = 'Talleres para Docentes' AND title = 'Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa';

UPDATE workshops SET
  description = 'Orientaciones prácticas para el acompañamiento escolar, adecuaciones de trato y coordinación con familias de estudiantes con TEA o discapacidad intelectual.',
  modality = 'Presencial',
  methodology = 'Taller informativo-aplicado con estrategias concretas de aula e inclusión.'
WHERE category = 'Talleres para Docentes' AND title = 'TEA y discapacidad intelectual';

UPDATE workshops SET
  description = 'Sensibilización y estrategias de apoyo para atender la diversidad en el aula desde un enfoque de derechos, equidad y trabajo colaborativo.',
  modality = 'Presencial',
  methodology = 'Expositivo-práctico con análisis de barreras de aprendizaje y participación.'
WHERE category = 'Talleres para Docentes' AND title = 'Necesidades educativas especiales';

UPDATE workshops SET
  description = 'Identificación temprana de indicadores de vulneración de derechos, activación oportuna de redes de protección y correcto llenado de derivaciones.',
  modality = 'Presencial',
  methodology = 'Análisis de señales de alerta, revisión de flujogramas y estudio de casos.'
WHERE category = 'Talleres para Docentes' AND title = 'Vulneración de derechos';

UPDATE workshops SET
  description = 'Diseño e implementación de medidas formativas y reparatorias que promuevan el aprendizaje de la responsabilidad por sobre el enfoque meramente punitivo.',
  modality = 'Presencial',
  methodology = 'Taller práctico de elaboración de planes formativos y seguimiento.'
WHERE category = 'Talleres para Docentes' AND title = 'Aplicación de medidas formativas';

UPDATE workshops SET
  description = 'Lineamientos normativos de la circular de estudiantes trans y enfoque de no discriminación por identidad de género y diversidad sexual.',
  modality = 'Presencial',
  methodology = 'Exposición normativa respetuosa con espacio de preguntas y casos prácticos.'
WHERE category = 'Talleres para Docentes' AND title LIKE 'Marco normativo en Identidad de género y diversidad sexual%';

UPDATE workshops SET
  description = 'Fortalecimiento de competencias comunicacionales y técnicas de mediación educativa para intervenir constructivamente en conflictos escolares.',
  modality = 'Presencial',
  methodology = 'Taller vivencial con ejercicios de escucha activa y simulación de mediación.'
WHERE category = 'Talleres para Docentes' AND title = 'Habilidades Socioemocionales y Mediación educativa';

UPDATE workshops SET
  description = 'Espacio de autocuidado y reconocimiento emocional orientado a prevenir el desgaste profesional y fortalecer el bienestar del equipo docente.',
  modality = 'Presencial',
  methodology = 'Dinámicas reflexivas y herramientas breves de autocuidado cotidiano.'
WHERE category = 'Talleres para Docentes' AND title = 'Conociendo mi mundo emocional';

UPDATE workshops SET
  description = 'Pautas de higiene vocal, respiración y proyección para prevenir la fatiga vocal y disfonías en profesionales que trabajan intensivamente con su voz.',
  modality = 'Presencial',
  methodology = 'Teórico-práctico con ejercicios guiados de cuidado y técnica vocal.'
WHERE category = 'Talleres para Docentes' AND title = 'Estrategias para el manejo y cuidado de la voz';

UPDATE workshops SET
  description = 'Capacitación sobre riesgos inherentes a la labor docente, medidas preventivas y obligaciones legales establecidas en el Decreto Supremo N° 40.',
  modality = 'Presencial',
  methodology = 'Exposición técnica con revisión de matriz de riesgos y registro de asistencia.'
WHERE category = 'Talleres para Docentes' AND title = 'Inducción Obligación de Informar D.S. 40 - art. 21';

UPDATE workshops SET
  description = 'Revisión de factores de riesgo psicosocial en el entorno laboral educativo y acciones preventivas para proteger la salud mental del equipo.',
  modality = 'Presencial',
  methodology = 'Expositivo-participativo con diagnóstico grupal de factores protectores.'
WHERE category = 'Talleres para Docentes' AND title = 'Protocolo de riesgos psicosociales';

UPDATE workshops SET
  description = 'Pautas de primera ayuda psicológica y contención básica para actuar con calma y orden ante situaciones críticas o emergencias en la escuela.',
  modality = 'Presencial',
  methodology = 'Taller aplicado con protocolo de acción rápida y análisis de escenarios.'
WHERE category = 'Talleres para Docentes' AND title = 'Psicología de la emergencia';

-- 3. Actualizar Talleres para Apoderados
UPDATE workshops SET
  description = 'Orientaciones prácticas para familias sobre normas de uso de celulares en casa y en el colegio, prevención de ciberacoso y acompañamiento digital.',
  modality = 'Presencial',
  methodology = 'Charla participativa con guía práctica de acuerdos familiares digitales.'
WHERE category = 'Talleres para Apoderados' AND title = 'Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa';

UPDATE workshops SET
  description = 'Información clara sobre la Ley de Responsabilidad Penal Adolescente (RPA), consecuencias legales de conductas de riesgo y crianza basada en límites afectivos.',
  modality = 'Presencial',
  methodology = 'Expositivo-reflexivo con casos reales y espacio abierto de conversación.'
WHERE category = 'Talleres para Apoderados' AND title = 'Responsabilidad penal adolescente y afectiva';

UPDATE workshops SET
  description = 'Herramientas para prevenir el consumo de alcohol y otras drogas en niños y adolescentes, detectando señales tempranas y fortaleciendo el diálogo familiar.',
  modality = 'Presencial',
  methodology = 'Conversatorio informativo con pautas de comunicación preventiva en casa.'
WHERE category = 'Talleres para Apoderados' AND title = 'Comprender para decidir: Drogas y Alcohol';

UPDATE workshops SET
  description = 'Socialización clara del Reglamento Interno y Manual de Convivencia Escolar para alinear deberes, derechos y canales de comunicación con el colegio.',
  modality = 'Presencial',
  methodology = 'Expositivo-dialogado con resumen práctico de normas y conductos regulares.'
WHERE category = 'Talleres para Apoderados' AND title = 'Difusión de actualización Reglamento Interno y Manual de Convivencia Educativa';

UPDATE workshops SET
  description = 'Marco normativo de respeto, inclusión y no discriminación en contextos escolares, promoviendo un diálogo informado y respetuoso desde las familias.',
  modality = 'Presencial',
  methodology = 'Charla informativa con foco en normativa vigente y convivencia respetuosa.'
WHERE category = 'Talleres para Apoderados' AND title LIKE 'Identidad de género y diversidad sexual%';

UPDATE workshops SET
  description = 'Cómo identificar señales de bullying o maltrato escolar, acompañar adecuadamente a los hijos y activar oportunamente los protocolos del establecimiento.',
  modality = 'Presencial',
  methodology = 'Taller participativo con guía de detección y pasos de acción conjunta.'
WHERE category = 'Talleres para Apoderados' AND title LIKE 'Acoso, violencia y maltrato en el contexto educativ%';

UPDATE workshops SET
  description = 'Herramientas para orientar a adolescentes sobre vínculos sanos, respeto mutuo y detección temprana de dinámicas de control o violencia en el pololeo.',
  modality = 'Presencial',
  methodology = 'Conversatorio guiado con ejemplos cotidianos y señales de alerta.'
WHERE category = 'Talleres para Apoderados' AND title = 'Relaciones saludables y violencia en el pololeo';

UPDATE workshops SET
  description = 'Factores protectores familiares que favorecen la asistencia, la motivación escolar y la continuidad de los estudios en todas las etapas educativas.',
  modality = 'Presencial',
  methodology = 'Taller reflexivo con estrategias concretas de apoyo familiar al estudio.'
WHERE category = 'Talleres para Apoderados' AND title = 'Prevenir la deserción escolar';

-- 4. Actualizar Talleres para Estudiantes
UPDATE workshops SET
  description = 'Espacio educativo sobre autocuidado, toma de decisiones responsables y consecuencias legales y personales de las conductas que vulneran a otros.',
  modality = 'Presencial',
  methodology = 'Dinámica participativa con análisis de casos cercanos a la realidad juvenil.'
WHERE category = 'Talleres para Estudiantes' AND title = 'Responsabilidad penal adolescente y afectiva';

UPDATE workshops SET
  description = 'Información objetiva sobre mitos y riesgos del consumo de alcohol y drogas, fortaleciendo el pensamiento crítico y el cuidado entre pares.',
  modality = 'Presencial',
  methodology = 'Taller interactivo de preguntas, mitos/realidades y trabajo grupal.'
WHERE category = 'Talleres para Estudiantes' AND title = 'Comprender para decidir: Drogas y Alcohol';

UPDATE workshops SET
  description = 'Reflexión práctica sobre huella digital, privacidad, respeto en redes sociales y prevención del ciberacoso y el uso excesivo de pantallas.',
  modality = 'Presencial',
  methodology = 'Dinámica activa con ejemplos de redes sociales y acuerdos de curso.'
WHERE category = 'Talleres para Estudiantes' AND title = 'Uso de celulares y tecnologías en la escuela: normativa, riesgos digitales y convivencia educativa';

UPDATE workshops SET
  description = 'Instancia motivacional que conecta la permanencia escolar y el esfuerzo cotidiano con las metas personales y oportunidades futuras de cada estudiante.',
  modality = 'Presencial',
  methodology = 'Taller participativo de reflexión guiada y proyección de metas.'
WHERE category = 'Talleres para Estudiantes' AND title = 'La educación como llave de oportunidades';

UPDATE workshops SET
  description = 'Sensibilización sobre las consecuencias del acoso y el maltrato escolar, promoviendo la empatía, el buen trato y el rol activo del testigo protector.',
  modality = 'Presencial',
  methodology = 'Dinámicas grupales, análisis de situaciones y construcción de compromisos.'
WHERE category = 'Talleres para Estudiantes' AND title = 'Acoso, violencia y maltrato en el contexto educativo';

UPDATE workshops SET
  description = 'Identificación de señales de control, celos y violencia en las relaciones afectivas adolescentes, promoviendo vínculos basados en el respeto y el cuidado.',
  modality = 'Presencial',
  methodology = 'Taller dialógico con ejercicios de reconocimiento de límites saludables.'
WHERE category = 'Talleres para Estudiantes' AND title = 'Relaciones saludables y violencia en el pololeo';

UPDATE workshops SET
  description = 'Acompañamiento grupal orientado a fortalecer el sentido de pertenencia escolar, identificar redes de apoyo y superar barreras que alejan del estudio.',
  modality = 'Presencial',
  methodology = 'Actividades colaborativas y mapa de redes de apoyo dentro del colegio.'
WHERE category = 'Talleres para Estudiantes' AND title = 'Prevenir la deserción escolar';
