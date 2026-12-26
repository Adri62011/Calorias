{
// Instalación, uso sin conexión y copia de seguridad
const el = id => document.getElementById(id), KEY = "contador-calorias-v1";
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
navigator.storage?.persist?.().catch(() => {});

const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let ask;
if (!installed && iOS) { el("inst-t").textContent = "Instálala antes de apuntar nada: toca Compartir y después «Añadir a pantalla de inicio». Los datos de Safari no pasan a la app instalada."; el("inst").hidden = false; }
addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e; el("inst-t").textContent = "Instala la app para abrirla desde tu pantalla de inicio."; el("inst-b").hidden = el("inst").hidden = false; });
el("inst-b").onclick = async () => { await ask?.prompt(); ask = null; el("inst").hidden = true; };
addEventListener("appinstalled", () => el("inst").hidden = true);

const msg = t => el("bk-m").textContent = t;
el("bk-s").onclick = async () => {
  const data = localStorage.getItem(KEY); if (!data) return msg("Todavía no hay datos que guardar.");
  const d = new Date(), p = n => String(n).padStart(2, "0"), name = `calorias-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
  const file = new File([JSON.stringify({app: KEY, datos: JSON.parse(data)})], name, {type: "application/json"});
  if (iOS && navigator.canShare?.({files: [file]})) { try { await navigator.share({files: [file]}); return msg("Copia lista."); } catch (e) { if (e.name === "AbortError") return; } }
  const a = Object.assign(document.createElement("a"), {href: URL.createObjectURL(file), download: name}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  msg("Copia descargada: " + name);
};
let next = null;
const reset = () => { next = null; el("bk-c").hidden = true; el("bk-f").value = ""; };
el("bk-r").onclick = () => el("bk-f").click();
el("bk-f").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  const obj = x => x && typeof x === "object" && !Array.isArray(x);
  try {
    const j = JSON.parse(await f.text());
    if (j.app !== KEY || !obj(j.datos) || !Object.entries(j.datos).every(([k, v]) => /^(profile|(days|foods)\/[\w-]+)$/.test(k) && obj(v))) throw 0;
    next = j.datos; msg(`La copia tiene ${Object.keys(next).filter(k => k.startsWith("days/")).length} día(s). Sustituirá todo lo que hay ahora en este dispositivo.`); el("bk-c").hidden = false;
  } catch { reset(); msg("Ese archivo no es una copia de esta app."); }
};
el("bk-no").onclick = () => { reset(); msg(""); };
el("bk-ok").onclick = () => { try { localStorage.setItem(KEY, JSON.stringify(next)); location.reload(); } catch { msg("No hay espacio para restaurar la copia."); } };
}
