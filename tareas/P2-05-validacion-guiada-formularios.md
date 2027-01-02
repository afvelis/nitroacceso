---
id: "P2-05"
titulo: "Validación guiada en todos los formularios: botón deshabilitado y error por campo"
prioridad: "P2"
estado: "en_progreso"
area: "frontend"
depende_de: ["P2-02"]
archivos:
  - "cortesias.html"
  - "js/cortesias.js"
---

# P2-05 · Validación guiada en todos los formularios

## Contexto

En `cortesias.html` (piloto del 01/01/2027) el botón «Crear cortesía» estaba activo con el formulario vacío: al pulsarlo aparecían primero confirmaciones que no correspondían («Cortesía de Prensa… ¿Solo Día 1 o Día 2?») y después el aviso de «Falta la organización». El usuario pidió que **toda la app** funcione con el principio de «llevame de la mano»: no permitir acciones que se sabe que van a fallar y señalar lo que falta en el propio formulario.

## Evidencia

- `cortesias.html` y `js/cortesias.js` (antes del 01/01/2027): el botón `#btnCrearCortesia` no reflejaba si faltaban datos y `crearCortesia()` encadenaba `modalAlert`/`modalConfirm` sin validar primero.
- Resto de pantallas con formularios: `stand.html`/`js/stand.js`, `talento.html`/`js/talento.js`, `aliado.html`/`js/aliado.js`, `aliados.html`/`js/aliados.js`, `coord.html`/`js/coord.js`, `reclamo.html`/`js/reclamo.js`, `reclamos.html`/`js/reclamos.js`, `coord-invitas.html`/`js/coord-invitas.js`, `admin.html`/`js/admin.js`.

## Objetivo

Todo formulario valida al escribir, marca el error en el propio campo (`aria-invalid`, borde y texto breve bajo el campo), muestra un resumen de lo que falta junto al botón y mantiene el botón principal **deshabilitado** hasta que los datos obligatorios sean válidos. Las confirmaciones/modalConfirm y los errores de servidor siguen apareciendo en el modal propio (nunca `alert`/`confirm` nativos).

## Pasos

- [ ] Inventariar formularios y campos obligatorios por pantalla (incluidos modales con campos: editar cortesía, crear invitación, etc.).
- [ ] Aplicar el patrón piloto de `cortesias.js` (`validarFormulario`, marcas por campo, resumen junto al botón, botón deshabilitado).
- [ ] Asegurar que ninguna confirmación (`modalConfirm`) se abre antes de validar lo obligatorio.
- [ ] Para errores de servidor: modal + mensaje en la tarjeta (ya existente en varias pantallas).
- [ ] Verificar en pantalla en staging cada formulario tocado.

## Criterios de aceptación

- [ ] Ningún formulario permite pulsar su acción principal con datos obligatorios inválidos.
- [ ] Cada campo inválido muestra borde/realce, `aria-invalid="true"` y texto breve debajo.
- [ ] Un resumen de lo que falta se ve junto al botón de la acción.
- [ ] Las confirmaciones solo aparecen cuando los datos ya son válidos.
- [ ] Sin errores de consola (F12) en los flujos tocados.

## Verificación

Prueba manual por pantalla en staging con dev-server (`python3 scripts/dev-server.py`): abrir cada formulario vacío (botón deshabilitado y resumen), escribir datos parciales (error por campo), completar (botón habilitado) y enviar.

## Fuera de alcance

- Reescribir la lógica de negocio de las RPC.
- Validaciones que el servidor sigue siendo la autoridad final (aunque el cliente las anticipe).

## Notas de implementación

- **01/01/2027 — piloto cortesias (hecho, aprobado en pantalla):** `cortesias.html` + `js/cortesias.js`: `validarCortesiaFormulario(marcar)` con error por campo (`aria-invalid`, `.campo-invalido`, `.error-campo`), resumen en `#msgCortesia`, botón `#btnCrearCortesia` deshabilitado hasta completar; valida al escribir/cambiar; `crearCortesia()` valida antes de cualquier confirmación. Detalle en `P2-02` (sección 01/01/2027).

- **01/01/2027 — `reclamo.html` (hecho y probado en pantalla, staging):** `js/reclamo.js` valida en vivo el formato `REC-XXXXXX` (mayúsculas), pinta error bajo el campo (`#errorReclamoCodigo`, `aria-invalid`, `.campo-invalido`) y deshabilita **Consultar** hasta que el código es válido; `?r=` se valida igual antes de consultar. CSS en `reclamo.html` con hash CSP recalculado. Aprobado: botón deshabilitado al inicio, error con `abc`, se habilita con `REC-ABC123`, consulta → «No encontramos ningún reclamo con ese código». La prueba destapó el fix del SW P2-01 (504 en páginas fuera del shell) y el 404 de favicon.
- **01/01/2027 — `stand.html` (hecho y probado en pantalla, staging):** `validarStand(marcar)` en `js/stand.js`: errores por campo (nombre/apellido/cédula/empresa/qué vende/cédula de recuperar) con `aria-invalid` + `.campo-invalido` + `.error-campo`; resumen en `#msgPersona` (persona) y `#msgError` (empresa/qué vende/lista); **«Agregar a la lista», «Registrar y generar los QR» y «Recuperar mi QR» deshabilitados** hasta cumplir; valida al escribir; duplicados y cupo lleno cubiertos; CSS en `stand.html` con hash CSP recalculado.

  - Prueba en pantalla (staging, edición abierta): al abrir, «Agregar a la lista» deshabilitado con «Falta completar: Escribí el nombre. · Escribí el apellido. · Escribí la cédula.» y «Registrar y generar los QR» deshabilitado con «Falta completar: Agregá al menos una persona a la lista.». Con solo `ana` en Nombre se marcan Apellido y Cédula con su error; completando (`prueba`, `20000009`) se habilita «Agregar a la lista»; al agregar aparece la fila, `Cupo total: 4 · Registrados: 2 · En lista: 1 · Disponibles: 1.` y se habilita «Registrar y generar los QR». En «¿Ya te registraste?»: `abc` marca «Cédula no válida…» y deja «Recuperar mi QR» deshabilitado; `20000001` lo habilita. Consola sin errores rojos. Se quitó el mensaje duplicado de cédula (queda solo bajo el campo). Edición cerrada tras la prueba; suite 29/29.

- Pendiente: aplicar el mismo patrón al resto de pantallas (talento, aliado, aliados, coord, reclamos, coord-invitas, admin).
