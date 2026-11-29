// autorizacion.test.mjs - tests RPC para autorizacion: anon, rol, token revocado (P1-04, Fase C via A).
// Corren con: node --test tests/*.test.mjs  (sin instalar nada; Node >= 18 trae fetch).
//
// Estos tests NO gastan cuota del limitador de f_login (no hacen login fallido).
// Usan tokens de sesion reales o inventados para verificar las guardas de rol
// y la invalidacion de tokens.

import test from "node:test";
import assert from "node:assert/strict";
import { login, rpc, PIN_ADMIN_DEMO, PIN_PUERTA_DEMO, leerEntornoStaging } from "./helpers.mjs";

// Candado temprano: si algo apunta fuera de staging, fallar antes de cualquier test.
leerEntornoStaging();

// ---------------------------------------------------------------------------
// CANONICO: un token inventado (UUID valido pero SIN sesion en la base) no
// puede ejecutar NINGUNA RPC que requiera validacion de sesion.
// ---------------------------------------------------------------------------

test("RPC admin con token inventado devuelve null", async () => {
  const fake = "00000000-0000-0000-0000-000000000001";
  const r = await rpc("f_admin_dashboard", { p_token: fake });
  assert.equal(r.datos, null, "f_admin_dashboard con token inventado debe devolver null");
});

test("RPC puerta con token inventado devuelve null", async () => {
  const fake = "00000000-0000-0000-0000-000000000002";
  const r = await rpc("f_puerta_estado", { p_token: fake });
  assert.equal(r.datos, null, "f_puerta_estado con token inventado debe devolver null");
});

test("RPC puerta lista con token inventado devuelve array vacio", async () => {
  const fake = "00000000-0000-0000-0000-000000000003";
  const r = await rpc("f_puerta_lista", { p_token: fake, p_dia: 1, p_buscar: "" });
  assert.ok(r.datos === null || (Array.isArray(r.datos) && r.datos.length === 0),
    "lista con token inventado debe ser null o []");
});

// ---------------------------------------------------------------------------
// CANONICO: f_admin_revocar_sesiones revoca TODAS las sesiones excepto la
// propia (token_hash <> v_hash). Verificar revocando desde admin y chequeando
// que el token de puerta queda invalido.
// ---------------------------------------------------------------------------

test("f_admin_revocar_sesiones revoca sesiones de otros roles", async () => {
  // Obtener token de puerta:
  const sesPuerta = await login(PIN_PUERTA_DEMO, "puerta");
  assert.notEqual(sesPuerta, null, "debe loguear puerta para obtener token");
  const tokenPuerta = sesPuerta.token;

  // Obtener token de admin desde OTRO proceso de test:
  const sesAdmin = await login(PIN_ADMIN_DEMO, "admin");
  assert.notEqual(sesAdmin, null, "debe loguear admin para obtener token");
  const tokenAdmin = sesAdmin.token;

  // Revocar TODAS las sesiones excepto la propia (la de admin):
  const r = await rpc("f_admin_revocar_sesiones", { p_token: tokenAdmin });
  assert.ok(r.ok, "f_admin_revocar_sesiones debe responder OK");
  assert.ok(Number(r.datos) >= 0, "debe devolver conteo de sesiones revocadas");

  // Esperar a que la revocacion se refleje:
  await new Promise(resolve => setTimeout(resolve, 100));

  // La sesion de puerta DEBE haberse revocado (no es la propia):
  const r2 = await rpc("f_puerta_estado", { p_token: tokenPuerta });
  assert.equal(r2.datos, null, "f_puerta_estado con token de puerta revocado debe devolver null");
});

// ---------------------------------------------------------------------------
// CANONICO: f_sesion_ok y f_sesion_rol son funciones INTERNAS (42501
// permission denied para llamadas directas por anon). Solo se invocan
// desde dentro de otras RPC (SECURITY DEFINER).
// ---------------------------------------------------------------------------

test("f_sesion_ok es interna: devuelve 42501 para llamadas directas", async () => {
  const r = await rpc("f_sesion_ok", { p_token: "00000000-0000-0000-0000-000000000000" });
  assert.ok(typeof r.datos === "object" && r.datos.code === "42501",
    "f_sesion_ok debe rechazar llamadas directas con 42501");
});

