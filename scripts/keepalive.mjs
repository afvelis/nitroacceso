// scripts/keepalive.mjs — ping de keep-alive a los Supabase del proyecto.
//
// Problema que resuelve: el workflow anterior usaba secretos (SUPABASE_URL /
// SUPABASE_ANON_KEY) y solo pingaba produccion; staging se pauso por
// inactividad (Supabase Free pausa tras ~7 dias sin uso) y las corridas de CI
// contra staging fallaron hasta reactivarlo.
//
// Ahora: lee las URLs y claves publicables de config.js (son publicas por
// diseno: viajan al navegador, igual que en la app) y pinga los DOS entornos
// en cada corrida. Con reintentos y log claro del codigo HTTP. NUNCA imprime
// la clave.
//
// Uso: node scripts/keepalive.mjs  (local o desde GitHub Actions)

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = readFileSync(join(RAIZ, "config.js"), "utf8");

function bloqueEntorno(nombre) {
  const m = config.match(new RegExp(nombre + ":\\s*\\{([\\s\\S]*?)\\n  \\}"));
  if (!m) return null;
  const url = m[1].match(/url:\s*"([^"]+)"/);
  const anon = m[1].match(/anon:\s*"([^"]+)"/);
  if (!url || !anon) return null;
  return { url: url[1], anon: anon[1] };
}

const entornos = {
  produccion: bloqueEntorno("produccion"),
  staging: bloqueEntorno("staging")
};

async function pingEntorno(nombre, cfg) {
  if (!cfg) {
    console.log("FALLO " + nombre + ": no se encontro url/anon en config.js");
    return false;
  }
  const host = cfg.url.replace(/^https?:\/\//, "");
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const res = await fetch(cfg.url + "/rest/v1/rpc/f_cortesia_ver", {
        method: "POST",
        headers: {
          "apikey": cfg.anon,
          "Authorization": "Bearer " + cfg.anon,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_codigo_link: "keepalive-ping" }),
        signal: AbortSignal.timeout(20000)
      });
      if (res.ok) {
        console.log("OK " + nombre + ": " + host + " -> HTTP " + res.status);
        return true;
      }
      console.log("FALLO " + nombre + " intento " + intento + "/3: " + host + " -> HTTP " + res.status);
    } catch (e) {
      const msg = (e && e.message) ? e.message : String(e);
      console.log("FALLO " + nombre + " intento " + intento + "/3: " + host + " -> " + msg);
    }
    if (intento < 3) await new Promise(r => setTimeout(r, 5000));
  }
  return false;
}

let todoOk = true;
for (const [nombre, cfg] of Object.entries(entornos)) {
  const ok = await pingEntorno(nombre, cfg);
  if (!ok) todoOk = false;
}

process.exitCode = todoOk ? 0 : 1;
