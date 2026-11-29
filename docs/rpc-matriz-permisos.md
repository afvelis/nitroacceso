# Matriz de permisos RPC (82 funciones)

Generada del volcado de `pg_proc` en staging. Cada RPC indica el rol mínimo necesario para ejecutarla (se infiere de `f_sesion_ok(p_token, '<rol>')` o `f_sesion_rol(p_token)`).

## Roles

| Rol | Descripción |
| --- | --- |
| `admin` | Acceso total al panel de administración |
| `supervisor` | Control de puerta + cierre de días (rol jerárquico superior a `puerta`) |
| `puerta` | Escaneo y marcado de entrada |
| `coordinador` | Creado por admin, tipo `talentos` o `stands`, con código `COORD-` |
| `aliado` | Acceso con `codigo_link` `ASI-` |
| `talento` | Acceso con `codigo_link` `TAL-` |
| `stand` | Acceso con `codigo_link` `STD-` |
| `cortesía` | Acceso con `codigo_link` `COR-` |
| `coordinador_publico` | Página `coordinator.html` con `?i=INV-` |
| *(ninguno)* | RPC de utilidad interna o trigger, no expuesta a API pública |

## RPC por categoría

---

### Administración (40 funciones)

| RPC | Parámetros | Rol | Descripción |
| --- | --- | --- | --- |
| `f_admin_activar_coordinador` | `p_token`, `p_id`, `p_activo` | `admin` | Activa/desactiva un coordinador |
| `f_admin_ampliar_cupones` | `p_token`, `p_asignacion_id`, `p_cupones_unico`, `p_cupones_dia1`, `p_cupones_dia2`, `p_motivo`, `p_motivo_detalle` | `admin` | Añade cupones a una asignación de aliado |
| `f_admin_anular_aliado` | `p_token`, `p_aliado_id`, `p_razon` | `admin` | Anula un aliado (asignaciones + cortesías) |
| `f_admin_anular_asignacion` | `p_token`, `p_asignacion_id`, `p_razon` | `admin` | Anula una asignación de aliado |
| `f_admin_anular_cortesia` | `p_token`, `p_codigo_link` | `admin` | Anula un pase de cortesía |
| `f_admin_anular_pase_duplicado` | `p_token`, `p_origen`, `p_id`, `p_motivo` | `admin` | Desautoriza un pase duplicado (persona, vendedor, cortesia_persona) |
| `f_admin_borrar_coordinador` | `p_token`, `p_id` | `admin` | Borra un coordinador (protegido si tiene talentos/stands) |
| `f_admin_cedulas_duplicadas` | `p_token` | `admin` | Devuelve lista de cédulas duplicadas entre orígenes |
| `f_admin_chequear_duplicados_aliado` | `p_token`, `p_cedula`, `p_correo`, `p_telefono` | `admin` | Busca aliados con cédula/correo/teléfono igual |
| `f_admin_cortesia_agregar_dia` | `p_token`, `p_codigo_link`, `p_dia` | `admin` | Añade día 1 o 2 a cortesía tipo lista |
| `f_admin_cortesia_agregar_persona` | `p_token`, `p_codigo_link`, `p_dia`, `p_nombre`, `p_apellido`, `p_cedula` | `admin` | Añade persona a una lista de cortesía |
| `f_admin_cortesia_editar_persona` | `p_token`, `p_persona_id`, `p_nombre`, `p_apellido`, `p_cedula` | `admin` | Edita datos de persona en cortesía |
| `f_admin_cortesia_quitar_dia` | `p_token`, `p_codigo_link`, `p_dia` | `admin` | Quita día 1 o 2 de una cortesía tipo lista |
| `f_admin_cortesia_quitar_persona` | `p_token`, `p_codigo_link`, `p_dia`, `p_cedula` | `admin` | Quita persona de una lista de cortesía |
| `f_admin_crear_aliado` | `p_token`, `p_nombre_organizacion`, `p_responsable`, `p_cedula`, `p_correo`, `p_telefono`, `p_pool_tipo`, `p_cupones_*` | `admin` | Crea aliado + asignación con cupones |
| `f_admin_crear_asignacion` | `p_token`, `p_aliado_id`, `p_pool_tipo`, `p_cupones_*` | `admin` | Añade asignación a un aliado existente |
| `f_admin_crear_coordinador` | `p_token`, `p_tipo`, `p_nombre`, `p_correo` | `admin` | Crea coordinador, retorna código `COORD-` |
| `f_admin_crear_cortesia_individual` | `p_token`, `p_nombre`, `p_apellido`, `p_cedula`, `p_razon`, `p_causa`, `p_dia1`, `p_dia2` | `admin` | Crea corte individual, retorna `COR-` |
| `f_admin_crear_cortesia_lista` | `p_token`, `p_nombre_organizacion`, `p_razon`, `p_causa`, `p_dia1`, `p_dia2`, `p_personas_dia1` (JSON), `p_personas_dia2` (JSON) | `admin` | Crea corte lista, retorna `COR-` |
| `f_admin_crear_cortesia_premiacion` | `p_token`, `p_nombre`, `p_apellido`, `p_cedula`, `p_concurso`, `p_cupones_total`, `p_aliado`, `p_dia1`, `p_dia2` | `admin` | Crea corte de premiación, retorna `COR-` |
| `f_admin_cuadre_cupones` | `p_token` | `admin` | Devuelve cuadre de cupones por asignación (otorgado, reservado, emitido, consumido, anulado, ledger) |
| `f_admin_dashboard` | `p_token` | `admin` | Contadores + estado de puerta (listas abiertas/cerradas, autorizados/pendientes) |
| `f_admin_editar_coordinador` | `p_token`, `p_id`, `p_nombre`, `p_correo` | `admin` | Edita nombre/correo de coordinador |
| `f_admin_editar_cortesia` | `p_token`, `p_codigo_link`, `p_razon`, `p_causa` | `admin` | Edita razón/causa de una cortesía |
| `f_admin_editar_cortesia_datos` | `p_token`, `p_codigo_link`, `p_nombre_organizacion?`, `p_nombre?`, `p_apellido?`, `p_cedula?` | `admin` | Edita datos de organización o persona de cortesía |
| `f_admin_editar_cortesia_dias` | `p_token`, `p_codigo_link`, `p_dia1`, `p_dia2` | `admin` | Edita días de cortesía individual |
| `f_admin_editar_cortesia_premiacion` | `p_token`, `p_codigo_link`, `p_nombre`, `p_apellido`, `p_cedula`, `p_concurso`, `p_cupones_total`, `p_aliado` | `admin` | Edita premiación (con FOR UPDATE) |
| `f_admin_estado_dias` | `p_token` | `admin` | `dia_activo`, `dia1_cerrado`, `dia2_cerrado` |
| `f_admin_guardar_evento` | `p_token`, `p_nombre` | `admin` | Guarda evento con stats/detalle/segmentacion/tiempos |
| `f_admin_limpiar_todo` | `p_token` | `admin` | Borra todos los datos (auditado) |
| `f_admin_listar_aliados` | `p_token` | `admin` | Lista aliados con asignaciones, cupones, ampliaciones |
| `f_admin_listar_coordinadores` | `p_token` | `admin` | Lista todos los coordinadores |
| `f_admin_listar_cortesias` | `p_token` | `admin` | Lista todas las cortesías con conteos por día |
| `f_admin_listar_eventos` | `p_token` | `admin` | Lista eventos guardados |
| `f_admin_listar_reclamos` | `p_token`, `p_estado?` | `admin` | Lista reclamos (filtros: nuevo, en_revision, resuelto, rechazado) |
| `f_admin_reabrir_puerta` | `p_token`, `p_motivo` | `admin` | Borra login_intentos fallidos de puerta (motivo ≥ 10 chars) |
| `f_admin_resolver_reclamo` | `p_token`, `p_codigo`, `p_estado`, `p_respuesta`, `p_nota_interna` | `admin` | Cambia estado y respuesta de un reclamo |
| `f_admin_revocar_sesiones` | `p_token` | `admin` | Revoca todas las sesiones activas excepto la propia |
| `f_admin_rotar_pin` | `p_token`, `p_objetivo`, `p_pin_actual`, `p_pin_nuevo` | `admin` | Rotar PIN (admin, puerta, supervisor) con verificación de actual |
| `f_admin_segmentacion` | `p_token` | `admin` | Desglose por día, talento, stand, corte, rubro, coordinador |
| `f_admin_sesiones` | `p_token` | `admin` | Lista sesiones activas (hash, rol, dispositivo, tiempos) |
| `f_admin_stats` | `p_token` | `admin` | Estadísticas generales (autorizados/pendientes por día) |
| `f_admin_tiempos` | `p_token` | `admin` | Tiempos de reacción de coordinadores, héroes hasta primera/ultima marca |
| `f_admin_toggle_edicion` | `p_token`, `p_abierta` | `admin` | Abre/cierra edición (config.edicion_abierta) |
| `f_admin_ver_concursos_aliado` | `p_token`, `p_asignacion_id` | `admin` | Asignación + concursos + ganadores de un aliado |
| `f_admin_ver_cortesia` | `p_token`, `p_codigo_link` | `admin` | Vista completa de una cortesía con listas y personas |
| `f_admin_ver_evento` | `p_token`, `p_id` | `admin` | Devuelve evento guardado (stats + detalle) |

