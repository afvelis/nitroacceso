# DECISIONES.md — NitroSystem

> Registro append-only de decisiones y sus "por qués". Se agrega, nunca se borra ni se reescribe. Si una decisión cambia, se agrega una entrada nueva que la sustituye y se cita a la anterior.
> Formato: fecha · versión de origen · DECISIÓN — POR QUÉ.
> Fuente inicial: Q&A de los prompts de traspaso v2.0–v2.4 (importado el 28/10/2026 para la migración al sistema v3).

---

## Heredadas del prompt v2.4 — bloque "v2.0 a v2.2" (compilado 28/10/2026)

- [v2.0] PIN en index.html sin maxlength — el maxlength bloqueaba el PIN de 8 dígitos del admin.
- [v2.0] El toggle del dashboard envía `p_abierta: !estadoActual` — evita desincronización del estado.
- [v2.0] jsQR desde CDN como capa 2 de lectura QR — única librería externa aprobada; nunca reproducir librerías grandes de memoria.
- [v2.0] CSS `[hidden]{display:none !important;}` en talento.html — el `hidden` nativo perdía contra otros display.
- [v2.0] `f_coord_editar_talento` devuelve TAL- nuevo (rotación de código) al editar.
- [v2.0] `f_link_talento_ver` devuelve `{anulado:true}` para links anulados.
- [v2.0] Las cortesías no cuentan en los tiempos de gestión — son otra categoría operativa.
- [v2.0] `f_admin_tiempos` y `personas.creada_at` existen — requisito del informe de tiempos.
- [v2.0] El informe guarda segmentación y tiempos.
- [v2.0] Jerarquía de puertas: patrocinantes → pagados → talentos.
- [v2.0] Tarjetas de dashboard NO clicables (sigue como idea pendiente de producto).
- [v2.0] coord.html usa `f_coord_mis_links`.
- [v2.0] puerta.html usa `f_puerta_cerrar_dia_y_activar_siguiente`.
- [v2.0] `f_admin_editar_cortesia_datos` existe.
- [v2.0] Dashboard con alertas expandibles.
- [v2.0] stand.html con evento cerrado muestra QR directo.
- [v2.0] sessionStorage `na_norep_<codigo>` para no repetir pantallas.
- [v2.0] Botón "Terminé" fijo abajo.
- [v2.0] talento.html tiene comportamiento CONGELADO (botón "Cerrar esta pestaña" y panel azul del Día 2 no se tocan).
- [v2.0] "Salir" solo existe en el dashboard.
- [v2.0] Se prohibió reproducir librerías grandes de memoria.
- [v2.0] Cortesías funcionan con evento abierto o cerrado.
- [v2.0] Se permite repetir lista del Día 1 al crear la del Día 2.
- [v2.0] `f_admin_guardar_evento` fue reescrita.
- [v2.1] Se separó cortesias.html (panel admin) de admin.html.
- [v2.1] Modales propios — prohibido alert/confirm/prompt nativos en páginas nuevas.
- [v2.1] `f_admin_estado_dias` existe; días cerrados viven en config.
- [v2.1] Congelamiento de cortesías y premiaciones tras cierre.
- [v2.1] Premiación no reutilizable.
- [v2.1] Campo "aliado" en premiación.
- [v2.1] Se quitó "Premio" del selector de razón (premiación es tipo aparte).
- [v2.2] "Última creada" solo se edita arriba.
- [v2.2] Buscador del histórico.
- [v2.2] Columnas Aliado y Reclamadas/Obsequiadas.
- [v2.2] table-layout:fixed y nth-child para tablas.
- [v2.2] "Evento culminado" cuando ambos días cierran.
- [v2.2] window.alert sobrescrito en puerta.html.
- [v2.2] `f_admin_segmentacion` ampliada con campos de premiación.
- [v2.2] Botón Estadísticas directo.

## Heredadas del prompt v2.4 — bloque "v2.3" (compilado 28/10/2026)

- [v2.3] El módulo de aliados usa "concursos" y no premios sueltos.
- [v2.3] Los cupones se reservan al crear el concurso.
- [v2.3] Eliminar concurso solo si no tiene ganador.
- [v2.3] El admin puede ampliar cupones solo con justificación.
- [v2.3] El aliado no puede editar un concurso que ya tiene ganador.
- [v2.3] Sin WhatsApp/Correo en el módulo del aliado (solo copiar) — formularios de terceros llevan solo Copiar (M-25).
- [v2.3] Avisos azul/amarillo/rojo en el módulo del aliado; 3 días de margen para el amarillo.
- [v2.3] El aviso de fecha vencida solo aparece después de creado.
- [v2.3] Validación temprana al pulsar "Crear nuevo concurso".
- [v2.3] Los premios de días cerrados desaparecen del módulo del aliado.
- [v2.3] La fecha de ejecución del concurso es OBLIGATORIA.

## Heredadas del prompt v2.4 — bloque "v2.4" (compilado 28/10/2026)

- [v2.4] El admin puede crear duplicados si marca el check — casos legítimos (sucursales/representantes); la alerta evita fraude accidental sin bloquear al admin; queda registrado en `nota_duplicado`.
- [v2.4] El chequeo de duplicados es doble (frontend + backend) — defensa en profundidad: frontend para UX, la RPC bloquea igual si alguien se salta el frontend.
- [v2.4] `aliados-concursos.html` es página aparte y no un modal — los concursos van a crecer (detalle, editar, anular, reenviar); patrón de páginas separadas.
- [v2.4] Los concursos viven aparte de aliados.html — mantener aliados.html enfocado en gestión de aliados y asignaciones.
- [v2.4] `acceso-denegado.html` sin rebote a index — redirigir al login regala la oportunidad de intentar entrar; la pantalla cerrada no da pistas (M-28).
- [v2.4] Chequeo de sesión en el head y no al final del body — evita el destello de pintar la página protegida antes de redirigir (M-31).
- [v2.4] El botón de cerrar pestaña muestra mensaje si no cierra — `window.close()` está bloqueado por defecto en navegadores modernos.
- [v2.4] Normas M-25 a M-32 — M-25 prepara el futuro motor de envíos; M-26 porque el 90% de los "no se reflejó" son deploys sin terminar; M-27 pulido visual; M-28 seguridad; M-29/M-30 para futuro; M-31 anti-destellos; M-32 porque un Ctrl+F mal aplicado rompió un archivo.

## 22/10/2026 · Sesión 11 (reconstruida el 28/10 desde los commits 95a6982 y 2eb4652)

- 22/10 · Ampliar cupones es un modal con justificación obligatoria (motivo de lista + detalle opcional) — toda ampliación queda en `aliado_ampliaciones` con cupones_antes/después y motivo; la RPC `f_admin_ampliar_cupones` ya lo exigía desde v2.3.
- 22/10 · El desglose de cupones muestra "base + ampliado" (ej.: Asignadas: 10 + 5) en vez de solo el total — transparencia: el admin ve cuánto cupón es original y cuánto vino de ampliaciones; la columna "Ampliaciones: N" se retiró de la línea de stats porque ahora el dato está en el desglose.
- 22/10 · El modal de Ampliar acepta pool "por día" (campos D1/D2) aunque la creación de asignaciones por día sigue deshabilitada en la UI — el modal quedó listo para cuando se habilite el pool por día (etapa pendiente del brief).

## 27/10/2026 · Sesión de auditoría y adopciones

