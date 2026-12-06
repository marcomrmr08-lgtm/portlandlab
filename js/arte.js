// © 2026 Marco Martínez. Todos los derechos reservados. Ver LICENSE.
// Ilustraciones de las guías de estudio: escenas a sangre que ocupan toda la tarjeta.
const estrellas = (n, semilla, x0, x1, y0, y1, op = 0.8) => {
  let s = semilla; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => `<circle cx="${(x0 + r() * (x1 - x0)).toFixed(1)}" cy="${(y0 + r() * (y1 - y0)).toFixed(1)}" r="${(0.5 + r() * 1.4).toFixed(2)}" fill="#fff" opacity="${(op * (0.35 + r() * 0.65)).toFixed(2)}"/>`).join('');
};
const lienzo = (id, cielo, cuerpo) => `<svg class="arte" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="${id}-c" x1="0" y1="0" x2="0" y2="1">${cielo.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>
    <radialGradient id="${id}-g"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-gs"><stop offset="0" stop-color="#FFE3C4" stop-opacity=".9"/><stop offset="1" stop-color="#FFE3C4" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="400" height="250" fill="url(#${id}-c)"/>${cuerpo(id)}</svg>`;

const hexa = (cx, cy, r, rot) => Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i + rot; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');

export const ARTE = {
  // Fundamentos: una mandala de hexágonos que gira despacio sobre un atardecer
  modelo: (id) => lienzo(id, [[0, '#2A1208'], [0.55, '#9A3D14'], [1, '#F0A274']], () => `
    ${estrellas(26, 7, 0, 400, 0, 120, 0.7)}
    <circle cx="300" cy="105" r="120" fill="url(#${id}-gs)" opacity=".55"/>
    <g fill="none" stroke="#FFE3C4" stroke-linejoin="round">
      ${[[92, 0, 0.55, 1.6], [92, Math.PI / 6, 0.35, 1], [70, Math.PI / 12, 0.45, 1.2], [50, 0, 0.6, 1.4], [30, Math.PI / 6, 0.7, 1.4], [138, Math.PI / 6, 0.2, 1]].map(([r, rot, o, w]) => `<polygon points="${hexa(300, 105, r, rot)}" opacity="${o}" stroke-width="${w}"/>`).join('')}
      <circle cx="300" cy="105" r="92" opacity=".18" stroke-width="1"/>
      ${Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i; return `<line x1="300" y1="105" x2="${(300 + 92 * Math.cos(a)).toFixed(1)}" y2="${(105 + 92 * Math.sin(a)).toFixed(1)}" opacity=".25"/>`; }).join('')}
    </g>
    ${Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i; return `<circle cx="${(300 + 92 * Math.cos(a)).toFixed(1)}" cy="${(105 + 92 * Math.sin(a)).toFixed(1)}" r="4.5" fill="#FFE3C4"/>`; }).join('')}
    <circle cx="300" cy="105" r="16" fill="url(#${id}-g)"/><circle cx="300" cy="105" r="5" fill="#fff"/>`),

  // Desesperanza creativa: una pala soltada al borde del hoyo, y una luz que se abre arriba
  desesperanza: (id) => lienzo(id, [[0, '#1A0F24'], [0.55, '#5A3466'], [1, '#E2916A']], () => `
    ${estrellas(30, 3, 0, 400, 0, 140, 0.8)}
    <polygon points="268,0 332,0 360,250 240,250" fill="url(#${id}-h)" opacity=".5"/>
    <circle cx="300" cy="70" r="70" fill="url(#${id}-gs)" opacity=".7"/>
    <path d="M0 196 Q120 180 220 190 T400 186 V250 H0Z" fill="#2B1830" opacity=".9"/>
    <ellipse cx="300" cy="212" rx="70" ry="16" fill="#0E0712"/>
    <ellipse cx="300" cy="209" rx="70" ry="14" fill="none" stroke="#E2916A" stroke-opacity=".35"/>
    <g stroke="#FFE3C4" stroke-width="3" stroke-linecap="round" fill="none" opacity=".85" transform="translate(574 -2) scale(-1 1)">
      <line x1="196" y1="214" x2="252" y2="196"/><path d="M252 196 l14 -5 l6 14 l-14 6 z" fill="#FFE3C4" fill-opacity=".25"/><line x1="190" y1="216" x2="200" y2="212"/>
    </g>
    ${[[300, 150, 2.2], [312, 120, 1.6], [290, 100, 1.4], [306, 78, 1.8], [296, 46, 1.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/>`).join('')}`),

  // Momento presente: el sol en el horizonte y una gota que abre ondas en el agua quieta
  presente: (id) => lienzo(id, [[0, '#0E1A33'], [0.5, '#3B5888'], [0.62, '#F2C9A0'], [0.62, '#5E78A8'], [1, '#1B2B4D']], () => `
    ${estrellas(22, 11, 0, 400, 0, 90, 0.7)}
    <circle cx="300" cy="155" r="80" fill="url(#${id}-gs)" opacity=".9"/>
    <path d="M262 155 A38 38 0 0 1 338 155 Z" fill="#FFE9D2"/>
    <g fill="none" stroke="#FFE9D2">${[18, 34, 54, 78, 106].map((r, i) => `<ellipse cx="300" cy="196" rx="${r}" ry="${(r * 0.22).toFixed(1)}" stroke-opacity="${(0.7 - i * 0.12).toFixed(2)}" stroke-width="${1.6 - i * 0.2}"/>`).join('')}</g>
    <path d="M300 168 q-5 9 0 13 q5 -4 0 -13z" fill="#fff" opacity=".9"/>
    <rect x="255" y="157" width="90" height="3" fill="#FFE9D2" opacity=".35"/><rect x="270" y="164" width="60" height="2" fill="#FFE9D2" opacity=".25"/>`),

  // Yo como contexto: un cielo inmenso que contiene las nubes que pasan
  yo: (id) => lienzo(id, [[0, '#070D1F'], [0.6, '#24386A'], [1, '#6F86B5']], () => `
    ${estrellas(70, 21, 0, 400, 0, 250, 0.9)}
    <circle cx="295" cy="112" r="96" fill="url(#${id}-g)" opacity=".18"/>
    <circle cx="295" cy="112" r="96" fill="none" stroke="#DCE3EF" stroke-opacity=".5" stroke-width="1.2"/>
    <circle cx="295" cy="112" r="120" fill="none" stroke="#DCE3EF" stroke-opacity=".18" stroke-dasharray="2 6"/>
    <g fill="#EEF2FA">${[[255, 95, 1], [322, 128, 0.8], [282, 150, 0.6]].map(([x, y, sc]) => `<g opacity=".75" transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="0" rx="30" ry="9"/><circle cx="-10" cy="-6" r="10"/><circle cx="8" cy="-9" r="13"/></g>`).join('')}</g>
    <circle cx="295" cy="112" r="3" fill="#fff"/>`),

  // Aceptación: un loto abierto que recibe la luz y la lluvia
  // Defusión: farolillos de papel que se elevan sobre el agua al anochecer; cada uno, un pensamiento que se deja ir
  defusion: (id) => lienzo(id, [[0, '#0D1B2A'], [0.55, '#1F5257'], [0.82, '#C98F6B'], [1, '#E9B98E']], () => {
    const f = [[318, 58, 1.25, 1], [262, 96, 0.95, 0.95], [352, 118, 0.8, 0.9], [226, 40, 0.6, 0.7], [290, 150, 0.7, 0.85], [370, 62, 0.55, 0.7], [196, 128, 0.5, 0.6], [338, 180, 0.6, 0.8], [244, 168, 0.42, 0.55], [382, 152, 0.4, 0.5], [210, 82, 0.35, 0.45]];
    const farol = ([x, y, e, o]) => `<g transform="translate(${x} ${y}) scale(${e})" opacity="${o}">
      <circle r="26" fill="url(#${id}-gs)"/>
      <path d="M-8 -11 Q0 -14 8 -11 L10 9 Q0 13 -10 9 Z" fill="#FFD9A8"/>
      <path d="M-8 -11 Q0 -14 8 -11 L10 9 Q0 13 -10 9 Z" fill="url(#${id}-h)"/>
      <ellipse cx="0" cy="9" rx="6" ry="2" fill="#FFF4DC"/></g>`;
    return `${estrellas(30, 23, 0, 400, 0, 120, 0.75)}
    <circle cx="300" cy="215" r="150" fill="url(#${id}-gs)" opacity=".35"/>
    <rect y="206" width="400" height="44" fill="#16393D" opacity=".85"/>
    <path d="M0 206 Q100 202 200 206 T400 206" stroke="#FFE3C4" stroke-opacity=".35" fill="none"/>
    ${[[318, 216, 14], [262, 222, 10], [290, 230, 8], [352, 226, 9], [338, 238, 7]].map(([x, y, w]) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="1.6" rx=".8" fill="#FFD9A8" opacity=".55"/>`).join('')}
    ${[[40, 222, 60], [120, 234, 40], [190, 242, 50]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="1.2" rx=".6" fill="#fff" opacity=".18"/>`).join('')}
    <g transform="translate(286 204)"><path d="M-22 0 Q0 7 22 0 L16 -3 Q0 1 -16 -3 Z" fill="#0B2124"/></g>
    ${f.map(farol).join('')}`;
  }),
  aceptacion: (id) => lienzo(id, [[0, '#0B2622'], [0.6, '#2A6E63'], [1, '#BFE0D4']], () => `
    ${estrellas(18, 5, 0, 400, 0, 80, 0.6)}
    <polygon points="276,0 324,0 352,190 248,190" fill="url(#${id}-h)" opacity=".55"/>
    <circle cx="300" cy="150" r="70" fill="url(#${id}-g)" opacity=".35"/>
    ${Array.from({ length: 16 }, (_, i) => { const x = 220 + ((i * 37) % 170); const y = 20 + ((i * 53) % 120); return `<line x1="${x}" y1="${y}" x2="${x - 2}" y2="${y + 9}" stroke="#E6F4EF" stroke-opacity=".55" stroke-linecap="round"/>`; }).join('')}
    <g fill="#E6F4EF" stroke="#2A6E63" stroke-width="1.2">
      ${[[-42, 0.85, -40], [42, 0.85, 40], [-22, 0.95, -18], [22, 0.95, 18], [0, 1.05, 0]].map(([dx, s, rot]) => `<path d="M0 0 C -14 -22 -8 -46 0 -58 C 8 -46 14 -22 0 0Z" transform="translate(${300 + dx * 0.5} 176) rotate(${rot}) scale(${s})" opacity=".95"/>`).join('')}
    </g>
    <path d="M220 182 Q300 194 380 182" fill="none" stroke="#E6F4EF" stroke-opacity=".6"/>
    <path d="M240 194 Q300 202 360 194" fill="none" stroke="#E6F4EF" stroke-opacity=".35"/>`),

  // Valores: la estrella del norte sobre las montañas, con su rosa de los vientos
  valores: (id) => lienzo(id, [[0, '#120A05'], [0.55, '#5E3512'], [1, '#E5AE73']], () => `
    ${estrellas(40, 13, 0, 400, 0, 160, 0.85)}
    <circle cx="300" cy="72" r="70" fill="url(#${id}-gs)" opacity=".75"/>
    <circle cx="300" cy="72" r="46" fill="none" stroke="#FFE3C4" stroke-opacity=".35"/>
    <circle cx="300" cy="72" r="62" fill="none" stroke="#FFE3C4" stroke-opacity=".15" stroke-dasharray="1 5"/>
    <path d="M300 22 L306 66 L350 72 L306 78 L300 122 L294 78 L250 72 L294 66Z" fill="#FFF3E2"/>
    <path d="M300 46 L303 69 L326 72 L303 75 L300 98 L297 75 L274 72 L297 69Z" fill="#fff"/>
    <path d="M0 200 L70 150 L120 180 L190 120 L250 175 L300 140 L360 185 L400 160 V250 H0Z" fill="#3A2210" opacity=".75"/>
    <path d="M0 225 L90 185 L160 210 L240 170 L320 215 L400 190 V250 H0Z" fill="#1E1108"/>`),

  // Acción comprometida: un sendero que zigzaguea monte arriba hacia la cima iluminada
  accion: (id) => lienzo(id, [[0, '#1A0E06'], [0.5, '#7A4518'], [1, '#F1C28E']], () => `
    ${estrellas(20, 17, 0, 400, 0, 90, 0.7)}
    <circle cx="318" cy="48" r="60" fill="url(#${id}-gs)" opacity=".85"/><circle cx="318" cy="48" r="13" fill="#FFF3E2"/>
    <path d="M150 250 L318 70 L400 140 V250Z" fill="#3D220D"/>
    <path d="M200 250 L318 70 L360 250Z" fill="#5A3314" opacity=".7"/>
    <path d="M262 246 C 340 232 230 214 300 198 C 350 186 270 170 310 154 C 340 142 292 126 314 108 C 324 98 312 86 318 74" fill="none" stroke="#FFE3C4" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round"/>
    <path d="M318 72 v-14 l12 4 l-12 4" fill="#FFE3C4" stroke="#FFE3C4" stroke-width="1.5" stroke-linejoin="round"/>`),
};