---

### Puerta (18 funciones)

| RPC | Parámetros | Rol | Descripción |
| --- | --- | --- | --- |
| `f_puerta_canjear_premiacion` | `p_token`, `p_codigo_qr`, `p_cupones_usados` | `puerta` | Canjea premiación (FOR UPDATE atómico) |
| `f_puerta_cerrar_dia_y_activar_siguiente` | `p_token` | `supervisor` \| `admin` | Cierra lista del día activo y activa siguiente (auditado) |
| `f_puerta_cerrar_lista` | `p_token`, `p_lista_id`, `p_cerrada` | `puerta` \| `supervisor` \| `admin` | Cierra o reabre edición de lista (auditado) |
| `f_puerta_cortesia_individual` | `p_token`, `p_codigo_qr` | `puerta` | Consulta datos de corte individual por QR |
| `f_puerta_cortesia_lista` | `p_token`, `p_codigo_corto` | `puerta` | Consulta datos de corte tipo lista por código corto |
| `f_puerta_estado` | `p_token` | `puerta` | Estado del evento (edicion_abierta, dia_activo, nombre_evento) |
| `f_puerta_lista` | `p_token`, `p_dia`, `p_buscar` | `puerta` | Lista de talentos/personas del día (con búsqueda) |
| `f_puerta_marcar_cortesia` | `p_token`, `p_persona_id`, `p_dia`, `p_estado` | `puerta` | Autoriza/revoca entrada de cortesía (revalida estado evento) |
| `f_puerta_marcar_persona` | `p_token`, `p_persona_id`, `p_estado` | `puerta` | Autoriza/revoca entrada de persona (auto-cierre lista al 100%) |
| `f_puerta_marcar_vendedor` | `p_token`, `p_vendedor_id`, `p_dia`, `p_estado` | `puerta` | Autoriza/revoca entrada de vendedor (revalida estado evento) |
| `f_puerta_personas_de_lista` | `p_token`, `p_lista_id` | `puerta` | Personas de una lista con cédula enmascarada |
| `f_puerta_premiacion_por_qr` | `p_token`, `p_codigo_qr` | `puerta` | Consulta premiación por QR |
| `f_puerta_vendedor_por_cedula` | `p_token`, `p_cedula` | `puerta` | Consulta vendedor por cédula |
| `f_puerta_vendedor_por_qr` | `p_token`, `p_codigo_qr` | `puerta` | Consulta vendedor por QR |

