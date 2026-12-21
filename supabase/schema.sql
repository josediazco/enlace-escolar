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