- 27/10 · Se adopta el backlog de seguridad `tareas/` (PR #1, rama docs/revision-seguridad, colaborador de confianza alex0195) como workstream oficial — el usuario confirmó su origen y confianza; se integra al flujo definido en AGENTS.md.
- 27/10 · Verificación de backend (Consulta A): no hay RPCs nuevas desde v2.4; se detectan 3 objetos no documentados (sobrecarga de `f_coord_crear_stand`, `f_puerta_activar_dia2`, `rls_auto_enable`) — decisión: documentar con [VERIFICAR] y decidir limpieza después, sin tocar la base ese día.
- 27/10 · La Consulta B quedó incompleta (paste cortado en `eventos`) — decisión: no sembrar ARQUITECTURA.md hasta cerrarla al 100%.

## 28/10/2026 · Migración al Sistema de Continuidad v3

- 28/10 · Se reemplaza el método "4 txt por versión" por AGENTS.md + ESTADO.md + ARQUITECTURA.md + DECISIONES.md + tareas/, todo versionado en el repo — el traspaso desincronizado del repo causó la pérdida de contexto del 22/10; los docs dentro del repo eliminan esa deriva estructuralmente y sirven igual para chats gratuitos (pegar AGENTS.md + ESTADO.md) que para agentes (leer el repo).
- 28/10 · Los 3 documentos de continuidad viven en la RAÍZ del repo (sin carpeta) — el usuario los subió así y es más simple para su flujo manual en GitHub web; todas las referencias del sistema apuntan a la raíz.
- 28/10 · Los 4 txt de la v2.4 pasan a historico/ y dejan de evolucionar — el ESTADO.md v1 hereda todo su contenido vigente (pendientes, reglas, decisiones).

## 28/10/2026 · Sesión 12 — Brief de aliados completado · BUG-1 corregido · Rebranding NitroSystem

- 28/10 · **La app se renombra de "Nitrotoon" a "NitroSystem"** (decisión del usuario; formato elegido "Solo NitroSystem": títulos y encabezados de marca pura, ej. "NitroSystem - Aliado"). El momento lo eligió el asistente ("antes de avanzar demasiado y que el cambio implique mucho trabajo"): se ejecutó al cierre del brief, en un solo commit de 15 archivos (14 HTML + config.js, 50 reemplazos). Intactos a propósito: repo y URLs `nitroacceso` (renombrar el repo rompería links externos), Instagram `@nitrotoon` (handle externo), y los documentos .md (actualizados en este mismo cierre).
- 28/10 · `NOMBRE_EVENTO` en config.js pasa de "NITROACCESO" a "NITROSYSTEM" — la constante no tiene uso funcional (detectado por tareas/00-revision-seguridad.md); se actualiza por coherencia de marca.
- 28/10 · **BUG-1:** `f_admin_ampliar_cupones` tenía semántica de REEMPLAZO (el número entrado se convertía en el total nuevo del pool y permitía reducirlo por accidente; el aviso decía p. ej. "Antes: 2 / Ahora: 1"). Se reescribió con **semántica de SUMA** + guardas (único: ≥1; por_dia: D1/D2 ≥0 y suma ≥1), misma firma y mismo retorno — sin cambios en el cliente. Daño real detectado: 5 asignaciones de prueba (TestCedula, prueba5, prueba6, y 2 de QA Multipool 4). Limpieza: filas contaminadas de `aliado_ampliaciones` (cupones_despues < cupones_antes) borradas, QA Multipool 4 restaurado (5 y 2 cupones) y los 3 aliados de prueba del 22/10 eliminados. Respaldos de la función ANTES y FIX en `moduloAcceso\entregas\sql\` del PC del usuario. La detección fue posible por el protocolo de pruebas dato a dato del usuario.
- 28/10 · **El brief de aliados queda completo** (workstream A): Anular asignación, Dar de baja al aliado (caja explicativa + contador de asignaciones activas — la prueba del contador "(2)" resolvió la duda del usuario del paso 2), Agregar asignación (multi-pool con modal de compartir) y pastilla "🤝 Gestionar aliados" en cortesias.html.
- 28/10 · Protocolo de trabajo consolidado en esta sesión (queda como práctica vigente): el usuario trabaja SIEMPRE en main (lápiz / Add file / Upload files); las ramas solo para agentes con token (regla de AGENTS.md). Cada paso se entrega con PRUEBA DEL OBJETIVO **dato a dato** (todos los campos, dónde ejecutar y qué esperar, sin asumir). El asistente verifica por red (git blob sha + Actions verde) antes de dar el paso siguiente. El usuario captura pantallas solo para su archivo personal (carpeta Screenshots de Windows) y reporta por texto; el asistente no puede ver imágenes y las capturas no son canal de verificación.
- 28/10 · **Regla de entrega (definitiva):** el asistente SIEMPRE entrega archivos FINALES completos, listos para sustituir el existente con Ctrl+A → Ctrl+V — nunca parches por fragmentos, nunca instrucciones de edición parcial. Un error del usuario aplicando fragmentos puede dañar la trayectoria del proyecto; la sustitución completa es segura y verificable por hash.
- 28/10 · Registros de QA del módulo de aliados: QA-1 / QA-2 / QA-3 (anulados con motivo de verificación; QA-2 con 2 premios: "Premio QA 1", "Premio QA 2") quedan como evidencia histórica y NO se limpian; **QA Multipool 4 queda VIVO** con 2 asignaciones (6 y 3 cupones tras la prueba del fix) para pruebas futuras.
- 28/10 · Mejoras nuevas registradas en ESTADO §3-C (numeradas siguiendo la serie M existente): **M-33** humanizar la vista "anulada" del aliado (usar `anulada_at`, que ya existe en `aliado_asignaciones` y `cortesias`; tono menos seco) · **M-34** fecha de creación en la tarjeta del admin · **M-35** mostrar los nombres de los premios anulados (requiere cambio de RPC) · **M-36** módulo de reclamos (formulario en la vista anulada en vez de "comunícate con la mesa técnica" + alerta en dashboard + gestión).

## 28/10/2026 · Sesión 13 — P0-01 (XSS) cerrado · Hoja de estilo de trato · Hallazgos F-1 a F-5

- 28/10 · **P0-01 (XSS almacenado) queda HECHO y probado en vivo** — 10 archivos (config.js + 8 HTML + `tareas/P0-01-xss-escape.md`), commits `44ef31ab` (fix) y `53ab76ff` (docs), Actions #166/#167 verdes. Dos capas demostradas: la validación nueva RECHAZA el payload `<img src=x onerror=alert(1)>` en los formularios públicos (no llega a la base) y el escape se probó con un nombre legítimo con apóstrofe y comillas (`O'Brien "Prueba"`), guardado y mostrado intacto en talento → puerta (lista `L-0765D8`) → vista de lista completada; no-regresión comprobada (autorización de punta a punta con cierre automático de lista). El ejemplo de prueba se eliminó del SQL Editor por id exacto con verificación final en 0 filas. La decisión original de la tarea (el payload "se ve como texto") queda satisfecha de forma más fuerte: el payload ya no puede entrar, por eso la prueba del escape usa un nombre espinoso legítimo.
- 28/10 · **La "Hoja de estilo de trato y ritmo de trabajo" del usuario queda incorporada como anexo permanente de AGENTS.md** (acuerdo del 28/10, Sesión 13): una instrucción a la vez, prueba del objetivo dato a dato, verificación del asistente antes de avanzar, archivos finales completos, informe de cada cambio, nada destructivo sin aprobación, detener si algo no encaja, re-explicar sin fastidio. Por qué: formaliza como método permanente lo que ya funcionaba en la práctica desde la Sesión 12 y garantiza que cualquier IA futura (pública o agente) lo reciba sin re-explicación.
- 28/10 · **Hallazgos F-1 a F-5 de la prueba en vivo quedan como backlog (workstream F en ESTADO §3), por migrar a `tareas/` con PLANTILLA.md**: F-1 el botón "Repetir y editar la del Dia 1" (talento.html → RPC `f_link_talento_copiar`) no copió la lista en la prueba del usuario — investigar con `pg_get_functiondef` + consola del navegador; F-2 "Mis links" de coord ordena del más viejo y no muestra cupo (propuesta del usuario: historial colapsable con los 2 últimos visibles); F-3 revalidar la lógica edición abierta/cerrada módulo por módulo sin consecuencias sobre los datos; F-4 el QR del talento no muestra el código corto en pantalla (stand sí, y su propio texto pide dictarlo); F-5 los parámetros `?lista=`/`?v=` se pierden si no hay sesión previa de puerta (puerta.html:1159-1174; el usuario lo rodeó pegando el código en el buscador manual).
- 28/10 · Corrección de dato: la fila de keep-alive en ESTADO v3 citaba "runs #158–160", que son de Pages build — el keep-alive real va por **run #11** (verde 28/10 14:15 local, event schedule, cadencia cada 3 días, próximo ~31/10).

## Sesión 14 (29/10/2026)

- 29/10 · **Higiene documental:** F-1…F-5 (prueba en vivo) y M-33…M-36 (ideas de producto) migrados a `tareas/` con PLANTILLA.md; `tareas/README.md` queda como índice del backlog. Manifiesto de ARQUITECTURA §7 corregido: no existe README en la raíz (error del manifiesto desde la migración v3) y se registra la carpeta nueva `docs/`.
- 29/10 · **Acuerdo de granularidad (anexo permanente en AGENTS.md, regla 1):** ni testamentos ni micro-pasos clic por clic — instrucciones tipo "sube por Upload este archivo/lote", SIEMPRE con la ubicación exacta en disco y el destino exacto en el repo; después el asistente verifica por su cuenta (blob + Actions).
- 29/10 · **P0-02 aplicada directo sobre producción (sin staging — no existe; P1-04):** criterio aceptado porque la base no tiene tráfico (el evento pasó), todo SQL lo ejecutó el usuario con aprobación explícita bloque a bloque, todo fue reversible, las definiciones se capturaron ANTES (pg_get_functiondef, Consulta F) y el SQL exacto quedó versionado en `docs/seguridad-supabase.md`. Smoke test de la app tras cada fase.
- 29/10 · **Cierre de permisos (fase 2 de P0-02):** `REVOKE ALL ON ALL TABLES IN SCHEMA public` para anon/authenticated (la app va 100% por RPC SECURITY DEFINER) + REVOKE PUBLIC / GRANT anon en las 4 funciones con proacl NULL que la app usa. Criterio: mínimo privilegio; TRUNCATE/REFERENCES/TRIGGER sobrantes cerrados.
- 29/10 · **Se CONSERVA `rls_auto_enable()` + event trigger `ensure_rls`:** es una red de seguridad que activa RLS automáticamente en toda tabla nueva de `public`; solo-postgres. (Resuelve el [VERIFICAR] del 27/10 — no era helper suelto sino handler de event trigger.)
- 29/10 · **DROPs de código muerto (fase 3 de P0-02):** sobrecarga de 6 argumentos de `f_coord_crear_stand` (nadie la llamaba; elimina el riesgo PGRST202), `f_puerta_activar_dia2` (variante legacy del flujo de días; el flujo real usa `f_puerta_cerrar_dia_y_activar_siguiente`) y `f_aliado_crear_premio` (deprecada; ya era un coto que devolvía ERR_DEPRECADO_USAR_CONCURSOS). (Resuelven los otros dos [VERIFICAR] del 27/10.)
- 29/10 · **Deuda aceptada y trasladada:** `p_token` se valida en claro contra `sesiones.token` (sin hash) y no hay expiración ni revocación de sesiones → **P0-03**. Staging, migraciones versionadas y prueba funcional con un token REAL de puerta contra `f_admin_dashboard` → **P1-04**.

## Sesión 15 — P0-03 (29-30/10/2026)

- 29/10 · **P0-03 · Expiración de sesión: 8 horas.** Equilibrio entre una jornada de evento (puerta trabaja ~10-12 h con posible re-login) y el riesgo de una tablet abandonada. Las sesiones mueren solas aunque nadie las revoque.
- 29/10 · **P0-03 · Rate limit: 5 intentos fallidos por IP en 15 minutos → bloqueo de 15 minutos**, incluso si el intento trae el PIN correcto (el bloqueo se chequea antes de mirar el PIN). El umbral es por IP (via `x-forwarded-for`/`x-real-ip`), no por dispositivo. Sin header `Retry-After` ni alertas: PostgREST no lo expone fácil y el proyecto no tiene canal de alertas; el mensaje BLOQUEADO legible en el login es el contrato.
- 29/10 · **P0-03 · Sesiones solo-hash: el token se genera en el login, viaja UNA vez al navegador y jamás vuelve a la base en claro.** En la base solo vive su SHA-256 (`token_hash`). La columna `token` fue ELIMINADA y la llave primaria pasó a `token_hash` — el "no tokens en claro" dejó de ser una política y es una imposibilidad física. 36 funciones al guardián `f_sesion_ok`, 3 `LANGUAGE sql` con hash inline (son `STABLE`, no pueden llamarlo), 13 helper-users vía `f_sesion_rol`.
- 29/10 · **P0-03 · PINs de exactamente 6 dígitos con bcrypt** (`pgcrypto`, `$2a$06$`). Rotación desde el panel (`f_admin_rotar_pin`) con **prueba de presencia del PIN admin actual** (aunque el objetivo sea el de puerta) y formato `^[0-9]{6}$`. La aceptación de PIN en claro muere sola al rotar (el hash no acepta el claro). Supabase Auth + MFA: descartado para esta fase — el modelo PIN+bcrypt cumplió los criterios; retomable como P2.
- 29/10 · **P0-03 · "Revocar todas las sesiones" = todas EXCEPTO la propia** (`f_admin_revocar_sesiones`). El admin no debe cerrarse a sí mismo la puerta; la salida individual existe por separado (`f_logout` + botones Salir).
- 29/10 · **P0-03 · Auto-bloqueo por inactividad: 5 minutos** en puerta y admin (clic/tecla/toque/scroll/ratón lo reinician). Cierra la sesión REAL (revoca) y regresa al login. Candado local evita temporizadores duplicados por doble activación.
- 29/10 · **P0-03 · `dashboard.html` no se tocó:** su botón "Salir" ya llamaba a `borrarSesion()`, que ahora revoca en la base — la salida real se hereda de `config.js`. Menos archivos tocados = menos riesgo.
- 29/10 · **P0-03 · `admin.html` v2: modales propios (regla v2.1) en TODA la página.** Motivo técnico real: Chrome SUPRIME los diálogos nativos (`alert/confirm/prompt`) cuando una página los dispara encadenados — la primera rotación de PIN "pareció" exitosa y nunca se aplicó porque el resultado nunca se vio. Los modales propios siempre son visibles: no es solo estética, evita fallos silenciosos.
- 29/10 · **P0-03 · Cierre de evento barre sesiones + intentos de login** (`f_admin_limpiar_todo` ahora borra `sesiones` y `login_intentos`) — petición explícita del usuario. PENDIENTE registrado: esa limpieza no reinicia `dia1_cerrado`/`dia2_cerrado` (pre-existente a P0-03); el próximo evento arrancaría con los días "cerrados" del anterior — decisión del usuario antes del próximo evento.
- 29/10 · **Estilo de trato · Reglas nuevas permanentes (agregadas a AGENTS.md):** (1) las consultas SQL con resultados se piden UNA a la vez — la ventana del usuario no permite pegar más; (2) todo cambio de repo se entrega con ruta exacta + texto de commit; (3) **las verificaciones de claves jamás muestran prefijos, largos ni fragmentos — solo booleanos** (`(left(pin,2) = '$2')`). La regla 3 nace de un incidente real: una consulta de verificación expuso 7 de los 8 caracteres de un PIN aún en claro; quedó neutralizado por rotación (el valor filtrado murió).
- 29/10 · **Verificación · "Success" no basta: todo lote de SQL se verifica con una consulta de conteo.** Un lote de la Fase D se aplicó en un proyecto equivocado del SQL Editor y pasó por exitoso; el conteo mostró 7/10 y se re-aplicó en el proyecto correcto (nitrotalentos). Lección: el conteo posterior ES la ejecución verificada.

## Sesión 16 — P0-04 (30/10/2026)

- 30/10 · **P0-04 · QR generado en local: `qrcode-generator` 1.4.4 (MIT) + gancho UTF-8, en `vendor/`.** Se dejó de depender de `api.qrserver.com` y `quickchart.io`. `ponerQR` sigue dejando un `<img>` con URL `data:` porque `talento.html` y `stand.html` hacen `fetch(img.src)` para «Copiar QR»: sin `<img>` real ese botón muere. El pie «Codigo: …» y el link en texto se conservan como respaldo si la librería no carga.
- 30/10 · **P0-04 · `jsQR` 1.4.0 (Apache-2.0) vendorizado en `vendor/`.** Sustituye al CDN como capa 2. Las tres capas quedan: `BarcodeDetector` → `jsQR` local → código manual. Verificado con cámara real en el navegador de puerta.
- 30/10 · **P0-04 · El pie del código QR lleva fondo y color propios, y va debajo del QR.** Tres bugs encadenados en el mismo sitio: (1) `ponerQR` borraba el contenedor dentro del `.then` de carga de la librería y pisaba lo ya pintado; (2) sin fondo propio, el texto negro caía sobre el fondo oscuro de la página (invisible en `talento.html`); (3) con `inline-block` se montaba al lado del QR. Se arregló en `config.js` para que valga en todas las páginas y en las futuras. Razón de fondo: **sin el pie legible, si la cámara falla el talento no puede dictar su código**, y esa es la fricción cero que el proyecto considera intocable.
- 30/10 · **P0-04 · «Copiar QR» busca la imagen en el momento del clic, no al construir la página.** Desde que el QR es local, el `<img>` no existe cuando se arma la caja: leer `img.src` antes hacía que el botón **siempre** cayera al respaldo de texto. Confirmado por el usuario pegando la imagen en WhatsApp.
- 30/10 · **P0-04 · `Referrer-Policy: no-referrer` y `noindex, nofollow` por `<meta>` en 14 páginas.** Motivo: sin `no-referrer`, al pulsar un enlace externo el navegador envía la URL completa, **que lleva el código del pase** (`?t=`, `?c=`, `?s=`); sin `noindex`, un buscador puede indexar un link con nombres y cédulas. `noindex` se omite a propósito en `index.html` y `acceso-denegado.html` (pantallas neutras). Va por `<meta>` porque GitHub Pages no permite cabeceras HTTP.
- 30/10 · **P0-04 · Los scripts inline pasan a `js/` (14 de 17).** El bloque se sustituye en su mismo sitio por `<script src="js/<pagina>.js">`, sin `defer` ni `async`, para no alterar el orden respecto a `config.js`. No se reescribió una línea de código: se verificó por reconstrucción (recomponer el HTML original da idéntico carácter por carácter).
- 30/10 · **P0-04 · Los 3 mini-scripts de chequeo de sesión (M-28) se quedan inline a propósito, y la fase 4 los cubre con `sha256` en la CSP.** Pasarlos a archivo externo obligaría al navegador a descargarlos antes de decidir y en ese hueco **se vería el panel a alguien sin sesión**: sería una regresión de seguridad disfrazada de mejora.
- 30/10 · **P0-04 · Sin Cloudflare: la CSP va por `<meta>` y `frame-ancestors` no se puede aplicar.** Confirmado por cabeceras (`server: GitHub.com`, `via: 1.1 varnish`, `x-served-by: cache-mia…`), no por suposición. Límite documentado del hosting.
- 30/10 · **P0-04 · CSP sin `'unsafe-inline'` en 5 páginas, con el `sha256` del bloque `<style>` de cada una.** `style-src 'self'` a secas **habría bloqueado el `<style>` del `<head>`** y dejado las páginas sin estilos; se detectó antes de entregar. El hash permite que cada página acepte **solo su propia hoja** y nada más. Con `script-src 'self'` un XSS no puede ejecutarse: eso es más de lo que pedía la tarea.
- 30/10 · **P0-04 · Los anchos dinámicos de barras se aplican por CSSOM, no con atributo `style`.** `el.style.width = …` desde JavaScript **no** lo bloquea la CSP porque no es un atributo inline; `style="width:X%"` sí. Sin esa distinción no se pueden hacer barras dinámicas con CSP estricta. En `estadisticas.html` las barras usan `data-ancho` y un `MutationObserver`.
- 30/10 · **P0-04 queda `bloqueado`, no `hecho`, con 15/15 casillas marcadas.** La CSP solo está en 5 de 14 páginas y faltan 9 (121 conversiones), incluidas `puerta.html` y `stand.html`. Marcarla `hecho` sería declarar protegido lo que no lo está.
- 30/10 · **Lección operativa · `Ctrl+F5` antes de declarar un fallo.** GitHub Pages sirve con `cache-control: max-age=600`: el navegador mostró el `config.js` viejo y nos hizo creer que un arreglo correcto había fallado. Costó una vuelta entera de diagnóstico.
- 30/10 · **Lección operativa · los `.md` se suben con el lápiz (Ctrl+A → Ctrl+V), no con arrastre.** Dos `.md` subidos por arrastre dieron «Something went really wrong» / error 500 en GitHub mientras los `.html` del mismo lote subían sin problema. El contenido estaba validado (UTF-8 sin BOM, LF, sin caracteres de control): el fallo era del transporte.
- 30/10 · **Lección operativa · instrucciones de prueba con la URL completa, no con la ruta.** «Abre tu link de talento» hizo perder turnos dos veces: `coord.html` muestra solo el tipo del coordinador (`talentos` o `stands`, fijado por su código), no dos pestañas, y `puerta.html` **nunca dibuja QR** (es la página que lo lee). Toda prueba debe decir: URL exacta, qué botón, qué debe verse y, si aplica, qué pantalla aparece si el dato no existe.
## Sesión 17 — P0-04 fase 4b: CSP en las 9 páginas restantes (30/10/2026)

- 30/10 · **P0-04 · clases planas sin `!important` ni `@layer`: el JS debe poder ganarlas por CSSOM.** El primer intento de `puerta.html` usó `.oculto{display:none !important}` y la página quedó en blanco tras el PIN: el `el.style.display='block'` del JS no podía ganarle a la clase. Se revirtió (`b05f9480`, `e9511019`) y se resubió con clase plana + el patrón CSSOM (`2553da06`, `6eb2e946`). Regla: toda clase de mostrar/ocultar que el JS deba revertir va SIN `!important`.
- 30/10 · **P0-04 · la CSP no bloquea las escrituras CSSOM; sí bloquea el `style=` escrito en el HTML — incluido el que viaja dentro de plantillas `innerHTML` del `js/`.** Por eso la 4b ejecutó 114 conversiones y no los 121 del inventario viejo ni los 53 del recálculo: la cuenta solo sale bien ejecutando página por página.
- 30/10 · **P0-04 · integridad de ids en conversiones masivas.** Al reemplazar bloques grandes de HTML, `stand.html` perdió ids que el `js/` buscaba (`$()` devolvía `null`). Corregido en `93de6599`. Regla: en cada lote, comparar el conjunto de ids del original contra el del entregable y verificar que cada `getElementById` del `js/` tenga su id en el HTML (o en sus plantillas).
- 30/10 · **P0-04 · los hashes de la CSP se recalculan DESPUÉS de la última edición del CSS o del mini-script.** En `dashboard` y `aliados` el hash precalculado quedó viejo al añadir las clases nuevas; el verificador local (`verificar.py`) lo detectó antes de subir.
- 30/10 · **Lección operativa · bajar archivos grandes del repo con Ctrl+S del enlace raw + verificación de blob sha1.** El fetch por API llega recortado al chat para archivos grandes; la copia del navegador sale con CRLF y sin la última línea, y se repara (`CRLF→LF` + `
` final) hasta que el blob cuadra con `main`. Método usado para los 4 archivos de `aliado`/`cortesias` y los 3 MD del cierre. Nunca transcribir a mano ni reconstruir partes faltantes.
- 30/10 · **Lección operativa · al arrastrar lotes de varios archivos, revisar a dónde cayó cada uno; y un borrado no existe hasta que existe su commit.** Un `aliados-concursos.js` quedó duplicado en la raíz del repo (además del correcto en `js/`); el borrado costó 4 intentos porque el commit no se enviaba. Se confirmó el estado real mirando los commits con la API, no la pantalla (`6615d950`).
- 30/10 · **Lección operativa · los conteos de un inventario deben salir de los archivos byte a byte, no de notas de sesiones anteriores.** El «121 conversiones» de la Sesión 16 contó CSSOM como si fuera atributo; el recálculo de la Sesión 17 (53) no vio las plantillas `innerHTML`. Solo la ejecución produjo el número real: 114.
- 30/10 · **P0-04 queda `hecho` con las 14 páginas bajo CSP.** Pendiente derivado: el `no-referrer`/`noindex` de la fase 2 no está en `main` (regresión de las fases 3/4a) — tarea P0 nueva propuesta para la Sesión 18.

## Sesión 18 — P0-05 alcance A, P0-06 ejecutada y visión multi-evento (31/10/2026)

- 31/10 · **P0-06 · Se repone `no-referrer` en las 14 páginas y `noindex, nofollow` en las 12 sensibles (commits `7be043ab` y `65416e41`).** La fase 2 de P0-04 se había perdido en las fases 3/4a: las ediciones masivas de HTML se llevaron las metaetiquetas sin que nadie lo notara. Se fijó el orden del head: charset → CSP → referrer/robots → viewport. Por qué importa: sin `no-referrer`, al pulsar un enlace externo el navegador envía la URL completa, **que lleva el código del pase** (`?t=`, `?c=`, `?s=`); sin `noindex`, un buscador puede indexar un link con nombres y cédulas. `noindex` se omite a propósito en `index.html` y `acceso-denegado.html` (pantallas neutras).
- 31/10 · **P0-05 alcance A · Respaldo JSON descargable + candado doble + re-autenticación con PIN + confirmación tipada + dry-run (commits `d36ec9b5` y `8e5fac99`, Actions #251/#252 verdes).** Por qué: un token de admin robado por XSS no debe poder borrar el evento con un clic. El candado doble exige informe guardado EN el historial **Y** respaldo verificado de menos de 30 minutos antes de habilitar «Limpiar todo»; la re-autenticación con PIN (`f_login` + `f_logout` de la sesión extra) y la confirmación tipada del nombre del evento garantizan que quien limpia sabe lo que hace; el dry-run muestra los conteos EXACTOS por tabla según el respaldo verificado, no aproximados. Las fases B (restauración), C (automatización) y D (auditoría) quedan absorbidas por M-37: el multi-evento sustituye el concepto de limpieza total por cierre-archivado.
- 31/10 · **Se deroga la regla del lápiz para los `.md`: Upload files para TODO, plan B copiar/pegar.** Deroga la entrada del 30/10 que prohibía el arrastre de `.md`. Por qué: el lápiz no escala para archivos grandes y el fallo de la Sesión 16 era del transporte, no del contenido (UTF-8 sin BOM, LF y sin caracteres de control estaban verificados); en la Sesión 18 el arrastre funcionó y se verificó por blob sha y Actions verdes. Método oficial: subir TODO (incluido .md) por Upload files al destino correcto del repo, con el texto de commit exacto; si GitHub falla (500 o "Something went really wrong"), plan B es copiar/pegar con el lápiz (abrir archivo → Ctrl+A → Ctrl+V).
- 31/10 · **Se aprueba la visión multi-evento: M-37 y M-38 quedan registradas en `tareas/`.** El dashboard se convertirá en centro de control de hasta 3 eventos simultáneos, cada evento arranca desde cero, y cerrar un evento = archivarlo con su informe (los datos nunca se borran); `f_admin_limpiar_todo` sale del flujo. Por qué se difiere: exige cambios de esquema profundos (`evento_id` en ~12 tablas) y no existe staging todavía — no se arranca sin P1-04 ni sin cerrar la deuda (F-1, pendientes menores).

## Sesión 19 — Retiro del kit END_Deepseek y rescate de las garantías (09/11/2026)

- 09/11 · **Se retira el kit `END_Deepseek/` y se rescata `SEGURIDAD-NitroSystem.md` a `docs/seguridad-garantias.md` (v2).** El kit cumplió su función de traspaso, pero sus copias de `ESTADO.md`, `tareas/README.md` y de la tarea P0-04 afirmaban que faltaba la fase 4b de P0-04 con «9 páginas sin CSP» y «121 conversiones», y es falso: las 14 páginas tienen CSP desde el 30/10. Dejarlo en el repo haría que una IA futura reabriera una tarea cerrada y rompiera los 14 hashes. Los dos TXT de continuidad de la Sesión 18 se archivan en `historico/` (carpeta que ESTADO.md ya daba por existente y no lo era). Al rescatar las garantías se corrigieron dos puntos ya obsoletos: G6 estaba marcada como «regresión abierta» cuando P0-06 la cerró el 31/10, y G8 aún exigía subir los `.md` con el lápiz, regla derogada el 31/10.

## Norma de mensajes y validacion (v2.2)

- 11/11/2026 · **Se fija la norma v2.2: mensajes junto a la accion, errores de accion con modal y validacion de campos en vivo.** Origen real: en una prueba en pantalla el guardado "no hacia nada" porque el error de cedula salia en la cabecera de la pagina, fuera de la vista del usuario (que estaba mirando la tarjeta del Dia); el seed y el propio ejemplo del campo usaban prefijos V- que el validador rechaza, con lo cual la pantalla parecia rota. Consecuencia: (1) se fija la norma en `AGENTS.md` ("Norma de mensajes y validacion (v2.2)") — resultado de la accion dentro de la tarjeta junto al boton, modal propio (regla v2.1) para todo aviso que impide continuar, y validacion al escribir con `aria-invalid` + texto breve en el propio campo; (2) se exige validacion en el campo en `js/talento.js` reutilizando las reglas de `config.js` (`cedulaValida`, `textoPersonaValido`) y el guardado recolecta TODAS las filas con problemas y las comunica por modal, no solo la primera. Nota: el validador NO se relaja — cedula sigue siendo solo numeros, sin prefijos V- ni similares, por decision de negocio (misma normalizacion que la RPC) y para reducir friccion en puerta; el dia del evento queda el fallback manual del codigo corto si un participante no pasa el validador en pantalla.

## Sesión 20 — F-6 desplegada y lecciones de las pruebas en pantalla (11/11/2026)

- 11/11 · **Se probo la app de punta a punta con datos ficticios contra staging** (login, panel, talento, F-1, stand, QR, cierre de edicion, puerta, doble escaneo, cierre de sesion). Ocho defectos reales aparecieron y NINGUNO se habia visto leyendo el codigo: el codigo se lee una vez, la app se prueba siempre.
- 11/11 · **El boton de copiar estaba roto por tres lados:** escondido (solo aparecia con el destino vacio y sin haber pulsado nada antes), todo-o-nada y se perdia tras el primer uso. Ahora es accion principal SIEMPRE visible, selectiva y que suma sin duplicar (etiqueta «ya en la lista» por cedula normalizada).
- 11/11 · **"Empezar de cero" limpiaba la pantalla pero no la base:** el usuario creia haber vaciado el Dia 2 y en la base seguian las personas (la copia posterior decia "ya estaban todas"). El vaciado ahora PERSISTE (guarda la lista vacia via RPC) y si el guardado falla recarga desde la base, para que la pantalla nunca mienta sobre el estado real.
- 11/11 · **Los mensajes de resultado se pintaban ANTES de recargar y la recarga los borraba** (el guardado "no hacia nada" para el usuario aunque la base si guardo). Ahora los mensajes de resultado se pintan DESPUES de recargar desde la base, mismo patron en guardar, copiar y vaciar.
- 11/11 · **El seed y el propio ejemplo del campo de cedula usaban prefijos V- que el validador rechaza.** Se corrigieron los datos y los ejemplos, NO el validador: la cedula es solo numeros, sin prefijos, por decision de negocio y para reducir friccion en puerta (adios el fallback de los V- del evento anterior).
- 11/11 · **Para probar en local sin debilitar la seguridad se creo `scripts/dev-server.py`:** retira el CSP solo en la respuesta HTTP, fuerza el entorno de pruebas y escucha solo en loopback; el sitio publicado conserva su CSP intacto. Se descarto y revirtio la alternativa de abrir el `connect-src` de la CSP a staging: el CSP del repo y de Pages no se toca sin orden explicita del usuario.
- 11/11 · **La nueva funcion de copiado se anadio por SOBRECARGA (4 argumentos, jsonb) sin borrar la de 3 (boolean),** para que el despliegue del frontend nuevo no rompa las paginas ya publicadas que llaman a la de 3. Las dos sobrecargas convivieron en staging y en produccion, verificadas por catalogo, y las cedulas de produccion no se tocaron.

## Lecciones de proceso (11/11/2026)

- 11/11 · **Dos procesos escribiendo en el mismo repositorio a la vez provocaron un archivo de migracion editado por error y un informe falso sobre el estado de staging.** Regla: UN solo escritor por repo; las pruebas que no escriben se ejecutan con el directorio de trabajo en /tmp.
- 11/11 · **Copiar archivos de una rama ajena dentro de otra genero un conflicto add/add que se podria haber evitado.** Regla: no se copian archivos entre ramas para "traer" trabajo pendiente; se fusiona primero y se actualiza despues.
- 11/11 · **Un mensaje que el usuario no ve es un mensaje que no existe.** Origen de la norma v2.2: el guardado "no hacia nada" porque el unico aviso salia en la cabecera de la pagina, fuera de la vista.
- 11/11 · **Un archivo vacio creado por accidente puede bloquear un `git pull` entero** y hacer creer que el codigo no funciona. Ante un fallo raro de git, revisar primero el arbol de trabajo antes de culpar al codigo.

## Sesión 21 — F-7 en rama y cierre documental sin conflicto (11/11/2026)

- 11/11 · **El cierre documental de esta sesión se hace dentro de la rama de F-7 y no en un PR aparte** — para no repetir el conflicto add/add que la Sesión 20 generó al copiar dos archivos del manual dentro de otra rama. Un solo escritor por repo y el trabajo documental viaja con el trabajo de código al que pertenece.
- 11/11 · **Estado al cierre: F-7 implementada en rama (13 diálogos nativos sustituidos), sin PR abierto y prueba en pantalla PENDIENTE.** No se declara terminada ninguna tarea sin esa prueba: la tarea queda `en_progreso` y sus criterios que dependen de la pantalla siguen sin marcar.
- 11/11 · **Se creó `docs/dev-local.md` dentro de la rama de F-7** porque el arranque del servidor de pruebas solo vivía en la conversación y un agente nuevo lo estaba redescubriendo desde cero. Documentar el entorno de prueba es parte del trabajo, no un extra.
- 11/11 · **Corrección de hecho durante el cierre:** un subagente leyó el git diff en sentido inverso y concluyó que el trabajo de F-7 ya estaba hecho por otro camino y que la rama era redundante. Era falso: esas líneas eran las que F-7 añade. La comprobación correcta es `merge-base --is-ancestor` más la dirección del diff, no la intuición sobre un `--stat`.
- 11/11 · **Sospecha abierta registrada como tal:** los mensajes de resultado de quitar a un vendedor (`quitarVendedor`, `js/stand.js:120-142`) se pintan en `#msgRec`, dentro de la tarjeta de recuperar QR (`stand.html:123`), y no junto a la tabla (norma v2.2). Al verificarla se comprobó que `quitarVendedor` NO tiene ningún llamador (el botón «Quitar» de la tabla llama a `quitarPersona`, que solo elimina la fila local sin diálogo ni RPC): es código sin flujo ya en `main`, preexistente a F-7. La sospecha queda SOLO POR LECTURA DE CÓDIGO — no puede confirmarse en pantalla hasta que exista una entrada en la UI; pendiente decidir con el usuario si se cablea o se documenta como código muerto.
- 11/11 · **Se elevan a regla dura dos acuerdos en `AGENTS.md`: un solo escritor por repo, y un protocolo de cierre y relevo obligatorio,** para que ningún sucesor tenga que adivinar el estado (la redacción completa vive en `AGENTS.md`, este registro es la referencia append-only).
- 11/11 · **El cierre se escribe en la misma rama del trabajo** para no repetir el conflicto add/add de la sesión anterior.
- 11/11 · **Ningún criterio se marca cumplido sin una prueba ejecutada;** si la prueba está pendiente, se escribe pendiente.

## Sesión 22 — La verificación de arranque deja de depender de la memoria (11/11/2026)

- 11/11 · **Los documentos afirmaban cosas caducadas y eso costó errores reales.** ESTADO.md v11 decía que la rama estaba en `ec2bdb2` con 5 commits sobre `main`; estaba en `16dd9f0` con 7. El prompt de arranque traía `?e=` cuando el código lee `?s=` (`js/stand.js:2`) y una referencia de proyecto con una letra cambiada, mientras las 10 apariciones del repo eran correctas. El repo estaba bien: lo que se corrompía era el prompt redactado a mano.
- 11/11 · **El estado vigente se mide, no se recuerda.** `scripts/verificar-arranque.py` imprime desde git rama, HEAD, origin/main, si la rama contiene main, árbol limpio (incluidos los archivos sin trackear), archivos obligatorios, coherencia de los datos de referencia y si existe PR; y genera el bloque de relevo que el sucesor copia. Regla nueva en AGENTS.md: ningún dato volátil se escribe sin fecha y SHA de medición, y el prompt de relevo se copia del script.
- 11/11 · **Un acta fechada no es una contradicción.** ARQUITECTURA.md §8 decía «las 16 tablas» (29/10, P0-02) y §3 decía 17 (esquema actual, con login_intentos de P0-03). Se «corrigió» a 17 y eso falsificó el registro: lo correcto era aclarar que hoy son 17. Lo cazó el revisor independiente; el que escribió no lo vio.
- 11/11 · **Una prueba negativa puede no probar nada.** La primera prueba de que el script detecta una tabla falsa se hizo en un clon de git, que traía la versión commiteada del documento, sin la sección nueva: el script solo dijo «no encuentro la sección». Hay que probar la herramienta contra el estado real, no contra una copia que no lo contiene.
- 11/11 · **Una tabla de referencia sin verificación automática es una promesa, no una garantía.** La primera versión de §9 de docs/dev-local.md decía que el script la comprobaba y no era cierto, y tenía una fila falsa («ninguno» para siete páginas cuando seis cargan config.js y este honra `?env=`). Ahora el script lee la tabla y falla si no coincide con el código.
- 11/11 · **Los datos de referencia viven en su fuente, no repetidos en los documentos.** IDs de proyecto en `config.js`; códigos de demo en `supabase/seed.sql`; parámetros de URL en `docs/dev-local.md` §9. El resto de documentos apunta, no copia.
- 11/11 · **F-7 sigue en_progreso a propósito:** el código está escrito y en rama, pero las cuatro pruebas de pantalla no se ejecutaron. Ningún criterio se marca cumplido sin la prueba ejecutada, aunque el código «parezca perfecto».

## Sesión 23 — F-7 probada en pantalla y lecciones de verificación (11/11/2026)

- 11/11 · **F-7 quedó PROBADA EN PANTALLA por el usuario (local contra staging con `scripts/dev-server.py`) y la tarea pasó a `hecho`.** Las cuatro pruebas y sus textos literales observados: (1) lote parcial (stand `STD-DEMO01`, cupo 4, registrados 2, 1 persona en lista) con botón `Registrar y generar los QR`: modal propio «Confirmar», texto «Vas a registrar 1 de 2 lugares disponibles. Solo se generaran 1 QR por ahora. Podras agregar los faltantes despues con este mismo link, hasta que el administrador cierre la edicion. Continuar?»; tras Cancelar y F5 la cabecera y la tabla quedaron intactas — la RPC no se llamó. (2) ESC cerró el modal dejando la página activa y, sin tocar el ratón, Enter lo volvió a abrir: el foco regresó al botón que lo abrió. (3) Aviso de stand sin personas: modal propio «Aviso», «Todavía no hay personas registradas en este stand.» con un solo botón; tras Aceptar y F5 la base siguió intacta. (4) Dashboard, cerrar edición: modal «Confirmar» con los dos párrafos literales («¿Cerrar la edición del evento?» + «La puerta podrá empezar a operar, pero ya no se podrán editar listas, talentos ni stands. Las cortesías sí se pueden seguir creando.»); Cancelar dejó todo igual, sin recarga.
- 11/11 · **La prueba 3 se documenta tal cual: se probó por INVOCACIÓN FORZADA desde la consola (`datosStand.vendedores.length = 0; document.getElementById('btnTermine').click();`), no como ruta de la UI — y se explica por qué:** `js/stand.js:117` oculta `#barraFija` (donde vive el botón `✅ Terminé: ver mis QR`, `stand.html:141`) justo cuando `vendedores.length === 0`, y el aviso de `js/stand.js:381` exige lo contrario. Se documenta así en lugar de marcarla como prueba de pantalla sin evidencia.
- 11/11 · **Los números de línea de un informe de agente NO valen hasta que los confirma un `grep -n`.** El mismo handler (`btnTermine`) fue citado en dos lecturas como `:310` y `:379`; la buena era `:379` (el 310 era otra lista de ids en el mismo archivo). Regla: todo ruta:linea que se vaya a escribir o a usar para editar se verifica con grep antes.
- 11/11 · **Un criterio de aceptación puede describir una ruta inalcanzable por la UI; eso se detecta leyendo el código ANTES de la prueba** (aquí: la condición de mostrar el botón y la del aviso son contradictorias). Cuando ocurre, se documenta el hallazgo y el criterio no se declara cumplido sin su prueba real.
- 11/11 · **Un literal citado en la documentación debe coincidir caracter a caracter con el código, incluidos los acentos.** Ejemplo real: `docs/arranque-de-sesion.md` decía «Sirviendo la raiz del repo» cuando el script imprime «Sirviendo la raíz del repo» (`scripts/dev-server.py:279`); un literal que el usuario tiene que comparar en pantalla con acento distinto siembra dudas. Corregido.
- 11/11 · **Hallazgo confirmado en sesión: el botón «Quitar» del stand no hace RPC ni diálogo** (`quitarPersona`, `js/stand.js:172`, solo splice local; el botón de la tabla en `js/stand.js:199` lo llama; la función buena `quitarVendedor`, `js/stand.js:120`, no tiene llamador). Pendiente de decisión del usuario como tarea aparte, fuera de F-7.
- 11/11 · **Se acotó el CA2 de F-7 a lo probado en pantalla en vez de intentar probar rutas de error no provocables.** Las rutas de error exigirían forzar un fallo de red (prueba que el proyecto prohíbe), así que el criterio se reescribió para afirmar exactamente las cuatro pruebas ejecutadas y la deuda restante se declaró en la tarea como «PENDIENTE DECLARADO», item por item y con su motivo — sin marcarla como cumplida.
- 11/11 · **Un capítulo del manual no debe describir confirmaciones que no existen en la interfaz.** `docs/manual-usuario/04-stand.md` documentaba la confirmación de «quitar a alguien del stand» cuando ese diálogo no tiene ninguna entrada en la UI (el botón «Quitar» llama a `quitarPersona`, que no dialoga). Se corrigió el capítulo antes de arreglar el bug: el manual describe lo que existe, y el hallazgo queda como tarea aparte.

## Sesión 24 — F-7 fusionada y lecciones de cierre (12/11/2026)

- 12/11 · **F-7 quedó FUSIONADA como PR #14 (merge_commit `ea6ecec`, main anterior `7f8ea40`) y el único check de Actions tras el merge era el despliegue de Pages.** Fusionar con ese único check NO equivale a «los tests pasan»: no hay tests en CI todavía (la Fase C de P1-04 está pendiente). El verde de M-26 se cumplió como «el despliegue no se rompió», no como «los tests pasaron»; se declara así en ESTADO.md para que nadie herede una confianza falsa.
- 12/11 · **Existen DOS copias del repo (Windows `C:\Users\afvel\nitroacceso` y Linux `/home/avelis/nitroacceso`) y un pull en una no mueve la otra.** Paso real de hoy: la copia Linux iba 1 commit por detrás de `origin/main` tras el merge del PR #14 y `scripts/verificar-arranque.py` dio FALLA en la línea «contiene main»; el script tenía razón, el documento no. El verificador detecta esta desincronización y manda sobre cualquier memoria o documento.
- 12/11 · **`gh` CLI no está instalado en el equipo:** el PR se abre por el navegador, con la comparación de ramas y el parámetro `?expand=1`, que es lo que despliega el formulario de título y cuerpo. Ningún agente debe asumir que puede abrir PRs por línea de comandos aquí.
- 12/11 · **Un juez que falla por el proveedor (content_filter) o agota el tiempo NO es un veredicto.** Se sustituye por otro verificador y se deja escrito por escrito cuál se usó, para que la decisión de aceptación sea trazable y no dependa de un fallo ajeno al código.
- 12/11 · **El índice `tareas/README.md` se actualiza en el MISMO commit que la tarea, no después.** El cierre de F-7 del 11/11 dejó el índice mintiendo (`en_progreso`) cuando la tarea ya estaba `hecho`, y lo cazó la revisión de este cierre. Regla: tarea e índice viajan juntos.

## Sesión 25 — higiene de datos rancios y método operativo por escrito (12/11/2026)

- 12/11 · **Ningún cierre deja datos que el propio agente sabe viejos.** La v14 de `ESTADO.md` se escribió antes del merge del PR #15 y la sesión siguiente arrancó con dos afirmaciones falsas: `main` en `ea6ecec` (era `f033750`) y «PR de esta rama: INEXISTENTE» (estaba fusionado). Coste real: el usuario abrió la sesión creyendo que había errores de alcance desconocido. Regla derivada: si un dato va a cambiar por el propio commit de cierre, se escribe **medido, con fecha y SHA de medición**, y acompañado de «caduca con el siguiente commit»; nunca se afirma algo que ya se sabe falso. El cierre se valida con `scripts/verificar-arranque.py`, no de memoria.
- 12/11 · **M-26, aclarado de una vez: es «espera a que el despliegue esté publicado», no «espera a que pasen tests».** Su origen está en el registro de este mismo archivo (línea 74: «el 90% de los "no se reflejó" son deploys sin terminar»). Con Pages en *Deploy from a branch*, el run que hay que ver en verde se llama «pages build and deployment» y lo genera GitHub: **no existe como archivo en el repo**, y por eso `.github/workflows/` solo tiene el keep-alive. Confundir M-26 con «checks de tests verdes» llevó a un agente a declarar un hallazgo inexistente y a consumir un turno del usuario.
- 12/11 · **La cinta amarilla es la frontera entre probar y producir.** Es el banner de `config.js:77-116` (banda oscura abajo, texto ámbar, `STAGING - datos ficticios (no es producción)`), solo con entorno distinto de producción; el blindaje `*.github.io` (`config.js:47-55`) impide que el sitio público apunte a staging. Si no hay cinta, es producción. Estaba documentada para el usuario final pero **no** en los archivos de traspaso: cada agente nuevo la redescubría.
- 12/11 · **Los agentes trabajan en un paralelo, no sobre lo publicado.** Los cambios y las pruebas se hacen en ese entorno y solo después se sube. Queda escrito en `ESTADO.md` §2 (método operativo) para que no dependa de que lo recuerde una persona.
- 12/11 · **Un volcado «literal» de un subagente puede traer líneas que no existen en el archivo.** El pie `ESTADO.md v14 · 216 líneas` llegó dentro de un volcado etiquetado como contenido literal de `ESTADO.md`, y no existe ni en el archivo actual ni en 20 commits de historia (`grep` de «216» = 0 resultados; el archivo real tenía 136 líneas al medirlo sobre la v14, antes de este mismo commit). La instrucción de cierre se había construido sobre ese dato falso; el escritor se detuvo y pidió decisión en vez de inventarlo, que es exactamente lo que hay que hacer. Regla: antes de escribir basándose en un volcado ajeno, se mide con `wc`, `grep` y `git show` sobre el archivo real; y un recuento de líneas auto-declarado en un documento no es evidencia de nada.
- 12/11 · **Un dato volátil escrito a mano se pudre el mismo día, y la cura no es escribirlo mejor, es que una máquina lo compare.** En la v15, `ESTADO.md` afirmaba que `main` estaba en `f033750`; el propio PR que lo contenía lo movió a `fd1e6f6` (PR #16), y el documento nació desactualizado. Desde hoy el cierre se ancla con el marcador `main-medido` y `scripts/verificar-arranque.py` lo compara con el `main` real: si no cuadra, AVISO. Un aviso barato y automático vale más que una promesa de cuidado.
- 12/11 · **Un chequeo mal diseñado es peor que ninguno: el primer criterio era «el marcador debe ser igual al main actual» y, como cada merge mueve main, el aviso saltaba en todas las sesiones.** Un aviso garantizado deja de ser un aviso y se convierte en ruido que se ignora, que es el fallo que veniamos a evitar. Criterio corregido: el marcador debe ser un commit **dentro de la historia de main** (`git merge-base --is-ancestor`). Asi caza el dato inventado o de otra rama y no molesta por un marcador viejo pero verdadero. Se detecto al cerrar la propia sesion que lo introdujo: revisar el diseño despues de fusionarlo no es perdida de tiempo.

## Sesión 26 — Fase C vía A: tests y CI reales, y lo que destaparon (13/11/2026)

- 13/11 · **La primera red de tests del proyecto no usa navegador ni dependencias: habla con staging por RPC, como lo hace la app.** `node --test` con los scripts nativos, cero `npm install`, la config de staging se lee de `config.js`. Coste: la suite entera corre en segundos (7/7, 3,8 s en local). Límite declarado: no ve la pantalla; lo que solo se ve en navegador queda para la vía B.
- 13/11 · **El limitador de login es parte del sistema, no un obstáculo.** 5 fallos por IP cada 15 min. Meter casos de PIN incorrecto en la suite la vuelve autodestructiva: tres pasadas seguidas bloquean staging —y tumban las demos que comparten esa IP— durante 15 minutos. Regla: los negativos gastan cuota y viven FUERA de la suite y del CI, en un archivo manual documentado (`tests/negativos-login.manual.mjs`, que el patrón del CI no ejecuta).
- 13/11 · **Un mapa de datos se equivoca; el código manda.** El resumen previo decía que reautorizar devuelve `false`; el SQL demuestra que devuelve `true` (sin row trigger, el UPDATE vuelve a encontrar la fila) y que un `p_dia` fuera de rango actúa sobre el día 2. El test se escribió contra la verdad del SQL, no contra el resumen.
- 13/11 · **Un candado contra producción se prueba en el caso malo.** No basta con que el código «parezca» comprobar el host: se probó con la URL apuntando a un host de producción y el test abortó con mensaje claro y cero llamadas de red. Un candado no probado no es un candado.
- 13/11 · **Un `git pull` que falla debe detener el proceso.** En esta sesión un `pull --ff-only` falló, el proceso siguió y reportó «todo OK» leyendo un árbol que no era el de GitHub; hubo que sincronizar después. Un paso que falla no se salta: se para y se dice.
- 13/11 · **Los dos hallazgos del servidor se documentan como tareas (F-8, F-9) y NO se arreglan en una fase de tests.** Reescritas de RPC sin `pg_get_functiondef` previo y sin orden explícita del usuario serían exactamente el error que este proyecto ya pagó una vez. El SQL lo ejecuta siempre el usuario.

## Sesión 27 — 2026-11-13/14 (vía B de P1-04, arreglo H-5)

- 13-14/11 · **La vía B de P1-04 se hizo en navegador real contra staging y quedó documentada como PRUEBA, no como test.** El flujo completo de registro (stand `STD-DEMO01`, agregar persona, registrar 1 de 2 con modal propio, resultados, copiar QR, puerta, doble escaneo, edición cerrada/abierta) se corrió con `scripts/dev-server.py` en local y quedó con evidencia literal en `ESTADO.md` §1. Por qué: el criterio «los tests E2E cubren…» exige tests automatizados, y NO existen Playwright ni lint en el repo; la prueba manual se documenta como prueba y el criterio queda sin marcar (decisión del usuario pendiente, notas (u) y (x) de P1-04).
- 13-14/11 · **H-5 (`Finalizar sesión` del stand): limpiar antes de repintar es un orden equivocado; la limpieza va DESPUÉS del último repintado o no se repinta.** El handler llamaba a `renderStand()`, que a su vez ejecuta `precargarNegocio()` y volvía a llenar `Empresa`/`Qué vende` que la misma función acababa de vaciar. Arreglado en `js/stand.js:392-415` (sin `renderStand()`, oculta las 7 secciones y vacía también `inCedulaRec`). Regla: **«una pantalla de despedida no convive con el formulario»**.
- 13-14/11 · **LECCION (error del asistente): antes de denunciar un defecto, `grep` del identificador exacto y lectura del contexto inmediato; una transcripción de subagente NO es evidencia.** Se afirmó que `js/puerta.js` usaba `alert` nativo leyendo solo la llamada, sin leer `js/puerta.js:69`, que sobrescribe `window.alert` con el modal propio (`window.alert = function(msg){ modalAlert(String(msg)); };`). Y se afirmó que el HTML usaba `cardFinalinar` por una transcripción mala de un subagente, cuando el `grep -c` da `cardFinalizar` = 5 y `cardFinalinar` = 0. Ninguno de los dos "defectos" existía.
- 13-14/11 · **LECCION: sesión larga = más errores de lectura.** Las dos denuncias falsas de arriba vinieron de leer con el contexto cargado; se cerró la sesión a tiempo en vez de encadenar más arreglos.
- 13-14/11 · **Relojes desparejados:** la puerta marcó `13/11/2026 23:59:10` (hora del navegador/base) y el commit de esa misma tanda es `2026-11-14 09:07:26 -0300` (reloj del contenedor) — no son el mismo instante y no hay que mezclarlos. Consecuencia: no mezclar fechas de base con fechas de commit; cada dato lleva la fuente de su reloj (línea de ESTADO.md §1).

## Sesión 28 — arranque: datos rancios corregidos y F-9 en curso (14/11/2026)

- 14/11 · **El PR #22 se fusionó y `ESTADO.md` v17 seguía declarándolo «ABIERTO, no fusionado»**, además de declarar como rama de trabajo una rama que ya no existe (`agente/2026-11-13-fix-finalizar-sesion`). El cierre de la Sesión 27 escribió un dato que su propio PR iba a cambiar, que es exactamente lo que prohíbe el anexo «Cierre sin datos rancios». Coste real: la sesión siguiente arrancó con dos pasos pendientes que ya estaban hechos. La culpa es del cierre anterior, no del sucesor; se corrige y se sigue.
- 14/11 · **`supabase/migrations/0001_esquema_inicial.sql` NO es una migración editable: es la foto del esquema de producción del 09/11/2026 y la línea base del versionado.** Lo dice `supabase/README.md` («No edites la 0001»). Consecuencia práctica: el campo `archivos:` de la tarea F-9 apuntaba a la 0001, y eso habría llevado a corregir la RPC en el archivo equivocado. Toda corrección de esquema entra como `0002_...`. Regla: el campo `archivos:` de una tarea se verifica contra `supabase/README.md` antes de escribir SQL.
- 14/11 · **Una tarea que exige `pg_get_functiondef` no se adelanta «porque el repo ya tiene la función».** El repo tiene una copia (`0001:4052-4075`) y el volcado del 09/11 la confirma idéntica salvo el `;` final, pero el contrato vigente lo dicta la base, y el SQL lo ejecuta siempre el usuario. La definición leída del repo sirve para confirmar el bug, no para reescribir la RPC.

## Sesión 28 — el protocolo de relevo se recorta (14/11/2026)

- 14/11 · **El protocolo de cierre y relevo que inventamos para no perder información se convirtió en la principal fuente de trabajo inútil.** Medición de la sesión: dos jueces caídos (uno por `content_filter`, otro por timeout de 30 minutos), tres commits de trámite documental y ningún archivo de la app tocado durante horas. La causa es de diseño: `ESTADO.md` guardaba a mano rama, SHA de `main`, SHA de la rama y estado del PR — datos que git responde en un comando y que por tanto caducan solos. El campo «estado del PR» además nace falso por construcción: el PR se abre DESPUÉS del commit de cierre, así que la sesión siguiente siempre lo encuentra mintiendo.
- 14/11 · **Regla madre nueva: los documentos guardan solo lo que no caduca.** Reglas, decisiones, estados de tareas, rutas, identificadores y textos de mensajes. Lo que git sabe se consulta, nunca se escribe. Única excepción: el marcador `main-medido`, porque el verificador lo compara por pertenencia a la historia de `main` y por eso no puede quedar falso. Se quitaron de `ESTADO.md` las viñetas de «Datos de navegación» y «Estado del PR»; el verificador sigue siendo la autoridad.
- 14/11 · **Arrancar es tres pasos: verificador, leer «Siguiente paso», elegir tarea y trabajar.** Queda prohibido al arrancar corregir SHAs, abrir PRs de la sesión anterior, re-medir datos de navegación o auditar el cierre precedente. Si el verificador da AVISO, se ignora: los avisos no bloquean. Solo una FALLA detiene.
- 14/11 · **Un commit solo documental no va a un juez.** El verificador y `git diff --stat` bastan: no hay comportamiento que juzgar. Mandarlo a un juez es ceremonia que cuesta minutos y no da confianza.
- 14/11 · **Un juez sin tope de alcance no es un juez.** Los dos fallos de hoy fueron de forma, no de criterio: uno esperó 30 minutos en un bucle de `find`/`ls` que no resolvían rutas, y el sustituto pidió `web_search` al final de una auditoría ya terminada. Regla: alcance cerrado por escrito, sin recorridos recursivos, tope de turnos, y si expira se sustituye dejando escrito cuál se usó.
- 14/11 · **Una sesión que no toca la app es una sesión fallida.** Es el criterio que faltaba y el que el usuario puso sobre la mesa: la prioridad es terminar la aplicación, y un relevo perfecto que no produce código no vale nada.

## Sesión 28 — F-9 cerrada y la lección de secuencia (14/11/2026)

- 14/11 · **Un test que afirma comportamiento del SERVIDOR no puede entrar antes que el SQL del que depende.** El caso «dia invalido» se escribió y se subió junto con la migración `0002`, pero la migración la aplica el usuario: el PR se puso en rojo con `6 passed / 1 failed` (`true !== false`) mientras staging seguía con la función vieja. El rojo era correcto y el test estaba haciendo su trabajo, pero el orden elegido obligaba a fusionar con CI rojo. Orden que hay que seguir la próxima vez: **aplicar el SQL en staging → correr la suite → CI en verde → fusionar**. Se detectó a tiempo solo porque el CI se miró ANTES de fusionar.
- 14/11 · **La prueba de una migración no es el «Success» del SQL Editor: es la suite que fallaba antes y pasa después.** Medido hoy: `6 passed / 1 failed` antes de aplicar la `0002`, `8 passed / 0 failed` después, con el mismo árbol de código. Ese contraste es la única evidencia de que el cambio llegó a la base y hace lo que dice.
- 14/11 · **No se marca un criterio de aceptación «porque el cambio es obvio».** El criterio 3 de F-9 hablaba de «día 1 y día 2 legítimos», y la suite solo ejercitaba el día 1. Se añadió el caso «dia 2 legitimo» (autorizar y desautorizar el día 2 comprobando que el día 1 no se mueve) en vez de dar el criterio por bueno leyendo el código. Escribir el test costó minutos; marcar sin él habría dejado una afirmación sin respaldo.
- 14/11 · **F-9 queda arreglada en STAGING, no en producción, y así se escribe.** La `0002` no se ha aplicado en producción y no se aplicará sin orden explícita del usuario. Una tarea marcada `hecho` que en realidad solo está probada en staging es exactamente el tipo de afirmación que este proyecto ya pagó caro.

## Sesión 28 — F-8: la reautorización deja de reescribir la hora (14/11/2026)

- 14/11 · **La migración de F-8 (`0003_f8_preserva_hora_reautorizacion.sql`) es ACUMULATIVA: incluye la validación `p_dia not in (1,2)` de F-9 más el arreglo de F-8.** Producción aún no tiene ni la `0002` ni la `0003`; aplicando un solo archivo no queda con dos migraciones pendientes encadenadas y una sola verificación (conteo + suite) cubre los dos arreglos. La `0002` sigue en el repo como historia, sin editar.
- 14/11 · **Se descartaron columnas nuevas en `vendedores` para registrar el reintento: duplicarían lo que ya va a hacer P1-03 (auditoría).** El arreglo de F-8 se queda en lo mínimo: PRESERVAR la hora de la primera entrada (`is not null` en el `CASE`, que además rescata filas `autorizado` con hora NULL del volcado de producción). El doble escaneo sigue sin dejar rastro en la base y eso se resuelve en P1-03, no aquí.
- 14/11 · **El retorno de la RPC sigue siendo `boolean` y la reautorización devuelve `true`, no `false`.** Cambiar el tipo de retorno exigiría `drop function` y rompería los grants a días del evento. Y un `false` en un reintento haría que `js/puerta.js:477` mostrara «No se pudo autorizar.» en un escaneo que en realidad no rompió nada: `false` queda reservado a rechazos reales (rol, `p_estado`, `p_dia`, fila inexistente).
- 14/11 · **La `0003` de F-8 es ACUMULATIVA y en producción se aplica SOLA:** incluye la validación `p_dia not in (1,2)` de F-9 más el arreglo de F-8, así que la `0002` no se aplica en producción por separado (queda en el repo como historia). Aplicar las dos sería duplicar trabajo y duplicar verificación.
- 14/11 · **El caso «autorizado con hora NULL» se midió en producción y dio 0/0** (conteo de solo lectura del 14/11/2026: 0 filas sin hora en día 1 y 0 en día 2, sobre 15 y 2 autorizados de 84 vendedores), así que la rama `is not null` de la `0003` es defensiva y no se ejercita con los datos reales.
- 14/11 · **`docs/sql/volcado-produccion-2026-11-09.csv` es un volcado de ESQUEMA (DDL), no de datos** (columnas `ord,objeto,ddl`): nunca sirvió para contar filas ni para verificar datos de producción. Para contar, consultas de contaje contra la base, no volcados DDL.

## Sesión 28 — la `0003` aplicada en PRODUCCIÓN (14/11/2026)

- 14/11 · **La `0003` se aplicó en PRODUCCIÓN el 14/11/2026, tras leer la definición real con `pg_get_functiondef('f_puerta_marcar_vendedor')`.** Esa definición era la VIEJA de la `0001` (sin el `if p_dia not in (1,2)` y con `marcado_dia1_at = case when p_estado = 'autorizado' then now() else null end`) y coincidía línea a línea con la `0001` del repo: sin deriva. Orden confirmado una vez más: leer primero con `pg_get_functiondef`, escribir después.
- 14/11 · **La verificación se hizo por booleanos, NO por el «Success» del SQL Editor.** Resultado: `f8_dia1=true`, `f8_dia2=true`, `f9_valida_p_dia=true`, `desautorizar_ok=true`, `anon_puede_ejecutar=true` (anon conserva el `execute`) y `largo_definicion=1091`, valor EXACTAMENTE igual al que dio staging al aplicar la misma migración → el cuerpo de la función quedó idéntico en ambas bases.
- 14/11 · **No se modificó ni una fila de `vendedores` y NO se hizo prueba de humo con vendedores reales:** no se consumió ninguna entrada, no se creó ni borró ningún vendedor de prueba. La primera prueba real será el primer escaneo del evento; tocar datos de producción a propósito para «probar» no es aceptable.
- 14/11 · **Hallazgo registrado el mismo día: en producción un `p_dia` fuera de rango NO se rechazaba con la función vieja — caía en el `else` y marcaba el día 2.** Estaba latente porque la puerta solo envía 1 o 2; la `0003` lo cierra de paso al incluir la validación de `p_dia` de F-9. Con esto F-8 y F-9 quedan aplicadas y verificadas en staging y en producción.

## Sesión 28 — F-11 cerrada: un solo punto tras la hora en la puerta (14/11/2026)

- 14/11 · **El doble punto se arregló por NORMALIZACIÓN de la hora, no tocando la plantilla.** La abreviatura española `p. m.` necesita su punto; el punto sobrante lo añade la plantilla después de la hora. El helper `horaTexto` (`js/puerta.js:132`) formatea con `toLocaleTimeString('es-VE')` y recorta el punto final de la abreviatura (`replace(/\.$/, '')`), no el de la frase: el mensaje queda `...a las 11:59:10 p. m. No se puede autorizar de nuevo.` NO se usó `hour12: false` porque cambiaría el formato a 24 h — un cambio de presentación mayor que la tarea no pide.
- 14/11 · **Añadir líneas a un `.js` desplaza los rangos que cita `docs/dev-local.md` §9, y el verificador lo detecta y falla.** El helper `horaTexto` insertó 8 líneas en `js/puerta.js` y los rangos documentados (`:374-377`, `:1028-1032`) quedaron viejos; el verificador (`k2`) los compara contra el código real. Se reapuntaron a `:382-385` y `:1036-1040`. Lección: los números de línea en documentos caducan con el siguiente cambio de código.
- 14/11 · **`puerta.html` no tenía `autocomplete="off"` en el input del PIN mientras `index.html` sí; ahora están igualados.** Se añadió el atributo en la MISMA línea (`puerta.html:109`), sin líneas añadidas ni quitadas, y sin `maxlength`/`pattern`/`required` que `index.html` tampoco tiene. **La causa de los 4 intentos fallidos de PIN no se determinó:** los PINs son correctos (auditoría de staging solo con booleanos: `puerta_acepta_200000 = true`, `admin_acepta_100000 = true`, ambos en bcrypt, `fallos_15min = 2`). El `autocomplete="off"` es una hipótesis defensiva, NO un diagnóstico: el gestor de contraseñas del navegador pudo sobrescribir lo tecleado en un campo `type="password"` enmascarado. La prueba visual del aviso en pantalla queda pendiente porque en staging `edicion_abierta = true` y la puerta no opera (mecanismo de congelado funcionando).

## Sesión 28 — F-10 cerrada y la copia de trabajo retrasada (14/11/2026)

- 14/11 · **F-10: se eligió arreglar el número (opción A) en vez de renombrar la etiqueta, porque el manual ya promete huecos libres reales.** Y el arreglo va solo en el texto que pinta `Disponibles` (`js/stand.js:216-217`), dejando `lugaresRestantes()` intacta porque la validación de `btnAgregar` la usa (`js/stand.js:218`) y meter la lista dentro la contaría dos veces. Queda abierto si la tarjeta de arriba (`Quedan`, `js/stand.js:75`) debe igualarse con la resta de la lista: decisión del usuario pendiente.
- 14/11 · **Lección operativa: una copia de trabajo retrasada invalida cualquier prueba en navegador.** El 14/11 se descubrió que la copia del usuario estaba 19 archivos atrás de `main` (se saltaron de golpe al hacer `git pull`); una prueba de la propia tarea F-10 se interpretó como fallo de caché cuando era código viejo. Antes de pedir una prueba en pantalla: `git pull` en la copia de trabajo y comprobar que el archivo servido tiene el cambio.

## Sesión 29 — la vuelta atrás probada a volumen: huella, sello y secretos (17/11/2026)

- 17/11 · **La restauración se verifica con HUELLA de contenido, no con conteos.** Conteos iguales no prueban que sean las mismas filas: dos bases pueden tener el mismo número de filas y contenido distinto. La huella md5 del contenido completo de las 15 tablas sí lo prueba (la restauración del volcado de producción del 17/11/2026, tras una prueba destructiva controlada y re-restauración, dio la huella EXACTA de referencia: `e3c3141c1914c4820cd9e4075da86166`, 15 tablas). La huella solo es comparable consigo misma sobre el mismo esquema: añadir o quitar una tabla de la lista cambia el valor sin que haya corrupción. Instrumento reutilizable: `docs/sql/huella-contenido.sql`.
- 17/11 · **La prueba a volumen se hace en STAGING poniendo temporalmente su sello en `produccion`, nunca sobre producción.** Por qué es seguro: las tablas de staging no son legibles por la API REST (`revoke all on all tables in schema public from anon, authenticated`, migración 0001:5018), así que no se publica PII por el camino REST; y el sello se devuelve a `staging` al terminar, verificado. Así el volcado real de producción ejercita su propio camino de ida y vuelta sin exponer datos.
- 17/11 · **NO se regenera el volcado después de rotar los PIN.** Un respaldo es una foto de un momento: lo que importa es que restaure, que se sepa su fecha y que se conozca el delta posterior. Regenerarlo tras cada cambio lo haría frágil y desalineado con las copias en disco. La regla que cubre el caso es: **después de restaurar, rotar los PIN** (el volcado del 17/11/2026 es anterior a la rotación de ese día y devuelve PINs anteriores si se restaura).
- 17/11 · **Ante cualquier filtración de un secreto: se ANULA (rotación), nunca se recupera.** El agente no extrae, no descifra y no muestra credenciales, ni aunque el usuario se lo pida. Un secreto filtrado no se "recupera para cambiarlo": se cambia sin conocerlo. Es la misma lógica de la regla de booleanos del 29/10: lo que se muestra, se filtra; lo que se rota, muere.
- 17/11 · **Incidente de secreto, cerrado el mismo día:** el 17/11/2026 se pegó el volcado de producción en un chat; se rotó el PIN de admin y el de puerta (ambos verificados funcionando) y no se repitió ningún dato en la conversación.

## Sesión 30 — F-13: PIN de 8 dígitos y bcrypt coste 12 (17/11/2026)

- 17/11 · **El PIN nuevo pasa a 8 dígitos y el bcrypt a coste 12 en la MISMA migración (`0004_f13_pin_8_digitos_bcrypt_12.sql`).** Por qué: el coste por defecto de pgcrypto (6, al llamar `gen_salt('bf')` sin argumentos) hacía que un hash filtrado de 6 dígitos se agotara por fuerza bruta en minutos; 8 dígitos más coste 12 son ~6400 veces más caros de atacar. NO se cambia la longitud del login: `f_login` no valida formato y los PIN de 6 existentes siguen funcionando hasta que se roten.
- 17/11 · **La comprobación de PIN repetido (ERR_IGUAL) estaba MUERTA: comparaba texto plano contra un hash bcrypt, condición que nunca es verdadera.** Se arregla en la 0004 comparando con `extensions.crypt()`. Por qué: una validación que nunca se ejecuta da una falsa sensación de control.

## Sesión 30 — F-13 probada en staging (17/11/2026)

- 17/11 · **La compatibilidad de un PIN heredado se prueba creando A MANO un PIN de 6 dígitos por SQL y llamando a `f_login`, no por la interfaz.** Por qué: la rotación ya exige 8 y la pantalla de puerta está bloqueada con la edición abierta (`edicion_abierta = true` congela el módulo por diseño); `f_login` es la misma función que usa la pantalla, así que la prueba vale y no obliga a cambiar el estado del evento. Esa llamada crea una sesión real: limpiar con la función de revocar.
- 17/11 · **El coste bcrypt 12 se acepta: medido en ~300 ms por hash.** Por qué: es una vez por turno (login/rotación) y no afecta al escaneo; 6400 veces más caro de romper que el coste por defecto.
- 17/11 · **Toda migración que reemplace una RPC tiene que dejar en `docs/sql/` la definición anterior EXACTA, capturada con `pg_get_functiondef`, ANTES de aplicarse.** Por qué: revertir con un pegado, no de memoria. Primera aplicación: `docs/sql/f_admin_rotar_pin-antes-f13-2026-11-17.sql` (definición previa a la 0004, capturada el 17/11/2026).

## Sesión 30 — F-13 cerrada en producción y la deuda del CI (17/11/2026)

- 17/11 · **F-13 se cierra con la comprobación hecha DESPUÉS de aplicar, no con el «Success» del SQL Editor.** Los cinco booleanos sobre `pg_get_functiondef` (exige 8 dígitos `true`, queda regex de 6 `false`, tiene `gen_salt('bf', 12)` `true`, queda `gen_salt('bf')` sin coste `false`, arreglo `ERR_IGUAL` presente `true`) se volvieron a correr sobre PRODUCCIÓN tras aplicar la 0004, y la entrada se verificó de verdad entrando a las dos pantallas (admin y puerta) con los PIN de 8 dígitos. Por qué: aplicar una migración no es tenerla aplicada; se verifica leyendo la base, no el archivo.
- 17/11 · **La suite del CI ataca staging real y depende de los PIN de demo del seed (`tests/helpers.mjs` usa `PIN_ADMIN_DEMO`/`PIN_PUERTA_DEMO`, que son los de `supabase/seed.sql`).** Por qué importa: rotar un PIN en staging (lo que se hizo para probar F-13) puso los 8 tests en rojo y bloqueó un PR de documentación por checks que nada tenían que ver con su contenido; el rojo no distingue un fallo de código de un fallo de entorno. Regla operativa: después de cualquier rotación en staging, restaurar los PIN de demo del seed antes de abrir o relanzar un PR. Registrada como tarea [P2-04](../tareas/P2-04-ci-depende-de-pin-de-staging.md).

## 2026-11-20 · Sesión 31

- 20/11 · **P0-08 se hizo con alcance completo (a–g), aprobado por el usuario el 20/11/2026,** incluido el cambio de firma de `f_login` (`p_rol_solicitado text default null`) con contadores separados por rol en `login_intentos` y ventanas propias: puerta 90 segundos, admin 15 minutos. Reapertura con la RPC `f_admin_reabrir_puerta` y auditoría en `reaperturas_puerta` (solo hash de sesión, nunca el token).
- 20/11 · **El SQL de P0-08 va en migraciones nuevas `0005` y `0006`, no editando `0001_esquema_inicial.sql`,** el archivo que se corrompió el 11/11.
- 20/11 · **Incidente de secuencia:** el frontend (PR #37) se fusionó antes de aplicar la `0005` y el login de admin y puerta quedó roto en producción (`PGRST202: Could not find the function public.f_login(p_pin, p_rol_solicitado)`). Regla nueva: ninguna migración que cambie la firma de una RPC del frontend se fusiona antes de estar aplicada; el frontend nuevo debe convivir con la firma vieja o el despliegue va en orden (SQL primero, frontend después).
- 20/11 · **PostgREST no resuelve sobrecargas:** dos firmas de la misma RPC expuesta por REST producen `PGRST203` en las llamadas de un solo argumento (HTTP 300). Prohibido dejar sobrecargas vivas; por eso la `0006` retira `f_login(text)` con `drop function if exists`. El archivo de la `0006` queda en la rama `agente/2026-11-18-p0-08-retirar-sobrecarga` pendiente de PR: el SQL ya está aplicado en staging y producción, falta fusionar el archivo.
- 20/11 · **Toda tabla nueva en `public` exige añadirla a `v_excluidas` de `docs/sql/volcado-datos.sql` y `docs/sql/verificar-conteos.sql`,** o el generador de P0-07 aborta con `TABLA NUEVA SIN UBICACION` (lo detectó el juez antes de fusionar; `reaperturas_puerta` se añadió en su momento, commit `83a2d6f`).
- 20/11 · **La fecha del prompt de relevo puede venir caducada:** las pruebas de esta sesión son del 20/11/2026 aunque el prompt dijera 18/11. La fecha se toma de `date -u` y de los commits (git es la autoridad), no del prompt; la evidencia contradicha se corrige, los registros históricos fechados se dejan como están.

## 2026-11-22 · Sesión 32

- 22/11 · **P1-01 fases 2a (ledger, `0008`) y 3 (cédulas duplicadas, `0009`) estaban en el repo y en `main` (PR #40) sin ficha ni pruebas.** Los commits solo tocaron SQL y la ficha seguía diciendo "fase 3 pendiente". Riesgo real: la documentación mentía y una sesión siguiente habría reimplementado trabajo ya hecho o cerrado la tarea sin pruebas. Regla reafirmada: cada cambio actualiza ficha+ESTADO+DECISIONES en el mismo commit, y un cambio inexplicado se audita con `git log`/`git show` (un cambio inexplicado es un incidente), nunca se asume.
- 22/11 · **La reconciliación se hace en rama nueva off `origin/main` y toca SOLO documentación.** El SQL de 0008/0009 no se modifica (está correcto). Para cerrar P1-01 faltan tests de ledger/cuadre/duplicados y confirmar aplicación de 0008/0009 en staging con consulta de conteo (el "Success" no es verificación). El test de la RPC de anulación debe evitar datos destructivos sobre staging (usar rutas de error y/o limpiar lo creado).

## 2026-11-22 · Sesión 33

- 22/11 · **P0-09 implementado con alcance SEGURO (aprobado por el usuario):** `login(pin, rol)` pasa `p_rol_solicitado` explícito (admin/puerta) y deja de comprar en el cubo legado `null`; el CI cubre firma de 2 argumentos, compatibilidad de 1 argumento (sin PGRST203) y rechazo de rol inválido sin consumir cubo. La prueba de aislamiento de 5 fallos se deja en `tests/negativos-login.manual.mjs` (MANUAL, fuera de CI) porque provocarla bloquea la puerta 90 s en staging y puede tumbar escaneo / la corrida siguiente — mismo motivo que ya mantenía los negativos fuera del CI.
- 22/11 · **Regla reafirmada:** los tests que provocan fallos de login no van al pipeline; la cobertura de aislamiento por rol se ejecuta a mano y se deja registrado que gasta el limitador.

## 2026-11-22 · Sesión 34

- 22/11 · **P2-04 se resuelve con staging compartido + preflight (opción A, decisión del usuario), NO con un proyecto Supabase propio de tests.** Por qué: el proyecto propio exige crear proyecto, aplicar 0001-0009 + seed y una clave publicable nueva en el repo — coste alto frente a un guardián (preflight) que elimina la ambigüedad del diagnóstico. La idea del entorno propio queda como orientación futura si el CI vuelve a estorbar; NO se registra tarea nueva.
- 22/11 · **Consecuencias honestas de la opción A:** rotar un PIN sigue tumbando el CI, ahora con mensaje explícito `ENTORNO STAGING NO PREPARADO` (falta declarada de entorno, no de código); las pruebas manuales siguen compartiendo base con el CI (incluida la mutación no restaurada de `V-DEMO02` en escaneo, riesgo (b) documentado); el preflight gasta como máximo 1 intento de login por rol y corrida.
- 22/11 · **El preflight va en un paso PROPIO del workflow (`.github/workflows/ci.yml`), NO dentro de cada suite, a propósito.** Por qué: 3 suites × 2 logins fallidos cuando el entorno está roto quemarían el limitador de `f_login` (5 fallos por IP y rol cada 15 min) y taparían el diagnóstico. Se comprueba a mano con `node tests/preflight-entorno.mjs`; remediación y evidencia en `docs/dev-local.md` §6.

## 2026-11-22 · Sesión 35

- 22/11 · **P2-04 se CIERRA: el criterio (a) quedó probado en el CI real, no solo en local.** La opción A (staging compartido + preflight) ya estaba decidida en la Sesión 34; en el CI del PR #44 (run `45046841967`) el paso `Preflight del entorno de staging (P2-04)` corrió en `success` ANTES de las suites, y la prueba negativa en una copia del repo en `/tmp` (con PINs inexistentes) devolvió `ENTORNO STAGING NO PREPARADO … (rechazado)` con exit 1 y sin revelar ningún valor de PIN. Por qué importa: el CI ahora distingue entorno roto de código roto en producción de código, no solo en la máquina local. Queda declarado como pendiente único el riesgo (b): la suite muta `V-DEMO02` y no lo restaura.
- 22/11 · **El verificador informa los PR fusionados como `#NN closed`, sin distinguir `merged: true` de un PR cerrado sin fusionar.** Eso ya provocó un desvío al arrancar la sesión: se llegó a sospechar un commit huérfano en la rama `agente/2026-11-22-cierre-sesion` cuando en realidad el PR #43 estaba fusionado y `a5536a1` era ancestro de `origin/main`. Conclusión operativa: ante un `#NN closed` del verificador, comprobar `merged` por API antes de concluir nada (un PR "closed" del verificador puede estar perfectamente fusionado). No se corrige el script en esta sesión y no se abre tarea por ello.

## 2026-11-22 · Sesión 36

- 22/11 · **Rol `supervisor` con PIN propio (se descartaron usar el PIN de admin o un híbrido).** Por qué: mínimo privilegio — la tablet de la puerta no debe llevar un token de admin, que vale para todas las RPC de administración.
- 22/11 · **`f_sesion_ok(p_token,'puerta')` acepta también `supervisor`** en vez de reescribir las 15 `f_puerta_*`. Por qué: un solo punto de cambio, menos riesgo; `'admin'` sigue estricto y no se amplía.
- 22/11 · **Reabrir una lista exige supervisor/admin; cerrarla sigue permitido al operador.** Por qué: cerrar es flujo normal del manual; reabrir es la acción que deshace.
- 22/11 · **Auditoría en tabla nueva `acciones_supervisor` con el hash sha256 de la sesión, nunca el token.** Por qué: mismo patrón que `reaperturas_puerta` (0005).
- 22/11 · **Dos huecos que el juez encontró y se cerraron antes de aplicar el SQL:** `p_objetivo` nulo en `f_admin_rotar_pin` rotaba en silencio el PIN de supervisor (se descarta el nulo antes del `not in`), y `ERR_IGUAL` solo comparaba contra el PIN del rol destino (ahora contra los tres, para que un PIN repetido no deje al admin sin poder rotar).
- 22/11 · **Incidente del placeholder `TU_PIN`:** el SQL de ejemplo se ejecutó tal cual y quedó una credencial conocida en staging. Reglas nuevas: los SQL de ejemplo que se entregan al usuario no llevan nunca un valor literal entre comillas que pueda confundirse con un dato real (se usan marcadores tipo `<8 DIGITOS>`), y tras cargar una clave se verifica con un booleano que el marcador no quedó guardado.

## 2026-11-23 · Sesión 37

- 23/11 · **Se adopta `docs/protocolo-emergencia.md`, escrito a medida de este proyecto.** Motiva el incidente de este día: se aplicó un protocolo de emergencia genérico que asumía transacciones abiertas y archivos a medias — cosas que aquí no ocurren (el agente nunca ejecuta SQL; las escrituras son commits atómicos) — y que además no entregó como línea única para pegar la reversión de `edicion_abierta`.
- 23/11 · **La reversión de `edicion_abierta = true` quedó sin ejecutar en staging durante unos minutos** hasta que se detectó. Regla nueva permanente: toda instrucción con escritura en `config` lleva su reversión en el mismo bloque, numerada, en el mismo turno.
- 23/11 · **Modo degradado definido en el protocolo:** en una emergencia que solo afecta al equipo del usuario, lo que no depende del usuario ni de la base sigue trabajando local (lectura, docs, código commiteado), con la regla una unidad de trabajo = un commit; el trabajo no se reanuda hasta que el usuario escriba `continúa`.
- 23/11 · **La migración `0011_p1_02_revalidacion_estado_puerta.sql` está aplicada y verificada en STAGING (3 filas en el catálogo, firmas 4/3/4, retorno `boolean`, guardas presentes) y NO en producción.** Por qué: probar antes, mismo patrón que la `0003` de F-8. Riesgo abierto mientras tanto: en PRODUCCIÓN el servidor todavía no revalida día/edición en cada autorización — validan el servidor las guardas solo en staging — mientras que el cliente `js/puerta.js` sí revalida en cada escaneo (protección real pero no de servidor). SQL pendiente de ejecutar por el usuario en producción.
- 23/11 · **El CI depende del estado de `config` de staging y ahora se adapta a él.** El test que fijaba `p_dia: 1` a mano rompió al avanzar el día del evento (`dia_activo = 2` en staging, fruto de la prueba real de la fase 1): la RPC hacía EXACTAMENTE lo que la fase 2 pide y el test la castigaba. Corregido en `tests/escaneo.test.mjs`: la suite lee `dia_activo` con `f_puerta_estado` al cargar y `tests/preflight-entorno.mjs` valida `edicion_abierta`. Deuda reconocida: un CI que depende de datos mutables (se añade a la familia de P2-04).
- 23/11 · **Mensajes con salida obligatoria: un aviso que deja al operario sin camino de vuelta es un fallo de la norma v2.2 aunque el mensaje sea correcto.** La tarjeta "Evento aún abierto" solo ofrecía "Salir", que borra la sesión, y no se recuperaba aunque la base volviera a `false`. Nace el botón **"🔄 Comprobar de nuevo"** (`reintentarEstadoEvento()` + timeout de 10 s + limpieza de panel y aviso): todo bloqueo de pantalla lleva una salida que no destruya nada y un camino tan simple como el que la causa de vuelta.
- 23/11 · **Deuda: `alert()` nativo en `verificarEstadoEvento()` (`js/puerta.js:262,271`).** Hoy está enmascarado por el shim `window.alert → modalAlert` (`js/puerta.js:69`), así que el efecto es de modal propio, pero conviene limpiarlo a las reglas v2.1 cuando se toque esa función. No se toca ahora: los cambios extra sin prueba son deuda, no mejora.
- 23/11 · **Nota de proceso: los subagentes que transcriben código no son fiables.** Hoy se reportó que `llamar` quedaba sin `return` cuando la lectura real del archivo mostraba que estaba. Es la misma lección del 13-14/11 (volcados "literales" con líneas inexistente) repetida en otra forma: toda cita de código se verifica contra el archivo antes de actuar sobre ella, venga de subagente, resumen o memoria.

## 2026-11-23 · Sesión 37 (cierre final — `0011` en producción)

- 23/11 · **La migración `0011_p1_02_revalidacion_estado_puerta.sql` está aplicada y verificada también en PRODUCCIÓN — la entrada anterior de esta misma fecha que decía "NO en producción" queda SUPERADA por esta, no se borra (es el acta de cómo se trabajó).** Las tres RPC de marcado (`f_puerta_marcar_vendedor`, `f_puerta_marcar_persona`, `f_puerta_marcar_cortesia`) quedan con las mismas firmas (4/3/4), retorno `boolean` y guardas `edicion_abierta`/`dia_activo`/`dia1_cerrado` que en staging, y con las mismas longitudes en bytes (2544 / 1765 / 1711). Cómo se comprobó: ANTES de sustituir nada se corrió `pg_get_functiondef` de las tres en producción y se verificó que las definiciones de producción eran idénticas al cuerpo base (del que salió la 0011), de modo que no se perdiera ningún cambio local; después de aplicar, la verificación fue contra el catálogo de Postgres (3 filas, firmas y retornos), no por el "Success" del SQL Editor. Con esto el criterio 3 de P1-02 queda cerrado en SERVIDOR en los dos entornos.
- 23/11 · **Riesgo operativo que abre la 0011 en producción: la puerta queda atada a `config.dia_activo`, que hoy está en `2`** (`dia1_cerrado = false`, `dia2_cerrado = false`, `edicion_abierta = false`). Debe revisarse ANTES del evento: si el evento arranca por el Día 1, hay que dejar `dia_activo = 1` a propósito y ANTES de abrir la puerta, porque el flujo del supervisor solo avanza de día, no retrocede.

---

## 23/11/2026 · F-4 se cierra como «ya implementada», no se re-implementa

- La tarea F-4 quedó `pendiente` desde el 29/10 describiendo un defecto que P0-04 resolvió el 30/10 (commit `f87fb0f`) al introducir `dibujarPieQR()` en `config.js`.
- Se cierra con evidencia medida y sin tocar código: (a) pantalla de staging con `Codigo: LST-DEMO01-D1` bajo el QR; (b) `f_link_talento_ver("TAL-DEMO01")` devuelve ese mismo `codigo_corto`; (c) árbol git limpio y `stand.html` intacto; (d) `f_puerta_lista` encuentra `LST-DEMO01-D1` y `LST-DEMO01-D2`, así que el fallback manual del día del evento funciona.
- Por qué así y no reescribiendo: volver a tocar una pantalla declarada congelada (ARQUITECTURA.md §7) no aportaba nada y añadía riesgo.
- Regla que deja: una tarea nacida de un hallazgo se contrasta con el código actual ANTES de abrir rama; si ya está resuelta, se cierra con evidencia y se anota qué commit la resolvió.

---

## 23/11/2026 · F-5, M-33 y M-34: tres tareas de frontend cerradas con prueba en pantalla

- F-5: `aplicarParametrosURL()` en `js/puerta.js` se llama también tras el login, así que un link `?lista=`/`?v=`/`?cl=`/`?ci=` ya no se pierde cuando no había sesión. Solo pre-llena el campo; no busca solo.
- M-33: la pantalla de anulado del aliado deja de mostrar texto crudo y explica en llano qué pasó, qué no se puede usar y con qué código reclamar. Los valores de la base se pintan con `textContent`, nunca dentro de `innerHTML`.
- M-34: la tarjeta del aliado muestra `Creado: dd/mm/aaaa` con una función propia (`fechaCorta`), no con `toLocaleDateString`, para que el formato no cambie según el navegador.
- La prueba de M-33 exigió anular `ASI-DEMO01` en staging: se hizo con reversión incluida en el mismo turno y se verificó por RPC (`estado: activa`, `razon_anulacion: null`). Regla que confirma: toda mutación de datos de prueba en staging viaja con su reversión y se verifica por dato, no por el «Success» del editor.

---

## 24/11/2026 · M-36 fase 1: reclamos nativos, sin salir de la app

- El usuario aprobó el brief y la tabla RQ-01…RQ-15 el 23/11/2026, con una decisión explícita: **los avisos son solo dentro de la app**. No hay correo automático ni ningún canal externo; el módulo es nativo y la mejora continua se verá cuando esté completo.
- El reclamo no cambia estados ni cupones: es registro y seguimiento. La seguridad vive en el servidor (RLS cerrada, `revoke all` para `anon`, todo por RPC, `security definer` con `search_path` a `public, pg_temp`).
- El formulario se probó de punta a punta con un reclamo real (`REC-CEB4AD`): crear, consultar, ver en la bandeja, responder y volver a consultar. El código `REC-XXXXXX` es la única llave del reclamante, así que la vista pública no devuelve datos personales ni la nota interna.
- Se rechazó el atajo de «avisar por correo» por ahora: no hay motor de envío y el usuario no quiere externalizar nada hasta que el módulo esté completo.

---

## 24/11/2026 · Orden de despliegue: primero la base, después el frontend

- El PR de M-36 fase 1 se fusionó y Pages publicó el frontend el mismo día, mientras la migración `0012` solo estaba aplicada en staging: durante unos minutos producción tuvo el botón `Reclamar` y la bandeja sin las funciones detrás (el contador del panel lo absorbe con «No se pudo cargar el contador» y el reclamo falla con aviso en la tarjeta, así que no se rompe la página, pero el módulo queda a medias).
- Se resolvió aplicando `0012` en producción y verificando por catálogo el mismo día. Lección para las próximas fases: **la migración va primero** (staging y producción) y el frontend se fusiona después, o ambos en el mismo lote con el SQL ya ejecutado.
- Regla que se añade al control de cada PR que traiga SQL nuevo: decir en la descripción **en qué entorno está aplicada ya la migración** y si el frontend depende de ella.

---

## 24/11/2026 · Cómo se valida una prueba de pantalla: túnel + RPC

- El agente corre en Linux y el usuario prueba en Windows. Hasta hoy la prueba dependía de que el usuario levantara `scripts/dev-server.py` en su equipo. Desde el 24/11/2026 se hace al revés: el agente sirve el repo por `scripts/dev-server.py` en su máquina y lo publica con un túnel `cloudflared` (`*.trycloudflare.com`), que retira el CSP y fuerza `__NA_ENV__="staging"`. El usuario abre el link en su navegador y prueba; no instala nada.
- El agente valida por su cuenta con RPC de solo lectura (clave `anon` de staging leída de `config.js`, nunca impresa): estado de la asignación, del reclamo, de las listas. Lo que el usuario ve en pantalla se contrasta contra ese dato. Una captura de pantalla no es prueba.
- Toda mutación de datos de prueba en staging sale con su reversión en el mismo turno y se verifica por RPC, no por el «Success» del editor.
- El túnel es público mientras está arriba: se levanta solo para la prueba y se baja al terminar la sesión.

---

## 25/11/2026 · P1-03 unidad 1a-2: privacidad de la cédula, consentimiento y el aviso público

- **Enmascarar la cédula en el cliente ahora y en las RPC después.** La máscara `123•••78` (unidad 1a, `cedulaMascara` en `config.js`) hoy solo esconde el dato al pintar: la RPC sigue enviando la cédula completa al navegador. Se decide en dos pasos a propósito: primero el render (barato, sin tocar la base), después el SQL/RPC (unidad 1b) para que el dato completo **ni siquiera llegue al navegador**. El dato completo solo tiene que existir donde hay que cotejar contra la cédula física en la puerta.
- **Sin casilla de consentimiento obligatoria en los formularios públicos.** Tanto `reclamo.html` como el bloque de reclamo de `aliado.html` llevan la línea de finalidad y el enlace al aviso, pero NINGUNA casilla `required` ni validación que bloquee el envío: hay una prueba de pantalla pendiente del formulario vacío de M-36 y no se puede romper el flujo ya probado. El aviso informa; no bloquea.
- **`privacidad.html` sin `noindex` por ser aviso público.** La regla de G6/P0-06 es que toda página nueva nace con `noindex, nofollow` (las 12 sensibles lo llevan) y que solo `index`/`acceso-denegado` lo omiten por ser pantallas neutras. El aviso de privacidad es el tercer caso, distinto de los dos: es una página pública que los formularios enlazan y que el usuario puede compartir, así que indexarla no expone datos. Lleva igualmente `referrer no-referrer` y su CSP (hash de su propio `<style>`, sin `connect-src` a Supabase porque no llama a la base).

---

## 25/11/2026 · Verificación automática de los hashes CSP en el arrancador

- Defecto P0 confirmado en pantalla: `puerta.html` se veía SIN estilos en producción. Su meta CSP declaraba en `style-src` un hash (`sha256-ijztkVW...`) que no correspondía al contenido real de su único bloque `<style>` (`sha256-No2qdSo38EbkKjiSSCIvfL3K8i1CUlBEs552Pj3cgIM=`, roto por el commit `18e0c95` del 20/11/2026 al añadir `.aviso-error{...}` sin recalcular). El navegador descartó el bloque entero y la página, que no tiene ningún otro CSS, quedó sin estilos.
- Por qué nadie lo vio: fallo silencioso. Sin error visible en consola para el usuario (solo el mensaje de CSP, que nadie mira), sin prueba automática, y el único síntoma era estético. Fue el usuario el que avisó mirando la pantalla, no ninguna verificación.
- Decisión: a partir de hoy los hashes CSP se verifican AUTOMÁTICAMENTE en `scripts/verificar-arranque.py` (sección j3): para cada .html de la raíz, cada `sha256-` declarado en `style-src` y `script-src` de cada meta CSP debe coincidir con el hash real de los bloques `<style>` y scripts inline (bytes exactos entre etiquetas, como los hashea el navegador). Un desajuste es `[FALLA]` con `archivo:línea`; páginas sin meta CSP no se verifican. Regla operativa derivada: al editar CUALQUIER byte dentro de un bloque `<style>` o de un script inline que lleve hash declarado, el hash de la línea del meta CSP se recalcula en el mismo cambio, sin excepción.

---

## 25/11/2026 M-39 · Informe a patrocinadores: solo AGREGADO, nunca datos personales

- Decisión: a patrocinadores solo se les entrega AGREGADO (totales por segmento, día, stand, empresa, cargo y motivo de cortesía). Nunca nombres, cédulas, correos ni teléfonos.
- Por qué: el aviso de privacidad publicado dice literalmente que la app "no los vende ni los entrega a empresas de publicidad ni a otras organizaciones" (`privacidad.html:78-79`). Entregar datos personales hoy rompería lo ya prometido a las personas registradas, y el consentimiento no es retroactivo: no hay ni una columna de consentimiento en el esquema.
- Regla derivada: los grupos con menos de 3 personas se publican agrupados como "(grupos de menos de 3)" para impedir la reidentificación. Aplicado en `cargos`.
- Consecuencia abierta: para entregar datos personales a un patrocinador hace falta P1-06 (política v2 + consentimiento explícito + exportación auditada), y solo para quienes lo autoricen DESPUÉS de la nueva política.

---

## 25/11/2026 P1-05 · Revelar una cédula por vez, con motivo y rastro

- Decisión: la máscara no se quita. Se revela UNA cédula por vez, con motivo escrito obligatorio (≥10 caracteres) y con fila en `accesos_datos` ANTES de devolver el valor. Solo rol admin.
- Por qué: enmascarar del todo impediría casos legítimos (una reclamación, un duplicado, un premio); quitar la máscara de forma general haría imposible saber quién miró qué. El registro previo garantiza que no existe revelado sin rastro.
- Alcance v1: pantalla de Aliados. Las demás pantallas (talento, stands, cortesías) necesitan primero que sus RPC devuelvan el `id` del registro.
- Fallback aprobado: `docs/sql/revelar-cedula.sql`, ejecutado por el organizador en el SQL Editor, para el día del evento cuando no hay tiempo de desplegar; su traza queda en el log de Supabase, no en `accesos_datos`.

---

## 25/11/2026 · Incidente: SQL entregado a mano en el chat

- Qué pasó: al entregar la migración `0014` en el chat, el SQL se recompuso a mano y se perdieron dos líneas del bloque `cortesias_por_razon` (el join quedó como `on x.x = x.x` y desaparecieron el `where estado='activa'` y el `group by`). El SQL Editor respondió `Success`, que no prueba nada. El error se detectó al revisar el mensaje contra el archivo del repo, no por la herramienta.
- Regla derivada (1): el SQL se entrega SIEMPRE leído del archivo del repo, nunca recompuesto en el mensaje.
- Regla derivada (2): todo `create or replace` se verifica comparando `prosrc` en la base con la versión correcta y ejecutando la función con un token inválido, no con el "Success".

---

## 25/11/2026 · Juez sustituido durante la sesión

- El agente `reviewer` (modelo `apts/slave`) falló dos veces seguidas con "Stream ended without finish_reason", sin llegar a emitir veredicto. Se sustituyó por `oracle` en cuatro revisiones acotadas (SQL de M-39, frontend de M-39, re-revisión de conteos, P1-05).
- Queda anotado que el juez usado fue `oracle` y no `apts/slave`.

---

## 26/11/2026 · M-39: traslado de dashboard a estadísticas

- Decisión: la tarjeta "🤝 Informe para patrocinadores" se movió de dashboard.html a estadísticas.html.
- Por qué: el usuario pidió moverla al módulo de estadísticas. Dashboard debe mantenerse limpio; las estadísticas ya son la pantalla de datos y reportes.
- Consecuencia: se reescribió dashboard.html (quitar tarjeta), estadísticas.html (agregar tarjeta), js/estadisticas.js (agregar funciones M-39), js/dashboard.js (quitar listener M-39). PR #60 fusionado.

---

## 26/11/2026 · P1-05: hover-reveal en lugar de modal+motivo, eliminación de auditoría

- Decisión: la cédula en Aliados se revela al pasar el mouse sobre ella (hover-reveal), sin botón, sin modal, sin motivo, sin rastro auditado. Se eliminó la sección "🔎 Cédulas reveladas" de admin.
- Por qué: "es un completo despropósito, admin está sobresaturada". El administrador tiene acceso a todos los datos de todos modos, la auditoría no añade valor en este contexto.
- Consecuencia: se eliminó el botón "👁 Ver" de aliados.html, la sección "🔎 Cédulas reveladas" de admin.html, las funciones `revelarCedulaAliado`, `modalPromptTexto` y `cargarAccesos`. Se dejó pendiente borrar la migración 0015 (`f_admin_revelar_cedula`, `f_admin_listar_accesos_datos`, tabla `accesos_datos`) — no es urgente, la migración ya aplicada no hace daño. PR #61 fusionado.

---

## 26/11/2026 · Cosmético: botón "volver al dashboard" arriba y abajo en todas las páginas

- Decisión: todas las páginas que se abren desde dashboard (admin, estadísticas, aliados, cortesias, reclamos) deben tener el botón/enlace "← Volver al dashboard" tanto arriba como abajo.
- Por qué: coherencia visual y usabilidad — el usuario no debería tener que hacer scroll para volver al dashboard.
- Consecuencia: admin.html y reclamos.html ganaron un botón arriba (ya tenían uno abajo). Se actualizó el hash CSP de admin.html por el CSS nuevo. PR #62 fusionado.

---

## 28/11/2026 · M-38: Invitaciones a coordinadores (opción B — registro interno)

- Decisión: coordinadores son designados por la mesa técnica (admin). No hay página pública de solicitud. El admin envía un link profesional (`coordinator.html?i=INV-XXXX`) por WhatsApp, el coordinador abre el link, ingresa nombre + contacto, confirma su acceso → se genera código `COORD-XXXX` → redirige a `coord.html`.
- Se creó `coord-invitas.html` como página independiente para gestión de invitaciones (crear, ver lista colapsable/dinámica sin lista infinita, aprobar/rechazar con motivo ≥10 caracteres). Sección de coordinadores removida de `admin.html` (ya estaba saturada).
- Dashboard: botón "👥 Coordinadores" → abre `coord-invitas.html`.
- Migración SQL `0022`: tabla `coordinator_invitations` + RPCs `f_coordinador_aceptar`, `f_admin_listar_invitaciones`, `f_admin_rechazar_invitacion`, `f_admin_aceptar_invitacion`.

---

## 28/11/2026 · Método de trabajo con Pull Requests

- Decisión: el agente trabaja en una rama `agente/AAAA-MM-DD-tema`, push al origin, y le entrega al usuario los datos EXACTOS para abrir el PR. El usuario abre, pega título, pega cuerpo, confirma merge, fusiona.
- Por qué: el agente NO debe tener token de GitHub ni usar `gh` para abrir PRs. El agente solo push y entrega los datos. El usuario es quien revisa y fusiona (regla de `AGENTS.md`: "SOLO el usuario revisa y fusiona el PR").
- Regla derivada: cada PR lleva SIEMPRE cuatro bloques:

  1. **URL** (formato: `https://github.com/afvelis/nitroacceso/compare/main...agente/AAAA-MM-DD-tema?expand=1`)
  2. **Título** (Ctrl+A → Ctrl+V, texto exacto)
  3. **Cuerpo** (Ctrl+A → Ctrl+V, Markdown estructurado: «Que cambia», «Verificado», «Pendiente»)
  4. **PRUEBA DEL OBJETIVO** (dato a dato: arriba `main ← rama`, «Able to merge» verde, conteo de archivos/cambios, checks corriendo)

- El agente NO pregunta «¿listo para crear el PR?» ni «¿qué número de PR es?». Entrega los datos, el usuario los pega, el usuario confirma `creado` o `fusionado`. El agente verifica con `git fetch origin && git log origin/main --oneline` que el merge está en el historial.
- Este método quedó registrado con el PR #64 (P0-09). Future sesiones deben encontrar este registro y aplicar el mismo patrón sin necesidad de que el agente lo explique.
- Bloqueo de seguridad: el agente `gh` no tiene autenticación (`gh auth status` → not logged in). Este registro evita que nuevas sesiones pierdan el método.

---

**30/11/2026 · Sesión P2-02 puntos 6 y 7**

P2-02 continuó con dos puntos más de la lista de pendientes:

- **Punto 6 — Unificar manejo de errores:** 0 `alert()` nativos restantes, 0 `innerHTML`/`textContent` con `e.message` sin `escaparHtml`. Se reemplazaron alertas de admin.js por `modalAlert()`, se añadieron `console.error` con contexto en 25 puntos de error, se añadieron mensajes genéricos de error al usuario. Archivos: admin.js, aliados.js, coord-invitas.js, coord.js, estadisticas.js, stand.js.
- **Punto 7 — Accesibilidad:** se implementó focus trapping real en modales (Tab cicla entre primer/último focusable) en ui-modals.js (15 páginas) y puerta.js (modales inline). Se añadieron Enter key handlers en puerta.html (pin/búsqueda) y coord.html (login). Se reparó login de coord.html (btnEntrar sin handler). Se añadieron handlers para forms de coord (talento/stand/salir). Touch targets con `min-height:44px` en base.css y puerta.html inline. CSP hash recalculado para puerta.html tras cambios CSS.

Correcciones al cierre: CSP hash desactualizado (puerta.html) y dev-local.md §9 desactualizado (líneas de puerta.js). Ambos corregidos y verificados con `scripts/verificar-arranque.py` (15 OK, 3 AVISOS, 0 FALLAS).

**17 commits** en rama `agente/2026-11-28-m38-coordinadores` (HEAD `96e703f`), push a origin completado. Pendientes para próxima sesión: modo prueba visible, export CSV/JSON desde dashboard, buscador global por cédula.

---

**01/01/2027 · Incidente y reparación de producción: faltaba la migración 0010**

- **Qué pasó:** el login de producción (`nitrotalentos`) respondía 400 aunque el PIN fuera correcto. Causa medida (`information_schema` + `pg_proc`): `f_login` en producción era la versión de la **0018**, que consulta `config.pin_supervisor`; esa columna (y la tabla `acciones_supervisor`) las crea la **0010**, que se había aplicado **solo en staging** (así lo decía `tareas/P1-02:74`) y nunca en producción. La 0011 y la 0018 se fueron aplicando a producción sin notar la ausencia de la 0010; la verificación del 28/11 fue "por catálogo", no probando un login real en producción.
- **Por qué no se detectó antes:** el proyecto quedó pausado tras el cierre del 30/11/2026 (último commit `ab57f78`) y staging (adoqujnnnrlgmvwbnwbl) fue pausado por Supabase tras inactividad (~1 mes). Nadie volvió a abrir la app de producción.
- **Las claves no se perdieron:** los PIN de admin y puerta seguían guardados como bcrypt (verificado con booleanos). Como bcrypt es irreversible, se fijaron PIN nuevos de 8 dígitos con `extensions.crypt(..., gen_salt('bf', 12))` por SQL directo (el usuario los eligió y ejecutó; no se escriben en el repo).
- **Secuencia aplicada y verificada en producción (01/01/2027):** `0010` (crea `pin_supervisor` + `acciones_supervisor`, verificado 5 booleanos) → **re-aplicar `0018`** (la 0010 pisa `f_login` y `f_puerta_cerrar_lista` con versiones sin auditoría; la 0018 es la vigente y depende de la 0010; verificado 8/8 RPC con `registrar_auditoria`) → `0019` (F-2 orden de Mis links) → `0022` (M-38 invitaciones: tabla + 6 RPC).
- **Regla derivada:** una migración aplicada solo en staging NO cuenta como aplicada; el orden de las migraciones es parte de la migración. Antes de dar por aplicada una migración en producción, verificar con booleanos el objeto que crea y **probar el flujo real** (login/RPC) en producción, no solo "el catálogo".
- **Estado tras la reparación:** login admin en producción entra al dashboard (verificado en pantalla). Staging quedó con huecos propios: `0014`, `0019`, `0022` y `0023` (se igualará aparte). El frontend de producción (Pages, `main` = `61caf7d`) sigue sin el resto de P2-02 ni el buscador (26 commits en la rama, sin PR ni merge).

---

**01/01/2027 · Keep-alive: pinga producción y staging leyendo config.js**

- **Diagnóstico:** las 3 corridas fallidas de "Keep Supabase Alive" (25, 28 y 31 dic) murieron en `curl: (6) Could not resolve host: exrbwctegkzxurzwihvh.supabase.co`. El workflow apuntaba a producción; el host no resolvía (coherente con el proyecto pausado en esos días). El keep-alive no puede despertar un proyecto pausado y, como solo pingaba producción, staging se pausó por inactividad (rompiendo el CI al retomar).
- **Cambio:** `scripts/keepalive.mjs` lee `config.js` y pinga **producción y staging** con `fetch` (3 intentos, log del código HTTP; nunca imprime claves). El workflow ya no usa secretos de Actions: hace checkout + Node 20 + `node scripts/keepalive.mjs`.
- **Verificado local:** `OK produccion ... HTTP 200` y `OK staging ... HTTP 200`.

---

**01/01/2027 · Botón «Quitar» del stand:-corrección del hallazgo y opción elegida**

- El hallazgo de F-7 («quitar en el stand no anula el QR») se basaba en una lectura incorrecta: la tabla del stand es la lista de espera (sin QR); el botón de esa tabla hace lo correcto. El hueco real es que no había forma de quitar a una persona **ya registrada** desde el link.
- Se resuelve con la opción A: tarjeta «Ya registrados (con QR)» en `stand.html` + botón que llama a `quitarVendedor` (RPC `f_link_stand_quitar_vendedor`), mensaje en la propia tarjeta y refresco del stand. Probado el backend en staging; prueba en pantalla pendiente del usuario.
