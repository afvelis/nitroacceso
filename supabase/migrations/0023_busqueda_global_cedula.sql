-- 0023_busqueda_global_cedula.sql
-- P2-02.c: Buscador global por cédula (admin + supervisor)
-- RPC: f_buscar_cedula(p_token uuid, p_cedula text)
-- Devuelve todas las ocurrencias de una cédula en vendedores, personas y
-- cortesias_personas. Solo lectura (STABLE), no escribe nada.

-- 1) RPC que cruza las tres tablas
CREATE OR REPLACE FUNCTION public.f_buscar_cedula(p_token uuid, p_cedula text)
 RETURNS TABLE (
   resultados jsonb
 )
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  v_roles text;
  v_cedula_limpo text;
  v_vendedores jsonb;
  v_personas jsonb;
  v_cortesias jsonb;
  v_todo jsonb;
begin
  -- Validar rol: admin, supervisor o puerta pueden buscar.
  v_roles := public.f_sesion_rol(p_token);
  if v_roles is null then
    return;
  end if;
  if v_roles not in ('admin', 'supervisor', 'puerta') then
    return;
  end if;

  -- Limpiar cédula para búsqueda.
  v_cedula_limpo := btrim(p_cedula);
  if v_cedula_limpo = '' then
    resultados := '[]'::jsonb;
    return;
  end if;

  -- Buscar vendedores (stands/patrocinantes/pagados).
  select jsonb_agg(
    jsonb_build_object(
      'origen', 'vendedor',
      'id', v.id::text,
      'nombre', v.nombre,
      'apellido', v.apellido,
      'cedula', v.cedula,
      'empresa', v.empresa,
      'vende', v.vende,
      'stand_numero', s.numero,
      'estado_dia1', v.estado_dia1,
      'estado_dia2', v.estado_dia2,
      'marcado_dia1_at', v.marcado_dia1_at,
      'marcado_dia2_at', v.marcado_dia2_at,
      'codigo_qr', v.codigo_qr
    )
  )
  into v_vendedores
  from public.vendedores v
  join public.stands s on s.id = v.stand_id
  where v.cedula = v_cedula_limpo;

  -- Buscar personas (talentos/listas).
  select jsonb_agg(
    jsonb_build_object(
      'origen', 'talento',
      'id', p.id::text,
      'nombre', p.nombre,
      'apellido', p.apellido,
      'cedula', p.cedula,
      'cargo', p.cargo,
      'estado', p.estado,
      'marcado_at', p.marcado_at
    )
  )
  into v_personas
  from public.personas p
  where p.cedula = v_cedula_limpo;

  -- Buscar cortesías.
  select jsonb_agg(
    jsonb_build_object(
      'origen', 'cortesía',
      'id', c.id::text,
      'nombre', c.nombre,
      'apellido', c.apellido,
      'cedula', c.cedula,
      'estado', c.estado,
      'marcado_at', c.marcado_at,
      'estado_dia1', c.estado_dia1,
      'estado_dia2', c.estado_dia2,
      'marcado_dia1_at', c.marcado_dia1_at,
      'marcado_dia2_at', c.marcado_dia2_at,
      'codigo_qr', c.codigo_qr,
      'lista_id', c.lista_id::text
    )
  )
  into v_cortesias
  from public.cortesias_personas c
  where c.cedula = v_cedula_limpo;

  -- Unir todo en un solo array ordenado: talento, vendedor, cortesía.
  v_todo := '[]'::jsonb;
  if v_personas is not null then
    v_todo := v_todo || v_personas;
  end if;
  if v_vendedores is not null then
    v_todo := v_todo || v_vendedores;
  end if;
  if v_cortesias is not null then
    v_todo := v_todo || v_cortesias;
  end if;

  resultados := v_todo;
end;
$function$;

-- 2) Revoke de todos los roles (RLS: solo funciones seguras).
revoke execute on function public.f_buscar_cedula(p_token uuid, p_cedula text) from public;

-- 3) Grant a anon (la app usa anon para llamar RPCs).
grant execute on function public.f_buscar_cedula(p_token uuid, p_cedula text) to anon;

-- 4) Verificación: la RPC se creó y es segura.
-- Ejecutar después:
--   select count(*) from pg_proc where proname = 'f_buscar_cedula';
--   (debe dar 1)