---

### Supervisor (0 funciones exclusivas)

No hay RPC que verifiquen `f_sesion_ok(p_token, 'supervisor')` como rol exclusivo. La función `f_puerta_cerrar_dia_y_activar_siguiente` acepta `supervisor` o `admin` (ver tabla Puerta).

---

### Coordinadores (7 funciones)

| RPC | Parámetros | Rol | Descripción |
| --- | --- | --- | --- |
| `f_coord_entrar` | `p_codigo` | `coordinador` | Login con código `COORD-`, retorna tipo/nombre/edicion_abierta |
| `f_coord_mis_links` | `p_codigo_coord` | `coordinador` | Retorna lista de talentos o stands del coordinador |
| `f_coord_crear_talento` | `p_codigo_coord`, `p_nombre`, `p_dia1`, `p_dia2`, `p_correo` | `coordinador` | Crea talento, retorna `TAL-` |
| `f_coord_editar_talento` | `p_codigo_coord`, `p_codigo_link`, `p_nombre` | `coordinador` | Edita nombre de talento (genera nuevo link, anula viejo) |
| `f_coord_crear_stand` | `p_codigo_coord`, `p_numero`, `p_cupo`, `p_tipo`, `p_correo` | `coordinador` | Crea stand, retorna `STD-` |
| `f_coord_editar_stand` | `p_codigo_coord`, `p_codigo_link`, `p_nombre`, `p_numero`, `p_cupo`, `p_tipo` | `coordinador` | Edita stand (genera nuevo link, anula viejo) |

