// © 2026 Marco Martínez. Todos los derechos reservados. Ver LICENSE.
// Flexeo en vivo: tu próxima sesión y tu proceso asignado, y la valoración al terminar cada sesión.
// Los datos vienen de la hoja de Marco (Flexeo School) a través de su script de Google (CONFIG.ENVIVO_URL).
// Cada persona entra con su enlace personal (…/?p=código). Lo único que sale del dispositivo es la valoración que envías.
import { CONFIG } from './config.js';
import { esc, toast, abrirModal, cerrarModal, conCarga, icon } from './ui.js';
import { ctx, copiar } from './comun.js';

const URL = CONFIG.ENVIVO_URL;
export const activo = () => Boolean(URL);
const DIAS_PARA_VALORAR = 7;

const LS = {
  get(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch { return def; } },
  set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const K = { avisoWeb: 'pl-envivo-aviso-web', codigo: 'pl-envivo-codigo', datos: 'pl-envivo', hechas: 'pl-envivo-valoradas', cola: 'pl-envivo-cola', ahoraNo: 'pl-envivo-ahora-no' };

// Nombre del proceso en la hoja → guía de la Biblioteca
const GUIA = { 'aceptación': 'aceptacion', 'defusión': 'defusion', 'momento presente': 'presente', 'yo como contexto': 'yo', 'valores': 'valores', 'acción comprometida': 'accion', 'desesperanza creativa': 'desesperanza' };
const guiaDe = (proceso) => GUIA[String(proceso || '').trim().toLowerCase()] || '';

export const codigo = () => LS.get(K.codigo, '');
export const nombre = () => LS.get(K.datos, null)?.nombre || '';
const sesiones = () => LS.get(K.datos, null)?.sesiones || [];

// Acepta el código suelto o el enlace personal entero
function limpiarCodigo(v) {
  v = String(v || '').trim();
  try { if (/^https?:/i.test(v)) v = new window.URL(v).searchParams.get('p') || ''; } catch {}
  return v.replace(/[^\w-]/g, '').slice(0, 40);
}

// Al abrir la app con el enlace personal (…/?p=código): se guarda el código y se limpia la dirección
export function leerEnlace() {
  const p = new URLSearchParams(location.search).get('p');
  if (!p) return;
  const c = limpiarCodigo(p);
  if (c && c !== codigo()) { LS.set(K.codigo, c); LS.set(K.datos, null); }
  history.replaceState(null, '', location.pathname + location.hash);
}

async function pedir(c) {
  const r = await fetch(`${URL}?p=${encodeURIComponent(c)}`, { cache: 'no-store' });
  if (!r.ok) throw new Error('No se pudo conectar con Flexeo en vivo.');
  return r.json();
}

// Descarga tus sesiones (al abrir la app). Sin conexión se usa lo último guardado.
export async function actualizar() {
  if (!activo() || !codigo() || !navigator.onLine) return;
  try {
    const d = await pedir(codigo());
    if (d.ok) LS.set(K.datos, { nombre: d.nombre, sesiones: d.sesiones || [], t: Date.now() });
    else if (d.error === 'codigo') LS.set(K.datos, { nombre: '', sesiones: [], t: Date.now(), invalido: true });
  } catch (e) { console.warn('Flexeo en vivo', e); }
  await enviarCola();
}

// ---------- Fechas ----------
const fDia = (ms) => { const s = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(ms); return s.charAt(0).toUpperCase() + s.slice(1); };
const fHora = (ms) => new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit' }).format(ms);

// En el iPhone, la app instalada en la pantalla de inicio no ve lo que se abre en Safari:
// si el enlace personal se abre en el navegador, se explica cómo llevarlo a la app.
const enIphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const enlacePersonal = () => `${CONFIG.URL_APP}?p=${encodeURIComponent(codigo())}`;
function htmlAvisoWeb() {
  if (!enIphone() || instalada() || LS.get(K.avisoWeb, false)) return '';
  return `<section class="tarjeta envivo-aviso">
    <b>¿Tienes Flexeo en la pantalla de inicio?</b>
    <p class="pequeno" style="margin:0;line-height:1.5">En el iPhone, la app de la pantalla de inicio no ve este enlace. Cópialo, abre Flexeo desde la pantalla de inicio y pégalo en <b>Ajustes → Flexeo en vivo</b>.</p>
    <div class="botones"><button class="btn primario" data-act="envivo-copiar">${icon('copiar', 16)}Copiar mi enlace</button><button class="btn" data-act="envivo-aviso-ok">Entendido</button></div>
  </section>`;
}

// ---------- Tarjeta del Hexaflex: tu próxima sesión ----------
export function htmlProxima() {
  if (!activo() || !codigo()) return '';
  return htmlAvisoWeb() + htmlSesion();
}
function htmlSesion() {
  const ahora = Date.now();
  const s = sesiones().find((x) => x.fin > ahora);
  if (!s) return '';
  const enCurso = s.inicio <= ahora;
  const g = guiaDe(s.proceso);
  return `<section class="tarjeta envivo">
    <span class="envivo-etq">${icon('calendario', 16)}${enCurso ? 'Flexeo en vivo · ahora' : 'Tu próxima sesión'}</span>
    <b class="envivo-tit">${esc(s.titulo || 'Flexeo en vivo')}</b>
    <span class="pequeno suave">${esc(fDia(s.inicio))} · ${esc(fHora(s.inicio))}–${esc(fHora(s.fin))}${s.lugar ? ` · ${esc(s.lugar)}` : ''}</span>
    ${s.proceso
      ? `<div class="envivo-proceso"><span>Te toca</span><b>${esc(s.proceso)}</b></div>${g ? `<a class="btn" href="#/biblioteca/estudio/${g}">${icon('guia', 16)}Prepararlo con la guía</a>` : ''}`
      : '<span class="pequeno suave">Aún no tienes un proceso asignado para esta sesión.</span>'}
  </section>`;
}

// ---------- Valoración al terminar la sesión ----------
function pendiente() {
  const ahora = Date.now(); const hechas = LS.get(K.hechas, []);
  return sesiones().filter((s) => s.fin <= ahora && ahora - s.fin < DIAS_PARA_VALORAR * 864e5 && !hechas.includes(s.id)).sort((a, b) => b.fin - a.fin)[0] || null;
}
const marcarHecha = (id) => LS.set(K.hechas, [...new Set([...LS.get(K.hechas, []), id])].slice(-50));

// Se llama al abrir la app, cuando no hay otra ventana ni la guía delante. Como mucho una vez por apertura.
let yaPreguntado = false;
export function comprobarValoracion() {
  if (yaPreguntado || !activo() || !codigo()) return;
  if (document.getElementById('modal').open || document.querySelector('.tour')) return;
  const s = pendiente(); if (!s) return;
  yaPreguntado = true;
  modalValorar(s);
}

function modalValorar(s) {
  const estrellas = [1, 2, 3, 4, 5].map((n) => `<input type="radio" name="estrellas" id="vs-${n}" value="${n}" class="oculto" required><label for="vs-${n}" aria-label="${n} ${n === 1 ? 'estrella' : 'estrellas'}">★</label>`).join('');
  abrirModal(`<h2>¿Qué tal la sesión?</h2>
    <p class="suave pequeno" style="margin:0;line-height:1.5">${esc(s.titulo || 'Flexeo en vivo')} · ${esc(fDia(s.inicio))}${s.proceso ? ` · ensayaste ${esc(s.proceso)}` : ''}</p>
    <form id="f-valorar" class="seccion">
      <fieldset class="estrellas" id="vs-grupo"><legend class="etiqueta">Tu valoración</legend>${estrellas}</fieldset>
      <div class="campo"><label for="vs-gusto">¿Qué te ha gustado?</label><textarea id="vs-gusto" name="gusto" rows="3" maxlength="2000"></textarea></div>
      <div class="campo"><label for="vs-distinto">¿Qué harías distinto la próxima vez?</label><textarea id="vs-distinto" name="distinto" rows="3" maxlength="2000"></textarea></div>
      <label class="casilla-aviso" style="font-weight:600"><input type="checkbox" name="anonimo"> Enviar sin mi nombre</label>
      <span class="ayuda">Tu valoración le llega a Marco (Flexeo School) para preparar mejor las próximas sesiones. No escribas datos de pacientes.</span>
      <div class="botones"><button type="button" class="btn" data-cerrar>Ahora no</button><button class="btn primario" id="vs-enviar">Enviar</button></div>
      <button type="button" class="btn texto pequeno" id="vs-nofui">No estuve en esta sesión</button>
    </form>`, (d) => {
    const f = d.querySelector('#f-valorar');
    const pintar = () => { const v = +(f.querySelector('input[name="estrellas"]:checked')?.value || 0); f.querySelectorAll('.estrellas label').forEach((l, i) => l.classList.toggle('on', i < v)); };
    f.addEventListener('change', pintar);
    d.querySelector('#vs-nofui').addEventListener('click', () => { marcarHecha(s.id); cerrarModal(); });
    f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const v = new FormData(f);
      if (!v.get('estrellas')) { toast('Elige de 1 a 5 estrellas.', { error: true }); f.querySelector('#vs-1').focus(); return; }
      const envio = { p: codigo(), sesion: s.id, estrellas: +v.get('estrellas'), gusto: String(v.get('gusto') || '').trim(), distinto: String(v.get('distinto') || '').trim(), anonimo: v.get('anonimo') === 'on' };
      conCarga(d.querySelector('#vs-enviar'), async () => {
        marcarHecha(s.id);
        try { await enviar(envio); toast('¡Gracias! Tu valoración ya le ha llegado a Marco. 🧡'); }
        catch { LS.set(K.cola, [...LS.get(K.cola, []), envio]); toast('Sin conexión: tu valoración se enviará sola la próxima vez que abras la app.'); }
        cerrarModal();
      });
    });
  });
}

