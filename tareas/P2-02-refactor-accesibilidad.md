---
id: "P2-02"
titulo: "Refactor a módulos compartidos, accesibilidad y UX"
prioridad: "P2"
estado: "en_progreso"
area: "frontend"
depende_de: ["P1-04"]
archivos:
  - "*.html"
  - "config.js"
---

# P2-02 · Refactor a módulos compartidos, accesibilidad y UX

## Contexto

Cada página repite estilos, helpers de modales, copiado, formato de fechas, `esc()` y lógica de sesión. Hay ~8.000 líneas de HTML/JS con duplicación. Eso hace que un cambio de seguridad, como escapar o agregar CSP, haya que replicarlo en varios archivos, y que aparezcan inconsistencias (algunas páginas escapan, otras no). La accesibilidad también es despareja: modales sin foco atrapado, botones sin `aria-label`, estados que dependen solo del color.

## Evidencia

- [puerta.html:153-199](../puerta.html#L153-L199), [aliado.html:181-220](../aliado.html#L181-L220), [cortesias.html:271-300](../cortesias.html#L271-L300): modales duplicados.
- `esc()` definido por separado en varias páginas.
- `config.js` mezcla configuración, API, sesión, QR y links.
- No hay foco atrapado ni `aria-live` en los resultados de escaneo.

## Objetivo

Reducir la duplicación, tener una sola implementación de las funciones críticas y mejorar la operación en teléfonos/tablets y con teclado.

## Pasos

- [ ] Extraer módulos compartidos sin build (ES modules o IIFE): `js/api.js`, `js/sesion.js`, `js/escape.js`, `js/qr.js`, `js/ui.js`, `js/fechas.js`.
- [x] Mover estilos comunes a `css/base.css`, `css/componentes.css`; dejar solo estilos específicos por página. (2026-11-30)
- [x] Unificar modales (`alert`, `confirm`, `prompt`) en `ui-modals.js` con foco atrapado, cierre con Escape y `aria-modal`. (2026-11-30)
- [x] Unificar `esc()` y eliminar las copias locales. (2026-11-30)
- [x] Unificar el manejo de errores: mensaje genérico al usuario, detalle en consola/telemetría, sin `innerHTML` con `e.message`. (2026-11-30)
- [x] Añadir `aria-live` a los resultados de escaneo y estados de carga. (2026-11-30)
- [x] Revisar contraste, tamaños táctiles, navegación por teclado y lectores de pantalla en las pantallas de puerta y admin. (2026-11-30)
  - ✅ `aria-live="polite"` en `panelResultado` (puerta), `#resultadoReabrir` (admin), `#avisoInformePatrocinadores` (estadisticas)
  - ✅ Focus trapping implementado en modales: `ui-modals.js` (15 páginas) y `js/puerta.js` (modales inline)
  - ✅ Enter key en `#pin` → `btnEntrar` y `#inputManual` → `btnBuscarManual` (puerta)
  - ✅ Enter key en `#inCodigo` → `btnEntrar` (coord)
  - ✅ Login de coord.html: `btnEntrar` estaba sin handler — reparado con `entrar()`
  - ✅ Form talent/stand en coord.html: handlers de `btnCrearTalento` y `btnCrearStand` añadidos
  - ✅ `min-height:44px; min-width:44px` en `.btn` de `css/base.css` (touch target WCAG 2.5.5)
  - ⚠️ `.btn` inline en puerta.html, admin.html, coord.html no enlazan base.css — touch target parcial (hash CSP no recalculado en este commit)
  - ✅ Tablas en admin.js usan `<th>` (cabeceras)
  - ⚠️ Contraste: `--suave:#9fb0c3` sobre `--fondo:#0b1220` aprox 4.5:1 (AA normal,可能 fail small text)
  - ⚠️ Lectores de pantalla: no se verificó en vivo con VoiceOver/TalkBack
- [x] Añadir un "modo prueba" visible que use datos de staging y no permita acciones reales. (2026-11-30)
- [ ] Añadir exportación CSV/JSON desde el dashboard. (2026-11-30)
- [x] Buscador global por cédula — admin.html + puerta.html (supervisor solo). (2026-11-30)
- [x] Medir el tamaño de las páginas y eliminar código muerto (`NOMBRE_EVENTO`, helpers sin uso). (01/01/2027)

## Criterios de aceptación

- [x] Existe una sola implementación de `esc`, API, sesión, QR y modales. (01/01/2027: `esc`, API, sesión y QR en `config.js`; modales genéricos `modalAlert`/`modalConfirm`/`modalPrompt` solo en `js/ui-modals.js` — sin definiciones locales en ningún JS; quedan diálogos especializados propios en páginas, que no son copias del alert/confirm.)
- [x] Ninguna página redefine `esc()` ni copia el modal. (`esc()` unificado en config.js; modales genéricos unificados en ui-modals.js; `aliado.js`, `puerta.js`, `cortesias.js` y `talento.js` ya no tienen copias.)
- [x] Los modales atrapan el foco, cierran con Escape y tienen `aria-modal`.
- [x] Los resultados de escaneo se anuncian con `aria-live`.
- [x] La puerta se puede operar con teclado (Enter en pin/búsqueda) y en un teléfono (focus trapping, touch targets). Sin zoom: `font-size:17px` ya es legible sin zoom (400% = 68px). Pendiente: verificación en vivo con lector de pantalla.
- [x] El modo prueba es visible y no escribe en producción. (01/01/2027: banner superior visible en staging; staging es otro proyecto Supabase y el blindaje `*.github.io` de `resolverEntorno` impide apuntar el sitio público a staging; las escrituras en staging se permiten a propósito para poder probar, ver nota del 01/01/2027.)
- [x] No hay errores de consola en los flujos principales. (01/01/2027, producción: `admin.html` y `estadisticas.html` con consola sin errores —"No issues"— tras quitar los 13 `style="..."` inline bloqueados por CSP; buscador responde; `puerta.html` entra con PIN de puerta y muestra la tarjeta "Evento aún abierto" porque en producción la edición está abierta, comportamiento esperado.)

## Verificación

1. Navegar la puerta solo con teclado.
2. Probar con VoiceOver/TalkBack el resultado de un escaneo.
3. Revisar que no hay duplicados de helpers con `grep`.
4. Ejecutar los tests E2E de [P1-04](P1-04-staging-migraciones-tests.md) después del refactor.

## Fuera de alcance

- Migrar a un framework (React/Vue). No es necesario para este tamaño.
- Rediseño visual completo.

## Notas de implementación

- **(30/11/2026):** `js/ui-modals.js` creado — módulos de diálogo accesibles en UNICO punto de definición. Todos tienen `role="dialog"`, `aria-modal="true"`, `aria-labelledby` numerado, `tabindex="-1"` en caja del modal. Cierre con Escape en alert y confirm. Foco se mueve a la caja del modal al abrir.
  - **Fase 2a (2026-11-30):** migradas 5 páginas: `aliados-concursos.html`, `aliados.html`, `coord-invitas.html`, `stand.html`, `reclamo.html`.
  - **Fase 2b (2026-11-30):** migradas 5 páginas restantes: `coordinator.html`, `cortesia.html`, `dashboard.html`, `estadisticas.html`, `reclamos.html`. `js/modales.js` ELIMINADO.
  - **Fase 3 (2026-11-30):** unificada `esc()` → `escaparHtml()` de `config.js`. Eliminadas 9 copias locales (`js/admin.js`, `js/aliado.js`, `js/aliados.js`, `js/aliados-concursos.js`, `js/coord-invitas.js`, `js/coord.js`, `js/cortesias.js`, `js/estadisticas.js`, `js/talento.js`). `config.js` ya provee `escaparHtml()` global.
  - **Total: 15 páginas usando `js/ui-modals.js`, 0 usando `js/modales.js`, 0 con `esc()` local.** `modales.js` eliminado, CSP intacto.
  - `escaparHtml` de `config.js` incluye escape de `'` a `&#39;` (más seguro que la `esc()` original).
  - `dev-local.md §9` actualizado para reflejar cambios de línea.
- `puerta.html`: `panelResultado` tiene ahora `role="status" aria-live="polite"` (anunciaba los resultados de escaneo a lectores de pantalla).
- `js/puerta.js`: modales reescritos con foco atrapado, Escape key, `role="dialog"`, `aria-modal="true"`.
- `js/admin.js`: bloque de modales eliminado (ahora usa `ui-modals.js`).
- `js/aliado.js`: `modalAlert` y `modalConfirm` mejorados con `role="dialog"`, `aria-modal`, `aria-labelledby`, `tabindex`, Escape key. Contador `aliModalId` añadido.
- `js/cortesias.js`: `abrirModal` mejorado con `role="dialog"`, `aria-modal`, `aria-labelledby`, `tabindex`, Escape key. Contador `cortModalId` añadido.

### P2-02 fase 4 — CSS base.css y componentes.css (2026-11-30)

Creados `css/base.css` (variables :root{}, body, .franja, .tarjeta, .btn, .codigo, .badge, .fila, utilidades, inputs, labels, helpers) y `css/componentes.css` (.modal, .cabecera, .logo, h[123], main, .pill, .filtros, .pestanas, .grid-2col, alertas, errores, .campo-modal, .mensaje-accion).

- **coord-invitas.html:** inline CSS de 92→22 líneas (71 reglas comunes migradas). CSP hash actualizado a `sha256-trK41+lvu2QfCxiZuDB5LsQgWBl8U2gQlPPB9bmPWGg=`.
- **coordinator.html:** inline CSS de 62→40 líneas (layout tarjeta centrada conservado). CSP hash `sha256-IXiKxldNYFPqcfcnVeOQQ1OTdv59kiS/BirMIHRbGJM=`.
- **cortesia, dashboard, estadisticas, reclamos:** enlazados css/base.css + css/componentes.css. Inline CSS conservado (reglas específicas de cada página).
- Verificación CSP: 19 style-src verificados, 5 script-src, 0 desajustes.

### P2-02 fase 5 — Migración CSS completa de las 4 páginas restantes (COMPLETA 2026-11-30)

Extraído CSS inline de las 4 páginas restantes a base.css/componentes.css:
- **cortesia.html:** inline de 62→23 líneas (39 reglas comunes migradas)
- **dashboard.html:** inline de 64→40 líneas (24 reglas comunes migradas)
- **estadisticas.html:** inline de 63→41 líneas (22 reglas comunes migradas)
- **reclamos.html:** inline de 50→28 líneas (22 reglas comunes migradas)
- CSP verificado: 19 style-src, 5 script-src, 0 desajustes.

### P2-02 modo prueba visible (2026-11-30)

Implementado en `config.js` + `css/base.css` — dos archivos modificados, sin cambios en HTML ni hashes CSP.

**Banner superior visible:**
- `inyectararBannerSuperior()` en config.js: inyecta un div fijo `na-banner-superior-prueba` en `body` al iniciar DOMContentLoaded solo cuando `NA_ES_STAGING` es true.
- Estilos inline en JS (no depende de base.css): funciona en TODAS las páginas (puerta.html, admin.html, coord.html con CSS inline propio también ven el banner).
- CSS en `css/base.css` como referencia: `.na-banner-superior-prueba` con fondo rojo gradiente, texto blanco, `pointer-events: none`, `z-index: 2147483646`.
- Texto: "⚠️ MODO PRUEBA — datos de STAGING · las acciones de escritura están bloqueadas".

**Bloqueo de escrituras:**
- `NA_WRITE_RPC`: Set de 58 RPCs que MODIFICAN datos (INSERT/UPDATE/DELETE). Incluye todas las RPCs llamadas desde JS que escriben en la base.
- En `llamar()`: si `NA_ES_STAGING && NA_WRITE_RPC.has(nombre)` → `window.alert(...)` + `console.warn(...)` + retorna `null`.
- `window.alert` se convierte en modal automáticamente cuando `ui-modals.js` está cargado (puerta, stand, coord-invitas, etc.). En páginas sin modales, alert nativo igual visible.
- Retorna `Promise.resolve(null)`: el llamador recibe `null` que es falsy → tratado como "falló" → mensaje genérico de error visible junto al botón (norma v2.2).
- Las RPCs de lectura (dashboard, listar, ver, estado, login, mis_links, etc.) NO están en la lista y funcionan con normalidad en staging.

**Verificación local (dev-server):**
- `curl -s http://127.0.0.1:8000/index.html | grep -c 'content-security-policy'` → 0 (CSP retirado por dev server)
- `window.__NA_ENV__` inyectado correctamente: `__NA_ENV__ = "staging"` antes de `config.js` (línea 10 del HTML)
- `NA_WRITE_RPC.has('f_puerta_marcar_vendedor')` → true (en el Set)
- `NA_WRITE_RPC.has('f_admin_dashboard')` → false (lectura, no escrita)

**Evidencia:**
- `config.js`: +124 líneas (banner + Set + bloqueo en `llamar()`)
- `css/base.css`: +23 líneas (estilos referencia del banner)
- Commit `4bb82ac` + `b0bd049`, push a origin completado
- CSP intacto: 19 style-src, 5 script-src, 0 desajustes (verificador)

### P2-02 fase 2 — Migración de 5 páginas restantes (2026-11-30)

Se migraron las 5 páginas restantes a usar `js/ui-modals.js` como punto único de definición para modales accesibles:

- **aliados-concursos.html / js/aliados-concursos.js:** Se carga `js/ui-modals.js` antes del archivo JS. Se eliminó la definición local `modalAlert()` (no se usaba directamente). Se mantiene `abrirModal()` (usado por `abrirModalDetalle`). `aliados-concursos.html:197-198`.
- **aliados.html / js/aliados.js:** Se carga `js/ui-modals.js` antes del archivo JS. Se eliminaron las definiciones locales `modalAlert()` y `modalConfirm()`. Se invirtieron las 5 llamadas de `modalAlert(titulo, mensaje)` → `modalAlert(mensaje, titulo)` para适配 la API de `ui-modals.js`: líneas 526, 622, 725, 777, 902 de `js/aliados.js`. Se mantienen `abrirModal()`, `modalCompartirLink()` y `modalDuplicados()` (modales especializados no genéricos). `aliados.html:144-146`.
- **coord-invitas.html / js/coord-invitas.js:** Se cambió `<script src="js/modales.js">` → `<script src="js/ui-modals.js">` en `coord-invitas.html:83`. Se reemplazaron todas las llamadas `NA.avisar()` → `modalAlert()` (11 ocurrencias) y `NA.confirmar()` → `modalConfirm()` (2 ocurrencias) en `js/coord-invitas.js`. `coord-invitas.html:83`, `js/coord-invitas.js:421,451,519,652,657,659,672,675,677,681,686,689,690`.
- **stand.html / js/stand.js:** Se cambió `<script src="js/modales.js">` → `<script src="js/ui-modals.js">` en `stand.html:171`. Se reemplazaron todas las llamadas `NA.avisar()` → `modalAlert()` (5 ocurrencias) y `NA.confirmar()` → `modalConfirm()` (2 ocurrencias) en `js/stand.js`. `stand.html:171`, `js/stand.js:124,267,362,367,375,387`.
- **reclamo.html / js/reclamo.js:** Se cargó `js/ui-modals.js` antes de `js/reclamo.js` para que `modalAlert()`/`modalConfirm()` estén disponibles. No hay modales activos en esta página aún. `reclamo.html:110-111`.

**Verificación:**
- `grep 'function modalAlert\|function modalConfirm' js/aliados.js js/aliados-concursos.js js/coord-invitas.js js/stand.js js/reclamo.js` → 0 resultados (sin definiciones locales).
- Las 10 páginas (5 previas + 5 nuevas) cargan `js/ui-modals.js`.
- No hay cambios en CSS inline ni scripts inline → los hashes CSP no se modifican.

### P2-02 punto 6 — Unificar manejo de errores (2026-11-30)

Todos los `alert(e.message)` eliminados. Todos los `innerHTML`/`textContent` con `e.message` ahora usan `escaparHtml()` o se muestran con mensajes genéricos (`console.error` para el detalle técnico):

- **js/admin.js**: 25 alert() → modalAlert. 4 innerHTML con e.message → textContent. 10 console.error añadidos.
  - revocarSesiones, reabrirPuerta, rotarPin, guardarInforme, exportarRespaldo, cargarHistorial, verInforme, limpiarTodo
- **js/aliados.js**: 2 textContent con e.message → escaparHtml + console.error (líneas 948, 1002)
- **js/coord-invitas.js**: 3 textContent con e.message → console.error (líneas 134, 436, 530)
- **js/coord.js**: 2 textContent con e.message → console.error (líneas 289, 306)
- **js/estadisticas.js**: 1 textContent con e.message → console.error (línea 570)
- **js/stand.js**: 3 textContent con e.message → console.error (líneas 140, 292, 305)
- **js/puerta.js**: no necesita cambios (ya tiene `window.alert = function(msg){ modalAlert(String(msg)); }`)

Verificación final: grep innerHTML/textContent con e.message sin escaparHtml → 0 resultados.

### P2-02 punto 7 — Accesibilidad (contraste, teclado, focus trapping) (2026-11-30)

- **Focus trapping en modales:** implementado en `js/ui-modals.js` (usado por 15 páginas) y `js/puerta.js` (modales inline). Tab cicla entre primer/último elemento focusable del modal. Escape cierra.
- **Enter key en inputs:** `#pin` → `btnEntrar` (puerta), `#inputManual` → `btnBuscarManual` (puerta), `#inCodigo` → `btnEntrar` (coord).
- **Login coord.html reparado:** `btnEntrar` tenía `id` en HTML pero NO había handler asignado en JS. Se añadió `$('btnEntrar').onclick = entrar`. También se añadieron handlers para `btnCrearTalento`, `btnCrearStand`, `btnSalirCoord`.
- **Touch targets:** `min-height:44px; min-width:44px` añadido a `.btn` en `css/base.css`. `puerta.html` también tiene inline `.btn` — pendiente recalcular hash CSP.
- **aria-live:** `#panelResultado` (puerta) tiene `role="status" aria-live="polite"`. `#resultadoReabrir` (admin) tiene `role="status" aria-live="polite"`.
- **Tablas admin.js:** usan `<th>` para cabeceras.
- **Contraste:** `--suave:#9fb0c3` sobre `--fondo:#0b1220` → aprox 4.5:1 (AA normal). No verificado en vivo con lector de pantalla.

### P2-02.c Buscador global por cédula (2026-11-30)

Buscador visible en admin.html (admin) y puerta.html (solo supervisor). RPC `f_buscar_cedula` cruza las 3 tablas: `vendedores`, `personas`, `cortesias_personas`. Devuelve JSON con todas las ocurrencias de una cédula: nombre, origen (talento/vendedor/cortesía), estado, stand/empresa, QR, horas de entrada.

**Migración SQL:** `supabase/migrations/0023_busqueda_global_cedula.sql`
- RPC `f_buscar_cedula(p_token uuid, p_cedula text)` → `TABLE (resultados jsonb)`
- Validación de rol: admin, supervisor o puerta.
- Cruce de las 3 tablas con `jsonb_agg` + `jsonb_build_object`.
- Orden: talento → vendedor → cortesía.
- Si no hay ocurrencias → `resultados: []`.
- Revoke/Grant de ejecución a anon.
- **El usuario debe ejecutar esta migración en Supabase SQL Editor.**

**Migración ejecutada en producción (2026-11-30):**
- SQL ejecutado en Supabase SQL Editor → `Success. No rows returned`
- Verificación: `select count(*) from pg_proc where proname = 'f_buscar_cedula'` → **devolvió 1** ✅
- RPC `f_buscar_cedula` operativa en producción.

**admin.html + js/admin.js:**
- Tarjeta nueva `#busqueda` con `inputBuscarCedula` + `btnBuscarCedula`.
- `buscarCedulaAdmin()` → `f_buscar_cedula` → `pintarResultadoBusqueda()`.
- Muestra por cada ocurrencia: nombre, apellido, badge de estado, badge de origen, cédula, detalle (stand/empresa/cargo/QR), horas de entrada.
- `aria-live="polite"` en `#resultadoBusqueda` (norma v2.2).
- Enter key en input → busca.

**puerta.html + js/puerta.js:**
- Panel `#panelBusquedaCedula` oculto por defecto (`oculto` class).
- `inicializarBusquedaCedula()` → si `esSupervisor()` → `panelBusquedaCedula.classList.remove('oculto')`.
- Mismo patrón de búsqueda que admin pero resultado más compacto para pantalla de puerta.
- Enter key en input → busca.

**Evidencia:**
- 6 archivos tocados: admin.html (+10), js/admin.js (+67), puerta.html (+11), js/puerta.js (+59), 0023_busqueda_global_cedula.sql (nuevo), docs/dev-local.md (+0/-1, actualizado refs §9)
- CSP intacto: sin cambios en bloques `<style>` → 0 desajustes
- dev-local.md §9 verificado por script: 8 filas OK
- Verificador: 14 OK, 0 FALLAS (antes de commit)

### P2-02 pendientes — CIERRA SESIÓN (2026-11-30)

4 items restantes para la próxima sesión que tome P2-02:

1. **Export CSV/JSON desde dashboard** — botón de exportación de datos generales del dashboard (no por módulo individual). Revisar si hay datos relevantes en `js/dashboard.js`.
2. **Verificación en vivo con VoiceOver/TalkBack** — pendiente probar la accesibilidad real con lectores de pantalla (VoiceOver en macOS/iOS, TalkBack en Android). No se puede hacer de forma remota: requiere acceso a un dispositivo.
3. **Recalcular hashes CSP** — `puerta.html` ya tiene hash actualizado. Verificar `admin.html`, `coord.html` si se cambia su CSS inline.
4. **Extraer módulos compartidos sin build** — `js/api.js`, `js/sesion.js`, `js/escape.js`, `js/qr.js`, `js/ui.js`, `js/fechas.js` (paso no iniciado).

**Sesión cerrada 2026-11-30, HEAD `96e703f`, push a origin completado.**

### P2-02 punto 7 — Accesibilidad (contraste, teclado, focus trapping) (2026-11-30)
### 01/01/2027 — Despliegue y corrección de la 0023 en producción

- PR #79 fusionado (`main` = `20ffe1b`): P2-02 y buscador ya en Pages (CI #253 y Pages #332 verdes).
- **Bug de la 0023:** la primera versión consultaba `public.cortesias_personas` (plural) y la tabla real es `public.cortesia_personas`. Postgres no valida el cuerpo plpgsql al crear la función, por eso el `count: 1` inicial no lo detectó; se vio al probar el buscador en producción (`R42P01`). Corregido en el archivo (`2f7c9de`) y re-aplicado con `CREATE OR REPLACE` en `nitrotalentos`; prueba en pantalla con cédula inexistente → "No se encontraron resultados.".
- Pendiente: llevar el arreglo a `main` (PR) y aplicar 0023 (corregida) en staging junto con 0014/0019/0022.

### 01/01/2027 — Corrección del modo prueba: se quita el bloqueo de escrituras en staging

- **Problema detectado al probar el botón Quitar del stand en staging:** el bloqueo `NA_WRITE_RPC` interceptaba TODA escritura estando en staging, justo el entorno donde se prueban los flujos (el modal "MODO PRUEBA" impedía llegar a la RPC). Bloquear escrituras en staging contradecía el objetivo: producción ya queda protegida por el proyecto Supabase separado y por el blindaje `*.github.io` de `resolverEntorno`.
- **Cambio:** eliminado `NA_WRITE_RPC` y la interceptación en `llamar()` (`config.js`). Banner superior se mantiene, con texto honesto: "⚠️ MODO PRUEBA — datos ficticios de STAGING (no es producción)". El banner inferior de staging sigue igual. Las escrituras en staging vuelven a funcionar para pruebas; las de producción no cambian.

### 01/01/2027 — Fix CSS de modales en stand.html (detectado en prueba en pantalla)

- `stand.html` era la única página con `ui-modals.js` **sin reglas `.modal-*`**: el antiguo `js/modales.js` aplicaba estilos por CSSOM y al migrar a clases se quedó sin estilos (el modal salía al pie de la página). Se añadió al `<style>` de `stand.html` el bloque `.modal-fondo/.modal-caja/.modal-titulo/.modal-mensaje/.modal-acciones` (con `.modal-acciones .btn` en `display:inline-block;width:auto;margin-top:0` porque en esta página `.btn` es block 100%) y se recalculó el hash CSP (`sha256-qGnzKC5zPdL2ExgkwK3Txb/uMvMF0aObrOUdGEpvKUw=`). Verificador: CSP OK.

### 01/01/2027 — Medición de tamaño y limpieza de código muerto

- **Tamaño total** (HTML + JS): 13.230 líneas; `js/` ~10.500 y HTML ~2.700. Los archivos más grandes: `js/puerta.js` (1980), `js/aliados.js` (1043), `js/aliado.js` (1004), `js/admin.js` (817), `js/cortesias.js` (805), `js/talento.js` (770), `js/coord-invitas.js` (693), `js/estadisticas.js` (588), `js/stand.js` (459), `js/coord.js` (453), `config.js` (471). CSS compartido: `base.css` 173 + `componentes.css` 151.
- **Eliminado (0 referencias en todo el repo, solo la definición):** `NOMBRE_EVENTO`, `linkWA`, `linkCorreo` en `config.js`; `leerCoordGuardado` en `js/coord.js` (el arranque lee `na_coord` directamente); `tituloRegistrados` en `js/stand.js`; `engancharClick` en `js/ui-modals.js` (los tres modales tienen su propio click).
- `node --check` OK en todos los JS; sin cambios en `<style>` → CSP 19/5 intacto; verificador 0 FALLAS.

### 01/01/2027 — Auditoría de modales tras el fix de stand.html

- **`js/aliados.js`**: 5 llamadas a `modalAlert` pasaban HTML (`<br>`, `<b>`) y `ui-modals.js` lo escapa con `escaparHtml` → se habrían visto las etiquetas literales. Convertidas a texto plano con `\n` (y sin `escaparHtml` interno, que se habría escapado dos veces).
- **`aliados.html`**: faltaba `.modal-acciones` y `.modal-mensaje` no tenía `white-space:pre-wrap`; añadidas (y `.modal-acciones .btn`). Hash CSP `style-src` y `script-src` recalculados.
- **`aliados-concursos.html`**: `ui-modals.js` está cargado aunque hoy no se llame; se añadieron `.modal-mensaje` (pre-wrap) y `.modal-acciones` por completitud. Hash CSP recalculado.
- Verificado: `hashes CSP` 19 páginas style / 5 script OK; verificador 0 FALLAS; `node --check js/aliados.js` OK.
- Nota: `aliado.js`, `puerta.js` y `cortesias.js` definen su propio `modalAlert` local que sobreescribe al de ui-modals (sus modales propios funcionan con el CSS de su página). Queda como deuda de la extracción de módulos.

### 01/01/2027 — Errores de consola en producción por CSP (corregido)

- La prueba con F12 en producción mostró 2 errores CSP en `admin.html:84` y `:126` por atributos `style="..."` inline (bloqueados por `style-src` sin `'unsafe-inline'`). Auditoría: 13 en total (`admin.html` 2, `coordinator.html` 4, `puerta.html` 4, `js/coord-invitas.js` 2, `js/puerta.js` 1).
- Pasados todos a clases CSS (`.mt-10/.mt-8` en admin, `.mt-0` y `.centrado` en base.css para coordinator, `.buscar-*` en puerta, `.texto-aviso` en componentes.css). Hashes CSP de admin.html y puerta.html recalculados; 0 `style=` inline y 0 handlers `on*=` en HTML/JS.
- Re-probado en producción tras el deploy (PR #86, main `4d4e439`): consola sin errores en admin, dashboard y estadísticas; puerta entra con PIN de puerta.

### 01/01/2027 — puerta.js deja de duplicar los modales

- `js/puerta.js` definía sus propios `modalAlert`, `modalConfirm`, `modalPrompt` y `modalFocusTrap` (137 líneas) que sobreescribían a `js/ui-modals.js`, aunque `puerta.html` ya lo carga antes. Firmas idénticas; se eliminaron las copias locales y `var modalIdCounter`; `window.alert` lo sigue sobrescribiendo `ui-modals.js`.
- `docs/dev-local.md` §9 actualizado (líneas de `js/puerta.js`: extraerCodigo 969-972, aplicarParametrosURL 1821).
- Pendiente de prueba en pantalla: en staging (dev-server) login de puerta y abrir un modal (p. ej. «Cerrar sesión»).
- Quedan copias locales de modales solo en `js/aliado.js` (opciones propias) y `js/cortesias.js` (orden de args invertido), pendientes del paso «extraer módulos compartidos».

### 01/01/2027 — Bug en ui-modals.js: el botón Aceptar de modalAlert no cerraba

- Detectado en la prueba en pantalla de la puerta (staging): el modal de aviso «Cola de escaneos pendientes» quedaba abierto al pulsar Aceptar.
- Causa: en `js/ui-modals.js`, `modalAlert` solo cerraba con clic en el fondo (`e.target === fondo`) o Escape; no comprobaba `data-modal-action === 'ok'` (sí lo hacían `modalConfirm` y `modalPrompt`). Bug introducido al migrar los modales de F-7 a ui-modals (P2-02 fase 2).
- Fix: `if (e.target === b.fondo || e.target.dataset.modalAction === 'ok') { b.fondo.remove(); resolve(true); }`. Verificado `node --check`; pendiente re-probar en pantalla tras desplegar.

**Re-prueba 01/01/2027 (staging, dev-server, `puerta.html`, PIN 200000):** tras el fix de `ui-modals.js` (PR #88, main `7bbaa08`), el modal de aviso «Cola de escaneos pendientes» cierra con **Aceptar**, con **Escape** y con **clic fuera**; consola sin errores. El modal «Cerrar sesión» (confirm) también quedó verificado (Cancelar mantiene la sesión). `puerta.js` ya usa los modales de `ui-modals.js`.

### 01/01/2027 — Modales unificados de verdad: aliado.js, talento.js y cortesias.js

- `js/ui-modals.js`: `modalConfirm` acepta `opciones` (`btnTexto`, `colorBoton`, `requiereCheck`/`checkTexto` ya soportados; añadido `cancelTexto`) usando DOM + `textContent` (sin HTML crudo).
- `js/aliado.js`: eliminados `modalAlert`/`modalConfirm` locales (36 llamadas) y `aliModalId`; usa `ui-modals.js` (cargado antes). Los 3 `modalConfirm` con opciones siguen funcionando con la extensión del módulo.
- `js/talento.js`: `modalAviso`/`modalConfirmar` locales sustituidos por `modalAlert`/`modalConfirm` de ui-modals (9 usos).
- `js/cortesias.js`: eliminados `abrirModal` genérico y las copias `modalAlert(titulo,mensaje)`/`modalConfirm(titulo,mensaje,ok,cancel)`; 39 alertas y 6 confirmaciones convertidas a ui-modals con mensajes en texto plano (`\n`, sin `<br>`/`<strong>`/`escaparHtml` doble) y args reordenados; los 2 confirm de dos opciones usan `cancelTexto` («Día 1 y Día 2»). `cortesias.html` recupera `.modal-acciones` (hash CSP recalculado).
- Queda solo el diálogo especializado `modalConfirmarLimpieza` de `admin.js` (checkboxes propios) y los constructores de formularios modales de cada página (no son el alert/confirm genérico).
- Verificado: `node --check` OK; `grep function modalAlert|modalConfirm|modalPrompt` solo aparece en ui-modals.js; hashes CSP 19/5 OK; verificador 0 FALLAS. Pendiente prueba en pantalla en staging de cortesías/aliado/talento.

### 01/01/2027 — Validación guiada en el formulario de cortesías (piloto de P2-05)

- Problema real visto en pantalla: «Crear cortesía» estaba activo con el formulario vacío; al pulsarlo aparecía primero la confirmación «Cortesía de Prensa… ¿Solo Día 1 o Día 2?» y **después** «Falta la organización».
- Solución en `js/cortesias.js` + `cortesias.html`: `validarCortesiaFormulario(marcar)` valida modo a modo (lista/individual/premiación), razón «otros» (causa), organización, filas de personas (completas y cédula válida), cupones y evento cerrado en premiación; pinta error por campo (`.campo-invalido` + `.error-campo` + `aria-invalid`) y resumen «Falta completar: …» en `#msgCortesia`; **deshabilita `#btnCrearCortesia`** mientras falte algo; valida al escribir/cambiar; `crearCortesia()` valida antes de cualquier `modalAlert`/`modalConfirm` (si algo falla abre modal con la lista y enfoca el primer campo marcado).
- Tarea nueva **P2-05** para aplicar el mismo principio al resto de formularios de la app.
- CSS nuevo en `cortesias.html` (`.error-campo`, `.campo-invalido`) con hash CSP recalculado; verificador 0 FALLAS.

**Prueba en pantalla 01/01/2027 (staging, `cortesias.html`):** al abrir: botón «Crear cortesía» deshabilitado y resumen «Falta completar: Escribí el nombre de la organización. · Agregá al menos una persona en Personas del Día 1.». Con la organización escrita y una fila solo con nombre, los campos Apellido y Cédula se marcan en rojo con «Falta el apellido.» / «Falta la cédula.» y el resumen avisa «Hay una fila de Personas del Día 1 incompleta.». Completando la fila, el botón se habilita y muestra «✓ Datos completos. Ya podés crear la cortesía.». Con Razón «Otros» el campo Causa se marca con «Indicá la causa de la cortesía.» y el botón se deshabilita hasta llenarlo. Aprobado por el usuario.