---

### Aliados (7 funciones)

| RPC | Parámetros | Rol | Descripción |
| --- | --- | --- | --- |
| `f_aliado_ver` | `p_codigo_link` | `aliado` | Vista completa: asignación, aliado, estadísticas, concursos |
| `f_aliado_crear_concurso` | `p_codigo_link`, `p_nombre`, `p_descripcion`, `p_fecha_concurso`, `p_cupones_reservados` | `aliado` | Crea concurso, retorna `concurso_id` |
| `f_aliado_editar_concurso` | `p_codigo_link`, `p_concurso_id`, `p_nombre`, `p_descripcion`, `p_fecha_concurso`, `p_cupones_reservados` | `aliado` | Edita concurso abierto |
| `f_aliado_eliminar_concurso` | `p_codigo_link`, `p_concurso_id` | `aliado` | Elimina concurso abierto, libera cupones |
| `f_aliado_asignar_ganador` | `p_codigo_link`, `p_concurso_id`, `p_nombre`, `p_apellido`, `p_cedula`, `p_correo`, `p_telefono`, `p_cupones_total`, `p_dia1`, `p_dia2` | `aliado` | Asigna ganador, crea corte + persona, retorna `COR-` y `PR-` |
| `f_aliado_marcar_enviado` | `p_codigo_link`, `p_concurso_id` | `aliado` | Marca cortesía como enviada (enviado_at) |

---

### Enlaces públicos (9 funciones)

