// © 2026 Marco Martínez. Todos los derechos reservados. Ver LICENSE.
// Ruleta de procesos para Flexeo en vivo: a pantalla completa. Al salir un proceso,
// se muestra a pantalla completa su ilustración de la Biblioteca.
import { ARTE } from './arte.js';
import { esc, icon } from './ui.js';

// Los seis sectores: cinco procesos del Hexaflex y la desesperanza creativa (en lugar de acción comprometida)
const SECTORES = [
  { k: 'aceptacion', nombre: 'Aceptación', color: '#2A6E63' },
  { k: 'defusion', nombre: 'Defusión', color: '#C8531C' },
  { k: 'presente', nombre: 'Momento presente', color: '#3B5888' },
  { k: 'yo', nombre: 'Yo como contexto', color: '#3A2117' },
  { k: 'valores', nombre: 'Valores', color: '#9A5E1A' },
  { k: 'desesperanza', nombre: 'Desesperanza creativa', color: '#6B3F78' },
];
const CLAVE = 'pl-ruleta';
const leer = () => { try { return { norep: true, salidos: [], nombres: {}, fuera: [], ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch { return { norep: true, salidos: [], nombres: {}, fuera: [] }; } };
const guardar = (st) => { try { localStorage.setItem(CLAVE, JSON.stringify(st)); } catch {} };

// Entrar en la ruleta: pide pantalla completa al navegador (si lo permite) y abre la vista
export function abrirRuleta() {
  try { if (!location.hash.startsWith('#/ruleta')) sessionStorage.setItem('pl-ruleta-desde', location.hash || '#/hexaflex'); } catch {}
  try { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen().catch(() => {}); } catch {}
  location.hash = '#/ruleta';
}
const salirPantallaCompleta = () => { try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {} };
window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/ruleta')) salirPantallaCompleta(); });

export function vRuleta() {
  let desde = '#/hexaflex';
  try { desde = sessionStorage.getItem('pl-ruleta-desde') || desde; } catch {}
  if (!/^#\/[\w/-]*$/.test(desde)) desde = '#/hexaflex';
  return {
    html: `<div class="ruleta">
      <header class="ruleta-cab">
        <a href="${desde}" class="volver" aria-label="Salir de la ruleta">${icon('atras', 26)}</a>
        <div class="ruleta-tit"><b>¿Qué proceso nos toca?</b><span id="ru-estado"></span></div>
        <button type="button" class="ruleta-ico" id="ru-editar" aria-label="Procesos y nombres de hoy" title="Procesos y nombres de hoy">${icon('editar', 22)}</button>
        <button type="button" class="ruleta-ico" id="ru-full" aria-label="Pantalla completa" title="Pantalla completa">${icon('pantalla', 22)}</button>
      </header>
      <div class="ruleta-centro">
        <div class="ruleta-rueda"><canvas id="ru-canvas" role="img" aria-label="Ruleta de procesos"></canvas><div class="ruleta-aguja" aria-hidden="true"></div></div>
      </div>
      <div class="ruleta-pie">
        <button type="button" class="btn primario ruleta-girar" id="ru-girar">Girar la ruleta</button>
        <div class="ruleta-opc">
          <label class="ruleta-chk"><input type="checkbox" id="ru-norep"> Sin repetir</label>
          <button type="button" class="ruleta-txt" id="ru-reset">Volver a empezar</button>
        </div>
      </div>
      <div class="ruleta-nombres" id="ru-panel" hidden role="dialog" aria-modal="true" aria-labelledby="ru-panel-tit">
        <form class="ruleta-nombres-caja" id="ru-form">
          <h2 id="ru-panel-tit">Sesión de hoy</h2>
          <p class="pequeno suave">Marca los procesos que entran en la ruleta y escribe quién ensaya cada uno. El nombre solo aparece cuando sale su proceso. Se guarda en este dispositivo hasta que lo cambies.</p>
          ${SECTORES.map((s) => `<div class="ruleta-campo"><label class="ruleta-proc" style="--c:${s.color}"><input type="checkbox" name="on-${s.k}"><span>${esc(s.nombre)}</span></label><input type="text" name="${s.k}" maxlength="30" autocomplete="off" placeholder="Nombre" aria-label="Nombre para ${esc(s.nombre)}"></div>`).join('')}
          <div class="ruleta-nombres-bot"><button type="button" class="btn" id="ru-vaciar">Borrar nombres</button><button type="submit" class="btn primario">Guardar</button></div>
        </form>
      </div>
      <div class="ruleta-arte" id="ru-arte" hidden role="dialog" aria-modal="true" aria-labelledby="ru-nombre">
        <div class="ruleta-arte-fondo" id="ru-svg"></div>
        <div class="ruleta-arte-txt">
          <span id="ru-turno"></span>
          <h2 id="ru-nombre"></h2>
          <p class="ruleta-persona" id="ru-persona" hidden></p>
          <div class="ruleta-arte-bot"><button type="button" class="btn primario" id="ru-seguir">Seguir</button><a class="btn ruleta-guia" id="ru-guia" href="#">Ver la guía</a></div>
        </div>
      </div>
    </div>`,
    mount: montar,
  };
}

function montar(raiz) {
  const $ = (s) => raiz.querySelector(s);
  const cv = $('#ru-canvas'); const g = cv.getContext('2d');
  const st = leer();
  let rot = -Math.PI / 2; let girando = false; let ac = null; let ultimo = -1;
  const activos = () => SECTORES.filter((s) => !st.fuera.includes(s.k));
  const quedan = () => (st.norep ? activos().filter((s) => !st.salidos.includes(s.k)) : activos());

  function dibujar() {
    const W = cv.width; const R = W / 2; const lista = quedan(); const n = lista.length;
    g.clearRect(0, 0, W, W); g.save(); g.translate(R, R);
    if (!n) {
      g.beginPath(); g.arc(0, 0, R * 0.98, 0, 7); g.fillStyle = '#EAD9CC'; g.fill();
      g.fillStyle = '#3A2117'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `800 ${W * 0.06}px "Plus Jakarta Sans", sans-serif`; g.fillText('¡Han salido todos!', 0, -W * 0.03);
      g.font = `600 ${W * 0.035}px "Plus Jakarta Sans", sans-serif`; g.fillText('Pulsa «Volver a empezar»', 0, W * 0.05);
      g.restore(); return;
    }
    const seg = (Math.PI * 2) / n;
    lista.forEach((s, i) => {
      const a = rot + i * seg;
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R * 0.98, a, a + seg); g.closePath();
      g.fillStyle = s.color; g.fill(); g.lineWidth = W * 0.005; g.strokeStyle = '#F7F1EC'; g.stroke();
      g.save(); g.rotate(a + seg / 2); g.fillStyle = '#fff'; g.textAlign = 'right'; g.textBaseline = 'middle';
      const palabras = s.nombre.split(' ');
      // Nombres largos en dos líneas; el tamaño se ajusta al hueco
      const lineas = s.nombre.length > 12 && palabras.length > 1 ? [palabras.slice(0, Math.ceil(palabras.length / 2)).join(' '), palabras.slice(Math.ceil(palabras.length / 2)).join(' ')] : [s.nombre];
      let fs = W * (n > 4 ? 0.05 : 0.058);
      g.font = `800 ${fs}px "Plus Jakarta Sans", sans-serif`;
      const ancho = Math.max(...lineas.map((t) => g.measureText(t).width)); const max = R * 0.66;
      if (ancho > max) { fs *= max / ancho; g.font = `800 ${fs}px "Plus Jakarta Sans", sans-serif`; }
      lineas.forEach((t, j) => g.fillText(t, R * 0.9, (j - (lineas.length - 1) / 2) * fs * 1.1));
      g.restore();
    });
    g.beginPath(); g.arc(0, 0, R * 0.98, 0, 7); g.lineWidth = W * 0.014; g.strokeStyle = '#3A2117'; g.stroke();
    g.beginPath(); g.arc(0, 0, R * 0.13, 0, 7); g.fillStyle = '#F7F1EC'; g.fill(); g.lineWidth = W * 0.012; g.stroke();
    g.beginPath(); g.arc(0, 0, R * 0.055, 0, 7); g.fillStyle = '#B84A18'; g.fill();
    g.restore();
  }
  function medir() {
    const r = cv.getBoundingClientRect(); const d = Math.max(1, Math.round(r.width * (window.devicePixelRatio || 1)));
    if (cv.width !== d) { cv.width = d; cv.height = d; }
    dibujar();
  }
  function pintar() {
    const n = quedan().length;
    $('#ru-norep').checked = st.norep;
    $('#ru-girar').disabled = girando || !n;
    $('#ru-girar').textContent = n ? 'Girar la ruleta' : 'Han salido todos';
    $('#ru-reset').hidden = !st.salidos.length;
    $('#ru-estado').textContent = st.norep && st.salidos.length ? `Han salido ${st.salidos.length} de ${activos().length}` : 'Flexeo en vivo';
    dibujar();
  }

  // Sonido suave: un clic por sector y un acorde al final
  function clic() {
    if (!ac) return;
    try { const o = ac.createOscillator(); const v = ac.createGain(); o.type = 'triangle'; o.frequency.value = 900; v.gain.setValueAtTime(0.1, ac.currentTime); v.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.05); o.connect(v).connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.06); } catch {}
  }
  function acorde() {
    if (!ac) return;
    try { [523, 659, 784].forEach((f, k) => { const o = ac.createOscillator(); const v = ac.createGain(); const t = ac.currentTime + k * 0.12; o.frequency.value = f; v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.16, t + 0.02); v.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + 0.55); }); } catch {}
  }
  const azar = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; };

  function girar() {
    const lista = quedan(); const n = lista.length;
    if (girando || !n || !$('#ru-arte').hidden || !$('#ru-panel').hidden) return;
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch {} }
    try { ac?.resume(); } catch {}
    girando = true; pintar();
    const idx = Math.floor(azar() * n); const seg = (Math.PI * 2) / n; const T = Math.PI * 2;
    const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vueltas = calma ? 1 : 6 + Math.floor(azar() * 3); const dur = calma ? 700 : 5200 + azar() * 1200;
    let destino = -Math.PI / 2 - (idx + 0.5 + (azar() - 0.5) * 0.7) * seg;
    destino += Math.ceil((rot - destino) / T) * T + vueltas * T;
    const desde = rot; const t0 = performance.now(); ultimo = -1;
    const paso = (ahora) => {
      if (!cv.isConnected) return;
      const p = Math.min(1, (ahora - t0) / dur); const e = 1 - (1 - p) ** 4;
      rot = desde + (destino - desde) * e; dibujar();
      const s = Math.floor(((((-Math.PI / 2 - rot) % T) + T) % T) / seg);
      if (s !== ultimo) { if (ultimo !== -1) clic(); ultimo = s; }
      if (p < 1) requestAnimationFrame(paso); else terminar(lista[idx]);
    };
    requestAnimationFrame(paso);
  }
  function terminar(s) {
    girando = false; rot = ((rot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (st.norep) { st.salidos.push(s.k); guardar(st); }
    pintar(); acorde();
    setTimeout(() => mostrar(s), 450);
  }

  // Ilustración a pantalla completa, encuadrada en la escena (que está en la parte derecha del dibujo)
  function encuadrar() {
    const svg = $('#ru-svg svg'); if (!svg) return;
    const r = $('#ru-svg').getBoundingClientRect(); const prop = (r.width || innerWidth) / (r.height || innerHeight);
    if (prop >= 1.6) { svg.setAttribute('viewBox', '0 0 400 250'); return; }
    const w = 250 * prop; const x = Math.min(400 - w, Math.max(0, 300 - w / 2));
    svg.setAttribute('viewBox', `${x.toFixed(1)} 0 ${w.toFixed(1)} 250`);
  }
  function mostrar(s) {
    $('#ru-svg').innerHTML = (ARTE[s.k] || ARTE.modelo)('ru-' + s.k);
    encuadrar();
    $('#ru-nombre').textContent = s.nombre;
    const quien = (st.nombres[s.k] || '').trim();
    $('#ru-persona').textContent = quien ? `Le toca a ${quien}` : ''; $('#ru-persona').hidden = !quien;
    const n = quedan().length;
    $('#ru-turno').textContent = st.norep ? `Turno ${st.salidos.length}${n ? ` · quedan ${n}` : ' · ¡último!'}` : 'Nos toca';
    $('#ru-guia').href = `#/biblioteca/estudio/${encodeURIComponent(s.k)}`;
    $('#ru-arte').style.setProperty('--c', s.color);
    $('#ru-arte').hidden = false;
    $('#ru-seguir').focus();
  }
  function cerrar() { $('#ru-arte').hidden = true; $('#ru-svg').innerHTML = ''; pintar(); }

  const panel = $('#ru-panel'); const form = $('#ru-form');
  const abrirPanel = () => { if (girando) return; SECTORES.forEach((s) => { form.elements[s.k].value = st.nombres[s.k] || ''; form.elements['on-' + s.k].checked = !st.fuera.includes(s.k); form.elements[s.k].disabled = st.fuera.includes(s.k); }); panel.hidden = false; form.elements[SECTORES[0].k].focus(); };
  const cerrarPanel = () => { panel.hidden = true; };
  $('#ru-editar').addEventListener('click', abrirPanel);
  form.addEventListener('submit', (e) => { e.preventDefault(); st.nombres = {}; st.fuera = []; SECTORES.forEach((s) => { const v = form.elements[s.k].value.trim(); if (v) st.nombres[s.k] = v; if (!form.elements['on-' + s.k].checked) st.fuera.push(s.k); });
    if (st.fuera.length === SECTORES.length) { form.elements['on-' + SECTORES[0].k].focus(); return; }
    st.salidos = st.salidos.filter((k) => !st.fuera.includes(k)); guardar(st); cerrarPanel(); pintar(); });
  form.addEventListener('change', (e) => { if (e.target.name?.startsWith('on-')) form.elements[e.target.name.slice(3)].disabled = !e.target.checked; });
  $('#ru-vaciar').addEventListener('click', () => { SECTORES.forEach((s) => { form.elements[s.k].value = ''; }); form.elements[SECTORES[0].k].focus(); });
  panel.addEventListener('click', (e) => { if (e.target === panel) cerrarPanel(); });
  $('#ru-girar').addEventListener('click', girar);
  cv.addEventListener('click', girar);
  $('#ru-seguir').addEventListener('click', cerrar);
  $('#ru-norep').addEventListener('change', (e) => { st.norep = e.target.checked; if (!st.norep) st.salidos = []; guardar(st); pintar(); });
  $('#ru-reset').addEventListener('click', () => { st.salidos = []; guardar(st); pintar(); });
  $('#ru-full').addEventListener('click', () => {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); } catch {}
  });
  const teclas = (e) => {
    if (!cv.isConnected) { document.removeEventListener('keydown', teclas); return; }
    if (!panel.hidden) { if (e.key === 'Escape') cerrarPanel(); return; }
    if (!$('#ru-arte').hidden) { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); cerrar(); } return; }
    if ((e.key === ' ' || e.key === 'Enter') && !['BUTTON', 'INPUT', 'A'].includes(e.target.tagName)) { e.preventDefault(); girar(); }
  };
  document.addEventListener('keydown', teclas);
  const alCambiar = () => { if (!cv.isConnected) { removeEventListener('resize', alCambiar); return; } encuadrar(); };
  addEventListener('resize', alCambiar);
  new ResizeObserver(medir).observe(cv);
  document.fonts?.ready.then(() => cv.isConnected && dibujar());
  pintar();
}

export const botonRuleta = (clase = 'btn') => `<button type="button" class="${esc(clase)}" data-act="ruleta-abrir">${icon('pdp', 18)}Ruleta de procesos</button>`;
export const accionesRuleta = { 'ruleta-abrir': () => abrirRuleta() };