test("f_sesion_rol es interna: devuelve 42501 para llamadas directas", async () => {
  const r = await rpc("f_sesion_rol", { p_token: "00000000-0000-0000-0000-000000000000" });
  assert.ok(typeof r.datos === "object" && r.datos.code === "42501",
    "f_sesion_rol debe rechazar llamadas directas con 42501");
});

// ---------------------------------------------------------------------------
// CANONICO: el rol puerta NO puede llamar RPC de admin.
// ---------------------------------------------------------------------------

test("Token de puerta no puede llamar f_admin_dashboard", async () => {
  const ses = await login(PIN_PUERTA_DEMO, "puerta");
  assert.notEqual(ses, null);

  const r = await rpc("f_admin_dashboard", { p_token: ses.token });
  assert.equal(r.datos, null, "f_admin_dashboard con rol puerta debe devolver null");
});

test("Token de puerta no puede llamar f_admin_listar_aliados", async () => {
  const ses = await login(PIN_PUERTA_DEMO, "puerta");
  assert.notEqual(ses, null);

  const r = await rpc("f_admin_listar_aliados", { p_token: ses.token });
  assert.equal(r.datos, null, "f_admin_listar_aliados con rol puerta debe devolver null");
});

test("Token de puerta no puede llamar f_admin_listar_reclamos", async () => {
  const ses = await login(PIN_PUERTA_DEMO, "puerta");
  assert.notEqual(ses, null);

  const r = await rpc("f_admin_listar_reclamos", { p_token: ses.token });
  assert.equal(r.datos, null, "f_admin_listar_reclamos con rol puerta debe devolver null");
});

// ---------------------------------------------------------------------------
// CANONICO: f_login con p_rol_solicitado distinto al del PIN — el rol
// de la sesion creada es el REAL del PIN, no el solicitado.
// ---------------------------------------------------------------------------

test("f_login con p_rol_solicitado no altera el rol real del PIN", async () => {
  const r = await rpc("f_login", { p_pin: PIN_ADMIN_DEMO, p_rol_solicitado: "puerta" });
  assert.ok(r.ok);
  assert.ok(Array.isArray(r.datos) && r.datos.length > 0);
  assert.equal(r.datos[0].rol, "admin", "el rol de la sesion debe ser admin, no el solicitado");
});

test("Token admin creado con p_rol_solicitado=puerta no puede ejecutar f_puerta_marcar_persona", async () => {
  const ses = await rpc("f_login", { p_pin: PIN_ADMIN_DEMO, p_rol_solicitado: "puerta" });
  assert.ok(ses.ok);

  // f_puerta_marcar_persona exige f_sesion_rol === 'puerta'. Un token admin falla:
  const r2 = await rpc("f_puerta_marcar_persona", {
    p_token: ses.datos[0].token,
    p_persona_id: "00000000-0000-0000-0000-000000000000",
    p_estado: "autorizado"
  });
  assert.ok(r2.datos === false || r2.datos === null,
    "un token admin no puede ejecutar f_puerta_marcar_persona");
});

// ---------------------------------------------------------------------------
// CANONICO: f_logout revoca la sesion activa.
// ---------------------------------------------------------------------------

test("f_logout revoca la sesion y la siguiente RPC devuelve null", async () => {
  const ses = await login(PIN_ADMIN_DEMO, "admin");
  assert.notEqual(ses, null);

  const token = ses.token;

  // Verificar que la sesion esta activa (admin dashboard responde):
  const r1 = await rpc("f_admin_dashboard", { p_token: token });
  assert.ok(r1.datos !== null, "antes de logout, f_admin_dashboard debe responder");

  // Hacer logout:
  const r2 = await rpc("f_logout", { p_token: token });
  assert.ok(r2.ok, "f_logout debe responder OK");

  // Verificar que la sesion ya no esta activa:
  const r3 = await rpc("f_admin_dashboard", { p_token: token });
  assert.equal(r3.datos, null, "despues de f_logout, f_admin_dashboard debe devolver null");
});