| RPC | Parámetros | Acceso | Descripción |
| --- | --- | --- | --- |
| `f_link_talento_ver` | `p_codigo_link` | `talento` (sin token) | Estado de página de talento (verifica link anulado) |
| `f_link_talento_guardar` | `p_codigo_link`, `p_dia`, `p_personas` (JSON) | `talento` (sin token) | Guarda personas en lista en edición |
| `f_link_talento_copiar` (×2) | `p_codigo_link`, `p_dia_origen`, `p_dia_destino` / con `p_persona_ids[]` | `talento` (sin token) | Copia personas de un día a otro (idempotente por cédula) |
| `f_link_stand_ver` | `p_codigo_link` | `stand` (sin token) | Estado de página de stand (verifica link anulado) |
| `f_link_stand_registrar` | `p_codigo_link`, `p_nombre`, `p_apellido`, `p_cedula`, `p_vende`, `p_empresa` | `stand` (sin token) | Registra vendedor, retorna `V-` QR |
| `f_link_stand_registrar_lote` | `p_codigo_link`, `p_empresa`, `p_vende`, `p_personas` (JSON) | `stand` (sin token) | Registro masivo de vendedores |
| `f_link_stand_mi_qr` | `p_codigo_link`, `p_cedula` | `stand` (sin token) | Retorna QR del vendedor con cédula en stand |
| `f_link_stand_quitar_vendedor` | `p_codigo_link`, `p_cedula` | `stand` (sin token) | Quita vendedor del stand |

---

### Cortesía / Reclamo (4 funciones)

| RPC | Parámetros | Acceso | Descripción |
| --- | --- | --- | --- |
| `f_cortesia_ver` | `p_codigo_link` | `cortesía` (sin token) | Estado completo de pase (individual/lista/premiación) |
| `f_reclamo_crear` | `p_codigo_link`, `p_nombre`, `p_contacto`, `p_motivo`, `p_detalle` | `aliado` (sin token) | Crea reclamo (3 max/24h, advisory lock) |
| `f_reclamo_ver` | `p_codigo_reclamo` | `público` (sin token) | Consulta estado de reclamo por código `REC-` |

---

### Utilidades internas (4 funciones)

| RPC | Descripción |
| --- | --- |
| `f_cedula_mascara` | Enmascara cédula: `123•••45` (5 chars o menos → `•••••`) |
| `f_codigo` | Genera código único con prefijo + UUID truncada (`TAL-`, `STD-`, `V-`, etc.) |
| `f_sesion_ok` | Valida sesión activa (actualiza `ultimo_uso_at`, opcionalmente verifica rol) |
| `f_sesion_rol` | Retorna rol de sesión activa (actualiza `ultimo_uso_at`) |

---

### Internal / Trigger (2 funciones)

| RPC | Descripción |
| --- | --- |
| `rls_auto_enable` | Event trigger: habilita RLS automáticamente en tablas `CREATE TABLE` en schema `public` |
| `registrar_auditoria` | Escribe fila en `audit_log` (llamada desde RPC administrativas y de puerta) |
| `f_trg_cupones_movimientos` | Trigger: registra movimientos de cupones (emision, consumo, reserva, ajuste, anulacion) |

---

## Mapa de permisos (resumen)

| Rol | RPC expuestas |
| --- | --- |
| `admin` | 40 RPC de `f_admin_*` |
| `supervisor` + `admin` | `f_puerta_cerrar_dia_y_activar_siguiente` |
| `puerta` + `supervisor` + `admin` | `f_puerta_cerrar_lista` (cerrar) |
| `supervisor` + `admin` | `f_puerta_cerrar_lista` (reabrir) |
| `puerta` | 13 RPC de `f_puerta_*` |
| `coordinador` | 6 RPC de `f_coord_*` |
| `aliado` | 6 RPC de `f_aliado_*` |
| `talento` | 3 RPC de `f_link_talento_*` (sin token) |
| `stand` | 4 RPC de `f_link_stand_*` (sin token) |
| `cortesía` | `f_cortesia_ver` (sin token) |
| `aliado` (crear reclamo) | `f_reclamo_crear` (sin token) |
| `público` (consulta reclamo) | `f_reclamo_ver` (sin token) |

## RPC internas (NO grant a `anon`)

Las 4 funciones siguientes **no tienen grant a `anon`**: solo roles con permisos directos (propietario/superusuario) pueden ejecutarlas:

- `f_sesion_ok`
- `f_sesion_rol`
- `rls_auto_enable`
- `f_codigo` (usada por otras RPC)

Todas las demás RPC tienen `grant execute ... to anon` (78 RPC públicas de las 82 totales).