async function enviar(envio) {
  // Texto plano para que el navegador no tenga que pedir permiso previo al script de Google
  const r = await fetch(URL, { method: 'POST', body: JSON.stringify(envio) });
  const d = await r.json();
  if (!d.ok && d.error !== 'sesion' && d.error !== 'codigo') throw new Error(d.error || 'Error al enviar');
}
async function enviarCola() {
  const cola = LS.get(K.cola, []); if (!cola.length) return;
  const quedan = [];
  for (const e of cola) { try { await enviar(e); } catch { quedan.push(e); } }
  LS.set(K.cola, quedan.length ? quedan : null);
}
window.addEventListener('online', () => { if (activo()) enviarCola(); });

// ---------- Ajustes: tu código personal ----------
export function htmlAjustes() {
  if (!activo()) return '';
  const d = LS.get(K.datos, null);
  const cuerpo = codigo() && d?.nombre
    ? `<div class="fila-entre"><span class="pequeno">Estás como <b>${esc(d.nombre)}</b></span><button class="btn pequeno" data-act="envivo-cambiar">Cambiar</button></div>`
    : `${codigo() && d?.invalido ? '<p class="pequeno" style="color:var(--error);margin:0">Ese código no está en la lista de Flexeo en vivo. Revisa el enlace que te pasó Marco.</p>' : ''}
      <p class="pequeno suave" style="line-height:1.5;margin:0">Pega aquí el enlace personal que te ha pasado Marco para ver tu proceso en cada sesión y valorar las sesiones.</p>
      <form id="f-envivo" class="fila-entre" style="gap:8px"><label for="ev-codigo" class="oculto">Tu enlace o código</label><input id="ev-codigo" autocomplete="off" placeholder="Enlace o código" value="${esc(codigo())}" style="flex:1"><button class="btn primario pequeno">Guardar</button></form>`;
  return `<h2 class="etiqueta-grupo">Flexeo en vivo</h2><section class="tarjeta">${cuerpo}</section>`;
}
export function montarAjustes(raiz) {
  const f = raiz.querySelector('#f-envivo'); if (!f) return;
  f.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const c = limpiarCodigo(f.querySelector('#ev-codigo').value);
    if (!c) return;
    conCarga(f.querySelector('button'), async () => {
      const d = await pedir(c).catch(() => { throw new Error('No se pudo comprobar el código. Revisa la conexión.'); });
      if (!d.ok) { toast('Ese código no está en la lista de Flexeo en vivo.', { error: true }); return; }
      LS.set(K.codigo, c); LS.set(K.datos, { nombre: d.nombre, sesiones: d.sesiones || [], t: Date.now() });
      toast(`Hola, ${d.nombre}.`); ctx.render();
    });
  });
}
export const accionesSesiones = {
  'envivo-copiar': () => copiar(enlacePersonal(), 'Enlace copiado. Ahora pégalo en Ajustes dentro de la app.'),
  'envivo-aviso-ok': () => { LS.set(K.avisoWeb, true); ctx.render(); },
  'envivo-cambiar': () => { LS.set(K.codigo, null); LS.set(K.datos, null); ctx.render(); },
};
