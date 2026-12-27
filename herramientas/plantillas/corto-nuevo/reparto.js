/* reparto.js · personajes propios del canal para el FORMATO NUEVO (humor adulto, contorno grueso, colores nocturnos).
   Todo devuelve texto SVG para un instante t. R.persona, R.gas, R.bolt, R.bacteria, R.pildora, R.sello, R.fondo… */
(function () {
  const L = '#1A0F2E';                       // contorno
  const s = Math.sin, c = Math.cos, PI = Math.PI;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const f = (n) => (+n).toFixed(1);
  const osc = (hex, k) => { const n = parseInt(hex.slice(1), 16); const m = (v) => Math.round(cl(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255)); return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`; };
  const defs = () => `<defs>
    <filter id="r-b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="r-b18" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="r-b50" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="50"/></filter>
    <radialGradient id="r-gas" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#E4FF9A"/><stop offset=".5" stop-color="#9BE33F"/><stop offset="1" stop-color="#4C9A2A"/></radialGradient>
    <radialGradient id="r-vin" cx=".5" cy=".48" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05010F" stop-opacity=".72"/></radialGradient>
    <linearGradient id="r-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05010F" stop-opacity=".85"/><stop offset="1" stop-color="#05010F" stop-opacity="0"/></linearGradient>
  </defs>`;
  const parpadeo = (t, k = 0) => { const m = (t + k * 1.37) % 3.1; return m < 0.13 ? Math.abs(m - 0.065) / 0.065 : 1; };

  // ---------- persona (cabeza en 0,0 · cabeza ≈ 330×400 · hombros en y≈300) ----------
  function persona(o) {
    const t = o.t || 0, p = o.piel || '#E9A77C', po = osc(p, -.22), infl = o.infla || 0, rojo = o.rojo || 0, ab = parpadeo(t, o.k || 0) * (o.ojoAb ?? 1), lx = (o.mx || 0) * 13, ly = (o.my || 0) * 11, id = 'p' + (o.id || 0);
    const W = 150 + infl * 34;
    let q = `<g transform="translate(${f(o.x)} ${f(o.y)}) rotate(${f(o.rot || 0)}) scale(${(o.s || 1) * (o.flip ? -1 : 1)} ${o.s || 1})">`;
    q += `<defs><linearGradient id="${id}a" x1="0" x2="1"><stop offset="0" stop-color="${osc(p, .14)}"/><stop offset=".6" stop-color="${p}"/><stop offset="1" stop-color="${po}"/></linearGradient><linearGradient id="${id}r" x1="0" x2="1" y2=".6"><stop offset="0" stop-color="${osc(o.ropa || '#F07A2B', .18)}"/><stop offset="1" stop-color="${osc(o.ropa || '#F07A2B', -.3)}"/></linearGradient></defs>`;
    // pelo de detrás
    if (o.pelo === 'largo') q += `<path d="M-185 -60 Q-200 -250 0 -255 Q200 -250 185 -60 L205 330 Q120 360 90 300 L-90 300 Q-120 360 -205 330 Z" fill="${o.cpelo}" stroke="${L}" stroke-width="9"/>`;
    if (o.pelo === 'mono') q += `<circle cx="0" cy="-262" r="72" fill="${o.cpelo}" stroke="${L}" stroke-width="9"/>`;
    // cuerpo
    if (o.cuerpo !== false) {
      const g = o.panza || 0, bw = 235 + g * 135;
      q += `<path d="M-60 165 L-60 260 L60 260 L60 165 Z" fill="${po}" stroke="${L}" stroke-width="9"/>`;
      q += `<path d="M-95 232 Q-235 262 -262 380 Q-${f(bw + 40)} 620 -${f(bw)} 780 Q-${f(bw - 10)} 900 -210 960 L210 960 Q${f(bw - 10)} 900 ${f(bw)} 780 Q${f(bw + 40)} 620 262 380 Q235 262 95 232 Q0 300 -95 232 Z" fill="url(#${id}r)" stroke="${L}" stroke-width="10" stroke-linejoin="round"/>`;
      if (o.bata) q += `<path d="M-95 236 L-20 560 L-30 960 L-215 960 Q-300 620 -255 380 Q-230 270 -95 236 Z M95 236 L20 560 L30 960 L215 960 Q300 620 255 380 Q230 270 95 236 Z" fill="#F4F3FA" stroke="${L}" stroke-width="9" stroke-linejoin="round"/>`;
      if (o.corbata) q += `<path d="M-24 292 L24 292 L16 330 L38 560 L0 610 L-38 560 L-16 330 Z" fill="${o.corbata}" stroke="${L}" stroke-width="8"/>`;
      if (o.hojas) [[-150, 420, 20], [130, 470, -30], [-90, 640, -15], [170, 680, 40], [20, 480, 10], [-200, 780, 30], [70, 820, -20]].forEach(([x, y, a]) => q += `<path transform="translate(${x * (1 + g * .35)} ${y}) rotate(${a})" d="M0 -46 Q34 -10 0 46 Q-34 -10 0 -46 Z" fill="${o.hojas}" opacity=".9"/>`);
      if (o.botones) for (let i = 0; i < 4; i++) { const y = 380 + i * 130; if (!(o.saltan > i / 4)) q += `<circle cx="0" cy="${y}" r="15" fill="#FFF3D6" stroke="${L}" stroke-width="6"/>`; }
      q += `<path d="M205 420 Q236 620 208 880" stroke="#fff" stroke-opacity=".16" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    }
    // orejas y cabeza
    q += `<ellipse cx="${-W - 4}" cy="8" rx="30" ry="42" fill="${p}" stroke="${L}" stroke-width="9"/><ellipse cx="${W + 4}" cy="8" rx="30" ry="42" fill="${po}" stroke="${L}" stroke-width="9"/>`;
    const cab = `M${-W + 6} -60 Q${-W} -200 0 -205 Q${W} -200 ${W - 6} -60 Q${f(W + infl * 46)} 60 ${f(W - 18 + infl * 40)} 105 Q${f(100 + infl * 40)} 205 0 208 Q${f(-100 - infl * 40)} 205 ${f(-W + 18 - infl * 40)} 105 Q${f(-W - infl * 46)} 60 ${-W + 6} -60 Z`;
    q += `<path d="${cab}" fill="url(#${id}a)" stroke="${L}" stroke-width="10"/>`;
    if (rojo > .02) q += `<path d="${cab}" fill="#E5203A" opacity="${f(rojo * .5 * 10) / 10}"/>`;
    q += `<ellipse cx="-92" cy="62" rx="40" ry="24" fill="#F2495E" opacity="${.22 + rojo * .4}"/><ellipse cx="92" cy="62" rx="40" ry="24" fill="#F2495E" opacity="${.22 + rojo * .4}"/>`;
    if (o.barba) for (let i = 0; i < 46; i++) { const a = PI * (i % 23) / 22, r = 150 + (i * 37 % 34); q += `<circle cx="${f(c(a) * r * .8)}" cy="${f(70 + s(a) * r * .72)}" r="3.6" fill="${L}" opacity=".5"/>`; }
    // ojos
    const R = o.ojo || 44;
    [[-62, 0], [62, 1]].forEach(([x, k]) => {
      q += `<ellipse cx="${x}" cy="-28" rx="${R}" ry="${f(Math.max(4, R * 1.08 * ab))}" fill="#fff" stroke="${L}" stroke-width="8"/>`;
      if (ab > .3) q += `<circle cx="${f(x + lx * (o.flip ? -1 : 1))}" cy="${f(-26 + ly)}" r="${o.pup || 19}" fill="${o.iris || '#4A2A18'}"/><circle cx="${f(x + lx * (o.flip ? -1 : 1))}" cy="${f(-26 + ly)}" r="${(o.pup || 19) * .55}" fill="#0B0614"/><circle cx="${f(x + lx * (o.flip ? -1 : 1) + 7)}" cy="${f(-34 + ly)}" r="6" fill="#fff"/>`;
      if (o.pestanas) q += `<path d="M${x + (k ? 1 : -1) * 34} -58 l${(k ? 1 : -1) * 22} -18 M${x + (k ? 1 : -1) * 44} -42 l${(k ? 1 : -1) * 22} -8" stroke="${L}" stroke-width="8" stroke-linecap="round"/>`;
    });
    const cj = o.ceja || 0, cy = -98 - (o.cejaY || 0);
    q += `<path d="M-104 ${f(cy - cj * 16)} Q-62 ${f(cy - 22)} -24 ${f(cy + cj * 18)} M104 ${f(cy - cj * 16)} Q62 ${f(cy - 22)} 24 ${f(cy + cj * 18)}" stroke="${o.cceja || o.cpelo || L}" stroke-width="19" stroke-linecap="round" fill="none"/>`;
    if (o.gafas) q += `<g fill="#BFE9FF" fill-opacity=".15" stroke="${o.gafas}" stroke-width="13"><circle cx="-64" cy="-26" r="60"/><circle cx="64" cy="-26" r="60"/><path d="M-6 -30 L6 -30 M-124 -34 L-156 -42 M124 -34 L156 -42" fill="none"/></g>`;
    q += `<path d="M-6 0 Q-30 46 -4 54 Q14 58 22 46" stroke="${osc(p, -.45)}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    // boca
    const by = 116, h = o.habla || 0;
    if (o.boca === 'inflada') q += `<path d="M-26 ${by} Q-12 ${by - 12} 0 ${by} Q12 ${by - 12} 26 ${by} Q12 ${by + 16} 0 ${by + 7} Q-12 ${by + 16} -26 ${by}" fill="#C2435A" stroke="${L}" stroke-width="7"/>`;
    else if (o.boca === 'o') q += `<ellipse cx="0" cy="${by + 6}" rx="${f(34 + 22 * (o.ab || 0))}" ry="${f(38 + 34 * (o.ab || 0))}" fill="#5A0E22" stroke="${L}" stroke-width="9"/><ellipse cx="0" cy="${f(by + 30 + 20 * (o.ab || 0))}" rx="24" ry="14" fill="#F2627C"/>`;
    else if (o.boca === 'mueca') q += `<path d="M-66 ${by - 14} Q0 ${by - 32} 66 ${by - 14} L58 ${by + 30} Q0 ${by + 16} -58 ${by + 30} Z" fill="#fff" stroke="${L}" stroke-width="8" stroke-linejoin="round"/><path d="M-60 ${by + 6} Q0 ${by - 9} 60 ${by + 6} M-30 ${by - 24} V${by + 22} M0 ${by - 27} V${by + 20} M30 ${by - 24} V${by + 22}" stroke="${L}" stroke-width="5" fill="none"/>`;
    else if (o.boca === 'sonrisa') q += `<path d="M-74 ${by - 18} Q0 ${by + 4} 74 ${by - 18} Q58 ${f(by + 66 + h * 14)} 0 ${f(by + 70 + h * 14)} Q-58 ${f(by + 66 + h * 14)} -74 ${by - 18} Z" fill="#5A0E22" stroke="${L}" stroke-width="9" stroke-linejoin="round"/><path d="M-62 ${by - 11} Q0 ${by + 6} 62 ${by - 11} L56 ${by + 14} Q0 ${by + 28} -56 ${by + 14} Z" fill="#fff"/><ellipse cx="0" cy="${by + 52}" rx="30" ry="14" fill="#F2627C"/>`;
    else if (o.boca === 'habla') q += `<path d="M-52 ${by - 6} Q0 ${by - 16 - h * 4} 52 ${by - 6} Q40 ${f(by + 14 + h * 50)} 0 ${f(by + 16 + h * 52)} Q-40 ${f(by + 14 + h * 50)} -52 ${by - 6} Z" fill="#5A0E22" stroke="${L}" stroke-width="8"/>${h > .3 ? `<path d="M-38 ${by - 6} Q0 ${by - 12} 38 ${by - 6} L34 ${by + 8} L-34 ${by + 8} Z" fill="#fff"/>` : ''}`;
    else q += `<path d="M-42 ${by + 8} Q0 ${by + (o.boca === 'triste' ? -18 : 22)} 42 ${by + 8}" stroke="${L}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    if (o.bigote) q += `<path d="M0 78 Q-30 62 -74 88 Q-96 96 -104 80 Q-92 118 -50 114 Q-18 112 0 94 Q18 112 50 114 Q92 118 104 80 Q96 96 74 88 Q30 62 0 78 Z" fill="${o.cpelo}" stroke="${L}" stroke-width="7"/>`;
    // pelo de delante
    const h2 = `fill="${o.cpelo}" stroke="${L}" stroke-width="9" stroke-linejoin="round"`;
    if (o.pelo === 'rizos') { [[-140, -120, 52], [-118, -178, 60], [-55, -218, 66], [18, -230, 68], [88, -205, 62], [138, -150, 54], [150, -95, 38], [-155, -75, 36], [-20, -180, 56], [60, -170, 52]].forEach(([x, y, r], i) => q += `<circle cx="${f(x + 3 * s(t * 3 + i))}" cy="${y}" r="${r}" ${h2}/>`); q += `<path d="M-120 -120 Q0 -250 125 -120 Q60 -175 0 -165 Q-60 -175 -120 -120" fill="${o.cpelo}"/>`; [[-90, -205], [0, -245], [80, -215]].forEach(([x, y]) => q += `<path d="M${x - 20} ${y} q20 -22 40 0" stroke="#fff" stroke-opacity=".25" stroke-width="8" fill="none" stroke-linecap="round"/>`); }
    if (o.pelo === 'largo') q += `<path d="M-168 -20 Q-178 -238 0 -240 Q178 -238 168 -20 Q150 -140 40 -178 Q-40 -120 -140 -110 Q-160 -70 -168 -20 Z" ${h2}/>`;
    if (o.pelo === 'mono') q += `<path d="M-160 -40 Q-175 -232 0 -232 Q175 -232 160 -40 Q140 -150 0 -158 Q-140 -150 -160 -40 Z" ${h2}/>`;
    if (o.pelo === 'calvo') q += `<path d="M-168 -10 Q-190 -90 -150 -130 Q-140 -70 -146 -10 Z M168 -10 Q190 -90 150 -130 Q140 -70 146 -10 Z" ${h2}/><path d="M-70 -165 Q-30 -190 20 -186" stroke="#fff" stroke-opacity=".5" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    if (o.casco) q += `<path d="M-175 -95 Q-170 -285 0 -288 Q170 -285 175 -95 Z" fill="#FFC928" stroke="${L}" stroke-width="10"/><path d="M-205 -95 Q0 -140 205 -95 Q210 -70 190 -68 Q0 -110 -190 -68 Q-210 -70 -205 -95 Z" fill="#FFB400" stroke="${L}" stroke-width="9"/><path d="M-24 -286 L-30 -125 L30 -125 L24 -286 Z" fill="#FFE07A" stroke="${L}" stroke-width="7"/>`;
    for (let i = 0; i < Math.round((o.sudor || 0) * 7); i++) { const u = (t * .7 + i * .29) % 1, x = [-120, 118, -88, 140, 60, -140, 96][i], y = -130 + u * 210; q += `<path transform="translate(${x} ${f(y)}) scale(${f(.9 + (i % 3) * .2)})" d="M0 -22 Q18 6 0 16 Q-18 6 0 -22 Z" fill="#9BE4FF" stroke="${L}" stroke-width="4" opacity="${f((1 - u) * 1.4 > 1 ? 1 : (1 - u) * 1.4)}"/>`; }
    return q + '</g>';
  }
  const brazo = (x1, y1, cx, cy, x2, y2, piel, ropa, mano = 'puno', a = 0, w = 74) => `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="${L}" stroke-width="${w + 18}" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="${ropa}" stroke-width="${w}" fill="none" stroke-linecap="round"/><g transform="translate(${x2} ${y2}) rotate(${a})">${mano === 'ok' ? `<rect x="-20" y="-96" width="38" height="76" rx="19" fill="${piel}" stroke="${L}" stroke-width="8"/>` : ''}<circle r="52" fill="${piel}" stroke="${L}" stroke-width="9"/><path d="M-26 -8 q26 -16 50 0 M-26 14 q26 -14 48 0" stroke="${L}" stroke-width="6" fill="none"/></g>`;

  // ---------- el Gas (protagonista) ----------
  function gas(o) {
    const t = o.t, k = o.k || 0, N = 11, r = 150; let P = [];
    for (let i = 0; i < N; i++) { const a = i / N * 2 * PI + .12 * s(t * 1.4 + k), rr = r * (1 + .06 * s(t * 5 + i * 1.9 + k)); P.push([c(a) * rr * 1.08, s(a) * rr * .92]); }
    let d = `M${f(P[0][0])} ${f(P[0][1])}`; for (let i = 0; i < N; i++) { const b = P[(i + 1) % N]; d += ` A${f(r * .42)} ${f(r * .42)} 0 0 1 ${f(b[0])} ${f(b[1])}`; }
    const ab = parpadeo(t, k + 2), lx = (o.mx || 0) * 14, ly = (o.my || 0) * 12, ex = o.ex || 'pillo', h = o.habla || 0;
    let q = `<g transform="translate(${f(o.x)} ${f(o.y + 10 * s(t * 4 + k))}) rotate(${f((o.rot || 0) + 3 * s(t * 2.3 + k))}) scale(${f((o.sx || 1) * (o.s || 1) * 100) / 100} ${f((o.sy || 1) * (o.s || 1) * 100) / 100})" opacity="${o.op ?? 1}">`;
    q += `<circle r="210" fill="#A6F04A" opacity=".28" filter="url(#r-b50)"/>`;
    if (o.piernas) { const w = s(t * 16) * 34; q += `<path d="M-45 110 L${f(-45 + w)} 205 l-28 6 M45 110 L${f(45 - w)} 205 l28 6" stroke="${L}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
    if (o.brazos) q += o.brazos === 'arriba' ? `<path d="M-140 0 Q-210 -40 -200 -130 M140 0 Q210 -40 200 -130" stroke="${L}" stroke-width="16" fill="none" stroke-linecap="round"/>` : `<path d="M-140 20 Q-190 70 -120 90 M140 20 Q190 70 120 90" stroke="${L}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    q += `<path d="${d} Z" fill="url(#r-gas)" stroke="${L}" stroke-width="10" stroke-linejoin="round"/><path d="M-98 -70 q26 -46 74 -52" stroke="#fff" stroke-opacity=".65" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    [[-46], [46]].forEach(([x], i) => { q += `<ellipse cx="${x}" cy="-22" rx="34" ry="${f(Math.max(4, 40 * ab))}" fill="#fff" stroke="${L}" stroke-width="7"/>`; if (ab > .3) q += `<circle cx="${f(x + lx)}" cy="${f(-18 + ly)}" r="17" fill="#0B0614"/><circle cx="${f(x + lx + 6)}" cy="${f(-25 + ly)}" r="6" fill="#fff"/>`; });
    if (ex === 'pillo') q += `<path d="M-86 -84 L-22 -66 M86 -84 L22 -66" stroke="${L}" stroke-width="14" stroke-linecap="round"/><path d="M-54 42 Q10 ${f(82 + h * 16)} 60 26 Q50 ${f(92 + h * 20)} 4 ${f(90 + h * 20)} Q-40 88 -54 42 Z" fill="#3B0A1C" stroke="${L}" stroke-width="7"/>`;
    if (ex === 'susto') q += `<path d="M-82 -78 L-28 -94 M82 -78 L28 -94" stroke="${L}" stroke-width="13" stroke-linecap="round"/><ellipse cy="62" rx="24" ry="${f(26 + h * 10)}" fill="#3B0A1C" stroke="${L}" stroke-width="7"/>`;
    if (ex === 'aburrido') q += `<path d="M-84 -62 L-14 -60 M84 -62 L14 -60" stroke="${L}" stroke-width="16" stroke-linecap="round"/><path d="M-30 62 L34 56" stroke="${L}" stroke-width="10" stroke-linecap="round"/>`;
    if (ex === 'feliz') q += `<path d="M-56 34 Q0 60 56 34 Q46 ${f(100 + h * 12)} 0 ${f(102 + h * 12)} Q-46 100 -56 34 Z" fill="#3B0A1C" stroke="${L}" stroke-width="7"/><path d="M-46 42 Q0 60 46 42 L42 56 Q0 72 -42 56 Z" fill="#fff"/>`;
    if (o.flotador) q += `<ellipse cy="104" rx="170" ry="46" fill="none" stroke="${L}" stroke-width="54"/><ellipse cy="104" rx="170" ry="46" fill="none" stroke="#FF4F7B" stroke-width="38"/><ellipse cy="104" rx="170" ry="46" fill="none" stroke="#fff" stroke-width="38" stroke-dasharray="62 62"/>`;
    return q + '</g>';
  }
  // ---------- el gato (Don Croqueta) · cabeza en 0,0, unos 380 de ancho; cuerpo sentado hasta y≈640 ----------
  // ex: fijo|pillo|tierno|triste|feliz|harto · ab: apertura del ojo 0–1 · pup: 0 rendija – 1 redonda · cuerpo:false para solo cabeza
  function gato(o) {
    const t = o.t, k = o.k || 0, P = o.pelo || '#F08A2C', PO = osc(P, -.28), CL = o.claro || '#FFE9CF', ex = o.ex || 'fijo', ab = (o.ab ?? 1) * (o.sinParpadeo ? 1 : parpadeo(t * .7, k)), pu = o.pup ?? .5, lx = (o.mx || 0) * 15, ly = (o.my || 0) * 13, h = o.habla || 0, iris = o.iris || '#B8F55A', id = 'g' + (o.id || 0);
    let q = `<g transform="translate(${f(o.x)} ${f(o.y)}) rotate(${f(o.rot || 0)}) scale(${(o.s || 1) * (o.flip ? -1 : 1)} ${o.s || 1})"><defs><linearGradient id="${id}" x1="0" x2="1" y2=".5"><stop offset="0" stop-color="${osc(P, .2)}"/><stop offset=".55" stop-color="${P}"/><stop offset="1" stop-color="${PO}"/></linearGradient></defs>`;
    if (o.cuerpo !== false) {
      const w = 26 * s(t * 2.4 + k); q += `<path d="M150 590 Q360 ${f(600 + w)} ${f(330 + w)} ${f(400 - w)} Q${f(320 + w)} ${f(320 - w)} ${f(270 + w * 1.4)} ${f(300 - w)}" stroke="${L}" stroke-width="82" fill="none" stroke-linecap="round"/><path d="M150 590 Q360 ${f(600 + w)} ${f(330 + w)} ${f(400 - w)} Q${f(320 + w)} ${f(320 - w)} ${f(270 + w * 1.4)} ${f(300 - w)}" stroke="${PO}" stroke-width="62" fill="none" stroke-linecap="round"/>`;
      q += `<path d="M-130 110 Q-250 330 -225 560 Q-210 645 -100 645 L100 645 Q210 645 225 560 Q250 330 130 110 Z" fill="url(#${id})" stroke="${L}" stroke-width="11"/><path d="M-80 190 Q-130 400 -70 610 L70 610 Q130 400 80 190 Q0 250 -80 190 Z" fill="${CL}"/>`;
      [[-215, 330], [-226, 410], [-222, 490]].forEach(([x, y]) => q += `<path d="M${x} ${y} q52 -8 78 22 M${-x} ${y} q-52 -8 -78 22" stroke="${PO}" stroke-width="20" fill="none" stroke-linecap="round"/>`);
      [-1, 1].forEach((d) => q += `<path d="M${d * 118} 400 Q${d * 128} 560 ${d * 110} 612 Q${d * 100} 660 ${d * 62} 660 Q${d * 18} 660 ${d * 24} 612 L${d * 34} 400" fill="${P}" stroke="${L}" stroke-width="10" stroke-linejoin="round"/><ellipse cx="${d * 66}" cy="632" rx="52" ry="32" fill="${CL}" stroke="${L}" stroke-width="9"/><path d="M${d * 66 - 16} 640 v18 M${d * 66 + 16} 640 v18" stroke="${L}" stroke-width="6" stroke-linecap="round"/>`);
      q += `<path d="M-112 152 Q0 226 112 152" stroke="${L}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-112 152 Q0 226 112 152" stroke="#E8204F" stroke-width="26" fill="none" stroke-linecap="round"/><circle cy="204" r="27" fill="#FFC928" stroke="${L}" stroke-width="8"/><path d="M0 204 v16 M-14 200 h28" stroke="${L}" stroke-width="6"/>`;
    }
    const oj = (ex === 'triste' ? 16 : ex === 'harto' ? 12 : 0) + 4 * s(t * 3 + k);
    [-1, 1].forEach((d) => q += `<g transform="scale(${d} 1) rotate(${f(oj)} 110 -110)"><path d="M48 -132 L120 -272 Q142 -292 156 -262 L186 -70 Z" fill="${P}" stroke="${L}" stroke-width="11" stroke-linejoin="round"/><path d="M86 -138 L128 -232 L156 -98 Z" fill="#FF9DB0"/></g>`);
    q += `<path d="M-196 0 Q-206 -168 0 -172 Q206 -168 196 0 Q214 62 160 116 Q96 168 0 168 Q-96 168 -160 116 Q-214 62 -196 0 Z" fill="url(#${id})" stroke="${L}" stroke-width="11"/>`;
    q += `<path d="M0 -166 V-104 M-44 -160 L-34 -112 M44 -160 L34 -112 M-196 12 l52 8 M-190 58 l50 -4 M196 12 l-52 8 M190 58 l-50 -4" stroke="${PO}" stroke-width="20" stroke-linecap="round"/><path d="M-92 82 Q-88 34 0 42 Q88 34 92 82 Q88 158 0 160 Q-88 158 -92 82 Z" fill="${CL}"/>`;
    const RX = o.ojo || 58;
    [-80, 80].forEach((x) => {
      const ry = Math.max(4, RX * 1.05 * ab), c0 = `${id}c${x < 0 ? 0 : 1}`;
      if (ab < .12) q += `<path d="M${x - RX} -22 Q${x} 14 ${x + RX} -22" stroke="${L}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
      else q += `<clipPath id="${c0}"><ellipse cx="${x}" cy="-20" rx="${RX}" ry="${f(ry)}"/></clipPath><g clip-path="url(#${c0})"><rect x="${x - 80}" y="-110" width="160" height="180" fill="${iris}"/><circle cx="${x}" cy="8" r="52" fill="#fff" opacity=".25"/><ellipse cx="${f(x + lx * (o.flip ? -1 : 1))}" cy="${f(-20 + ly)}" rx="${f(8 + 34 * pu)}" ry="${f(40 + 4 * pu)}" fill="#0B0614"/><circle cx="${f(x + 15 + lx * .6)}" cy="${f(-40 + ly)}" r="12" fill="#fff"/><circle cx="${f(x - 14 + lx * .6)}" cy="${f(2 + ly)}" r="6" fill="#fff" opacity=".8"/></g><ellipse cx="${x}" cy="-20" rx="${RX}" ry="${f(ry)}" fill="none" stroke="${L}" stroke-width="10"/>`;
      const d = x < 0 ? -1 : 1; if (ex === 'pillo' || ex === 'harto') q += `<path d="M${d * 146} -96 L${d * 26} -58" stroke="${L}" stroke-width="17" stroke-linecap="round"/>`; if (ex === 'triste') q += `<path d="M${d * 140} -70 L${d * 46} -108" stroke="${L}" stroke-width="15" stroke-linecap="round"/>`;
    });
    q += `<path d="M-24 56 Q0 46 24 56 Q16 82 0 86 Q-16 82 -24 56 Z" fill="#FF7F9C" stroke="${L}" stroke-width="7" stroke-linejoin="round"/>`;
    if (h > .12 || ex === 'feliz') q += `<path d="M-40 100 Q0 ${f(112)} 40 100 Q34 ${f(128 + h * 34)} 0 ${f(130 + h * 36)} Q-34 ${f(128 + h * 34)} -40 100 Z" fill="#5A0E22" stroke="${L}" stroke-width="8" stroke-linejoin="round"/><path d="M-28 106 l8 18 l9 -15 M28 106 l-8 18 l-9 -15" fill="#fff" stroke="${L}" stroke-width="3"/>`;
    else if (ex === 'triste') q += `<path d="M-34 124 Q0 92 34 124" stroke="${L}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    else q += `<path d="M0 86 V100 Q-20 126 -48 106 M0 100 Q20 126 48 106" stroke="${L}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const b = 5 * s(t * 5 + k); [-1, 1].forEach((d) => [[-14, 74], [6, 92], [26, 112]].forEach(([dy, y0]) => q += `<path d="M${d * 92} ${y0} L${d * 250} ${f(y0 + dy * 1.6 + b)}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>`));
    if (o.lagrima) { const u = (t * .8) % 1; q += `<path transform="translate(-112 ${f(40 + u * 90)})" d="M0 -26 Q22 8 0 20 Q-22 8 0 -26 Z" fill="#9BE4FF" stroke="${L}" stroke-width="5" opacity="${f(1 - u * .6)}"/>`; }
    return q + '</g>';
  }
  // ---------- el perro (Choped) · cabeza en 0,0, unos 420 de ancho con orejas; cuerpo sentado hasta y≈650 ----------
  // ex: normal|feliz|pillo|miedo|serio · ab ojos · olfatea 0-1 (mueve la nariz) · lengua · cuerpo:false solo cabeza · mancha: color de la mancha · collar
  function perro(o) {
    const t = o.t, k = o.k || 0, P = o.pelo || '#D9A15C', PO = osc(P, -.3), M = o.mancha || '#7A4A2A', CL = o.claro || '#FFF1DC', ex = o.ex || 'normal', ab = (o.ab ?? 1) * parpadeo(t * .8, k), lx = (o.mx || 0) * 13, ly = (o.my || 0) * 11, h = o.habla || 0, id = 'd' + (o.id || 0), n = (o.olfatea || 0) * s(t * 34);
    let q = `<g transform="translate(${f(o.x)} ${f(o.y)}) rotate(${f(o.rot || 0)}) scale(${(o.s || 1) * (o.flip ? -1 : 1)} ${o.s || 1})"><defs><linearGradient id="${id}" x1="0" x2="1" y2=".5"><stop offset="0" stop-color="${osc(P, .2)}"/><stop offset=".55" stop-color="${P}"/><stop offset="1" stop-color="${PO}"/></linearGradient></defs>`;
    if (o.cuerpo !== false) {
      const w = (ex === 'miedo' ? 4 : 34) * s(t * (ex === 'feliz' ? 22 : 9) + k);
      if (ex !== 'miedo') q += `<path d="M170 560 Q290 ${f(520)} ${f(310 + w)} ${f(370 - Math.abs(w) * .4)}" stroke="${L}" stroke-width="66" fill="none" stroke-linecap="round"/><path d="M170 560 Q290 520 ${f(310 + w)} ${f(370 - Math.abs(w) * .4)}" stroke="${PO}" stroke-width="46" fill="none" stroke-linecap="round"/>`;
      q += `<path d="M-125 120 Q-235 330 -215 560 Q-200 650 -95 650 L95 650 Q200 650 215 560 Q235 330 125 120 Z" fill="url(#${id})" stroke="${L}" stroke-width="11"/><path d="M-85 190 Q-120 400 -65 620 L65 620 Q120 400 85 190 Q0 260 -85 190 Z" fill="${CL}"/>`;
      [-1, 1].forEach((d) => q += `<path d="M${d * 122} 390 Q${d * 132} 560 ${d * 116} 612 Q${d * 106} 664 ${d * 64} 664 Q${d * 16} 664 ${d * 22} 612 L${d * 32} 390" fill="${P}" stroke="${L}" stroke-width="10" stroke-linejoin="round"/><path d="M${d * 122} 610 Q${d * 118} 664 ${d * 66} 664 Q${d * 14} 664 ${d * 14} 612 Q${d * 66} 578 ${d * 122} 610 Z" fill="${CL}" stroke="${L}" stroke-width="9"/><path d="M${d * 66 - 17} 640 v18 M${d * 66 + 17} 640 v18" stroke="${L}" stroke-width="6" stroke-linecap="round"/>`);
      q += `<path d="M-116 172 Q0 246 116 172" stroke="${L}" stroke-width="46" fill="none" stroke-linecap="round"/><path d="M-116 172 Q0 246 116 172" stroke="${o.collar || '#2F7BFF'}" stroke-width="29" fill="none" stroke-linecap="round"/><path d="M-34 226 h68 q22 0 22 18 q0 20 -22 18 h-68 q-22 2 -22 -18 q0 -18 22 -18 Z" fill="#FFC928" stroke="${L}" stroke-width="8"/>`;
    }
    const caida = ex === 'miedo' ? 14 : 0, b = 6 * s(t * 4 + k) + (ex === 'feliz' ? 8 * s(t * 14) : 0);
    q += `<path d="M-168 20 Q-182 -186 0 -190 Q182 -186 168 20 Q170 120 96 158 Q0 190 -96 158 Q-170 120 -168 20 Z" fill="url(#${id})" stroke="${L}" stroke-width="11"/>`;
    q += `<path d="M18 -186 Q176 -176 166 16 Q150 66 88 50 Q24 20 30 -60 Q34 -130 18 -186 Z" fill="${M}"/>`;
    [-1, 1].forEach((d) => q += `<g transform="scale(${d} 1) rotate(${f(-b + caida)} 120 -140)"><path d="M96 -166 Q176 -206 226 -120 Q262 -20 236 84 Q214 132 176 96 Q142 40 146 -50 Q128 -110 96 -166 Z" fill="${d > 0 ? M : PO}" stroke="${L}" stroke-width="11" stroke-linejoin="round"/><path d="M182 -120 Q216 -50 204 40" stroke="#fff" stroke-opacity=".18" stroke-width="16" fill="none" stroke-linecap="round"/></g>`);
    const R0 = o.ojo || 40;
    [-72, 72].forEach((x) => { const ry = Math.max(4, R0 * 1.12 * ab), d = x < 0 ? -1 : 1;
      q += `<ellipse cx="${x}" cy="-42" rx="${R0}" ry="${f(ry)}" fill="#fff" stroke="${L}" stroke-width="9"/>`;
      if (ab > .3) q += `<circle cx="${f(x + lx * (o.flip ? -1 : 1))}" cy="${f(-38 + ly)}" r="${o.pup || 25}" fill="#3A1D12"/><circle cx="${f(x + 9 + lx * (o.flip ? -1 : 1))}" cy="${f(-49 + ly)}" r="9" fill="#fff"/><circle cx="${f(x - 8 + lx * (o.flip ? -1 : 1))}" cy="${f(-27 + ly)}" r="4.5" fill="#fff" opacity=".8"/>`;
      const cy = -112; if (ex === 'pillo' || ex === 'serio') q += `<path d="M${d * 112} ${cy - 8} L${d * 36} ${cy + 22}" stroke="${L}" stroke-width="16" stroke-linecap="round"/>`; else if (ex === 'miedo') q += `<path d="M${d * 112} ${cy + 20} L${d * 40} ${cy - 14}" stroke="${L}" stroke-width="15" stroke-linecap="round"/>`; else q += `<path d="M${d * 104} ${cy + 2} Q${d * 74} ${cy - 20} ${d * 42} ${cy}" stroke="${L}" stroke-width="13" stroke-linecap="round" fill="none"/>`; });
    // boca y morro
    if (h > .12 || ex === 'feliz' || o.lengua) { const a = 40 + h * 30; q += `<path d="M-66 116 Q0 150 66 116 Q60 ${f(150 + a)} 0 ${f(156 + a)} Q-60 ${f(150 + a)} -66 116 Z" fill="#5A0E22" stroke="${L}" stroke-width="9"/>`; if (ex === 'feliz' || o.lengua) q += `<path d="M-32 150 Q0 138 32 150 L30 ${f(214 + 8 * s(t * 16))} Q0 ${f(250 + 8 * s(t * 16))} -30 ${f(214 + 8 * s(t * 16))} Z" fill="#FF7F9C" stroke="${L}" stroke-width="8"/><path d="M0 158 V206" stroke="#D94F70" stroke-width="6" stroke-linecap="round"/>`; }
    q += `<path d="M-104 92 Q-106 24 0 18 Q106 24 104 92 Q92 146 34 138 Q12 134 0 120 Q-12 134 -34 138 Q-92 146 -104 92 Z" fill="${CL}" stroke="${L}" stroke-width="10" stroke-linejoin="round"/><path d="M0 66 V118" stroke="${L}" stroke-width="8"/>${[[-62, 88], [-46, 108], [62, 88], [46, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${L}"/>`).join('')}`;
    q += `<g transform="translate(${f(n * 3)} ${f(46 + n * 4)}) scale(${f((1 + n * .07) * 100) / 100} ${f((1 - n * .06) * 100) / 100})"><path d="M-50 -14 Q-46 -40 0 -40 Q46 -40 50 -14 Q48 16 0 34 Q-48 16 -50 -14 Z" fill="#2A1626" stroke="${L}" stroke-width="7"/><ellipse cx="-20" cy="2" rx="11" ry="9" fill="#05010F"/><ellipse cx="20" cy="2" rx="11" ry="9" fill="#05010F"/><path d="M-26 -26 q18 -9 38 -5" stroke="#fff" stroke-opacity=".7" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
    if (o.gafas) q += `<g fill="#BFE9FF" fill-opacity=".18" stroke="#1A0F2E" stroke-width="13"><circle cx="-72" cy="-40" r="60"/><circle cx="72" cy="-40" r="60"/><path d="M-12 -44 h24" fill="none"/></g>`;
    if (o.sudor) for (let i = 0; i < 4; i++) { const u = (t * .8 + i * .25) % 1; q += `<path transform="translate(${[-130, 120, -60, 70][i]} ${f(-160 + u * 190)})" d="M0 -22 Q18 6 0 16 Q-18 6 0 -22 Z" fill="#9BE4FF" stroke="${L}" stroke-width="4" opacity="${f(1 - u)}"/>`; }
    return q + '</g>';
  }
  // perro de perfil mirando a la derecha · lomo en y≈0, patas hasta y≈300 · rabo: 1 arriba … -1 entre las patas · cab: baja/gira la cabeza · anda 0-1 · corre
  function perroLado(o) {
    const t = o.t, k = o.k || 0, P = o.pelo || '#D9A15C', PO = osc(P, -.3), M = o.mancha || '#7A4A2A', CL = o.claro || '#FFF1DC', r = o.rabo ?? 1, a = o.anda || 0, n = (o.olfatea || 0) * s(t * 34), w = (r > 0 ? 16 : 3) * s(t * 18 + k), ab = (o.ab ?? 1) * parpadeo(t * .8, k), id = 'l' + (o.id || 0);
    let q = `<g transform="translate(${f(o.x)} ${f(o.y)}) rotate(${f(o.rot || 0)}) scale(${(o.s || 1) * (o.flip ? -1 : 1)} ${o.s || 1})"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${osc(P, .16)}"/><stop offset="1" stop-color="${PO}"/></linearGradient></defs>`;
    const pata = (x, fase, col) => { const g = a * 26 * s(t * 13 + fase); return `<g transform="rotate(${f(g)} ${x} 90)"><path d="M${x - 40} 60 L${x - 30} 260 Q${x - 34} 300 ${x} 300 H${x + 34} Q${x + 52} 296 ${x + 44} 268 L${x + 28} 250 L${x + 38} 60 Q${x} 30 ${x - 40} 60 Z" fill="${col}"/><path d="M${x - 38} 100 L${x - 30} 260 Q${x - 34} 300 ${x} 300 H${x + 34} Q${x + 52} 296 ${x + 44} 268 L${x + 28} 250 L${x + 37} 100" fill="none" stroke="${L}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/></g>`; };
    q += pata(-150, 0, PO) + pata(170, 2.2, PO);
    const rb = r > 0 ? `M-225 -20 Q-290 ${f(-60 - 60 * r)} ${f(-270 + w)} ${f(-90 - 130 * r)}` : `M-225 -10 Q-290 80 -215 ${f(170 + w)} Q-170 210 -110 ${f(190 + w)}`;
    q += `<path d="${rb}" stroke="${L}" stroke-width="62" fill="none" stroke-linecap="round"/><path d="${rb}" stroke="${P}" stroke-width="42" fill="none" stroke-linecap="round"/>`;
    q += `<path d="M-240 20 Q-240 -90 -120 -92 Q40 -76 160 -104 Q260 -110 262 0 Q262 120 170 134 Q60 116 -60 126 Q-240 150 -240 20 Z" fill="url(#${id})" stroke="${L}" stroke-width="11"/><path d="M-110 -88 Q10 -70 70 -84 Q76 10 -10 30 Q-110 20 -110 -88 Z" fill="${M}"/>`;
    q += pata(-190, 3.1, P) + pata(130, 5.3, P);
    // cuello y cabeza
    const cx = 330 + (o.cx || 0), cy = -150 + (o.cy || 0);
    q += `<path d="M150 -70 L${f(cx - 95)} ${f(cy + 10)} L${f(cx + 20)} ${f(cy + 90)} L240 90 L150 60 Z" fill="${P}"/><path d="M160 -76 L${f(cx - 95)} ${f(cy + 10)} M${f(cx + 20)} ${f(cy + 90)} L246 86" stroke="${L}" stroke-width="11" stroke-linecap="round"/><path d="M${f((150 + cx - 95) / 2 + 12)} ${f((cy - 60) / 2 - 8)} L${f((240 + cx + 20) / 2 - 6)} ${f((cy + 180) / 2 + 2)}" stroke="${L}" stroke-width="40" stroke-linecap="round"/><path d="M${f((150 + cx - 95) / 2 + 12)} ${f((cy - 60) / 2 - 8)} L${f((240 + cx + 20) / 2 - 6)} ${f((cy + 180) / 2 + 2)}" stroke="${o.collar || '#2F7BFF'}" stroke-width="24" stroke-linecap="round"/>`;
    q += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(o.cab || 0)})">`;
    if (o.lengua) q += `<path d="M96 62 Q110 ${f(130 + 10 * s(t * 16))} 74 ${f(140 + 10 * s(t * 16))} Q48 130 56 66 Z" fill="#FF7F9C" stroke="${L}" stroke-width="8"/>`;
    q += `<path d="M-120 20 Q-130 -120 0 -124 Q86 -122 104 -48 L190 -34 Q222 -26 216 16 Q206 66 130 72 Q60 112 -20 108 Q-112 100 -120 20 Z" fill="${P}" stroke="${L}" stroke-width="11" stroke-linejoin="round"/><path d="M96 -20 Q210 -36 212 14 Q200 62 128 68 Q70 74 72 30 Q74 -8 96 -20 Z" fill="${CL}"/>`;
    q += `<ellipse cx="42" cy="-46" rx="30" ry="${f(Math.max(4, 34 * ab))}" fill="#fff" stroke="${L}" stroke-width="8"/>${ab > .3 ? `<circle cx="${f(52 + (o.mx || 0) * 8)}" cy="${f(-44 + (o.my || 0) * 9)}" r="18" fill="#3A1D12"/><circle cx="${f(58 + (o.mx || 0) * 8)}" cy="${f(-52 + (o.my || 0) * 9)}" r="6" fill="#fff"/>` : ''}<path d="${o.miedo ? 'M12 -84 L66 -108' : 'M14 -96 L74 -88'}" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M84 66 Q140 70 186 44" stroke="${L}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    q += `<g transform="translate(${f(206 + n * 5)} ${f(-24 + n * 4)}) scale(${f((1 + n * .1) * 100) / 100})"><ellipse rx="34" ry="28" fill="#2A1626" stroke="${L}" stroke-width="7"/><circle cx="12" cy="4" r="7" fill="#05010F"/><path d="M-16 -14 q12 -8 24 -4" stroke="#fff" stroke-opacity=".7" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    const e0 = (o.miedo ? 16 : 0) + 6 * s(t * 5 + k); q += `<g transform="rotate(${f(e0)} -30 -96)"><path d="M-66 -108 Q0 -128 8 -70 Q12 40 -30 88 Q-66 112 -92 62 Q-112 -40 -66 -108 Z" fill="${M}" stroke="${L}" stroke-width="11" stroke-linejoin="round"/></g></g>`;
    return q + '</g>';
  }
  const bol = (x, y, sc, lleno, t) => `<g transform="translate(${x} ${y}) scale(${sc})">${lleno ? Array.from({ length: 13 }, (_, i) => `<circle cx="${-120 + (i * 41) % 245}" cy="${-46 - (i * 29) % 46}" r="24" fill="${i % 2 ? '#A85A2A' : '#C9773A'}" stroke="${L}" stroke-width="6"/>`).join('') : `<ellipse cy="-46" rx="150" ry="24" fill="#5A0E22" stroke="${L}" stroke-width="8"/>`}<path d="M-165 -46 L165 -46 L132 52 Q0 74 -132 52 Z" fill="#29B6D8" stroke="${L}" stroke-width="10" stroke-linejoin="round"/><path d="M-26 6 q26 -26 52 0 q-26 26 -52 0 l-22 -14 v28 Z" fill="#fff"/></g>`;
  const humo = (x, y, r, t, k, op = .8) => { let q = `<g opacity="${f(op * 10) / 10}">`; for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + k + t * .4; q += `<circle cx="${f(x + c(a) * r * .55)}" cy="${f(y + s(a) * r * .5)}" r="${f(r * (.5 + .1 * s(t * 3 + i)))}" fill="${i % 2 ? '#9BE33F' : '#C4F56B'}"/>`; } return q + '</g>'; };

  function bacteria(o) {
    const t = o.t, k = o.k || 0, col = o.color, h = .5 + .5 * s(t * 14 + k * 2);
    let q = `<g transform="translate(${f(o.x)} ${f(o.y + 12 * s(t * 2.6 + k))}) rotate(${f((o.rot || 0) + 6 * s(t * 2 + k))}) scale(${o.s || 1})">`;
    for (let i = 0; i < 9; i++) { const x = -110 + i * 27, w = 12 * s(t * 9 + i + k); q += `<path d="M${x} -76 q${f(w)} -22 ${f(w * .6)} -44 M${x} 76 q${f(-w)} 22 ${f(-w * .6)} 44" stroke="${osc(col, -.35)}" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
    q += `<rect x="-150" y="-80" width="300" height="160" rx="80" fill="${col}" stroke="${L}" stroke-width="10"/><path d="M-100 -48 q60 -22 130 -10" stroke="#fff" stroke-opacity=".5" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    q += `<circle cx="18" cy="-22" r="30" fill="#fff" stroke="${L}" stroke-width="7"/><circle cx="88" cy="-22" r="30" fill="#fff" stroke="${L}" stroke-width="7"/><circle cx="28" cy="-18" r="14" fill="#0B0614"/><circle cx="98" cy="-18" r="14" fill="#0B0614"/>`;
    q += `<path d="M10 24 Q54 ${f(34 - h * 6)} 104 22 Q96 ${f(30 + h * 40)} 56 ${f(34 + h * 40)} Q18 ${f(32 + h * 36)} 10 24 Z" fill="#3B0A1C" stroke="${L}" stroke-width="7"/>`;
    return q + '</g>';
  }
  const bolt = (o) => `<g transform="translate(${f(o.x - 150 * o.s)} ${f(o.y - 414 * o.s + 5 * s(o.t * 2.4))}) scale(${o.s})">${Bolt.svg({ ex: o.ex, pose: o.pose, inclina: (o.inclina || 0) + 3 * s(o.t * 1.6), habla: 0, borde: true })}</g>`;

  const pildora = (x, y, txt, u, col = '#FFD34D', tam = 58) => { if (u <= 0) return ''; const e = X.C.blando(cl(u / .4)), w = txt.length * tam * .63 + 80; return `<g transform="translate(${x} ${y}) scale(${f(e * 100) / 100}) rotate(${f(-2 + 1.2 * s(u * 3))})"><rect x="${f(-w / 2)}" y="${f(-tam * .92)}" width="${f(w)}" height="${f(tam * 1.84)}" rx="${f(tam * .5)}" fill="#160A33" stroke="${col}" stroke-width="7"/><text text-anchor="middle" y="${f(tam * .36)}" font-family="Bricolage" font-weight="700" font-size="${tam}" fill="${col}">${txt}</text></g>`; };
  const sello = (x, y, txt, u, col = '#E8204F', rot = -8, tam = 120) => { if (u <= 0) return ''; const e = 1 + 1.6 * Math.pow(1 - cl(u / .16), 2), w = txt.length * tam * .62 + 90; return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f(e * 100) / 100})" opacity="${cl(u / .08)}"><rect x="${-w / 2}" y="${-tam * .85}" width="${w}" height="${tam * 1.7}" rx="26" fill="${col}" stroke="#fff" stroke-width="10"/><text text-anchor="middle" y="${tam * .36}" font-family="Bricolage" font-weight="700" font-size="${tam}" fill="#fff">${txt}</text></g>`; };
  const rayos = (x, y, r, t, n = 14, col = '#fff', op = .5) => { let q = `<g transform="translate(${x} ${y}) rotate(${f(t * 14)})" opacity="${op}">`; for (let i = 0; i < n; i++) q += `<path transform="rotate(${360 / n * i})" d="M0 0 L${-r * .09} ${-r} L${r * .09} ${-r} Z" fill="${col}"/>`; return q + '</g>'; };
  const lineas = (x, y, r1, r2, u, col = '#fff', n = 12) => { if (u <= 0 || u > .35) return ''; const k = u / .35; let q = ''; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; q += `<path d="M${f(x + c(a) * (r1 + (r2 - r1) * k))} ${f(y + s(a) * (r1 + (r2 - r1) * k))} L${f(x + c(a) * (r1 + (r2 - r1) * Math.min(1, k + .3)))} ${f(y + s(a) * (r1 + (r2 - r1) * Math.min(1, k + .3)))}" stroke="${col}" stroke-width="14" stroke-linecap="round" opacity="${f((1 - k) * 10) / 10}"/>`; } return q; };
  const luces = (t, n, cols, y0 = 200, y1 = 1500, op = .5) => { let q = '<g filter="url(#r-b18)">'; for (let i = 0; i < n; i++) q += `<circle cx="${f((i * 389 % 1180) - 50 + 26 * s(t * .6 + i))}" cy="${f(y0 + (i * 271 % (y1 - y0)) + 20 * c(t * .5 + i * 2))}" r="${26 + i * 17 % 48}" fill="${cols[i % cols.length]}" opacity="${f((op * (.6 + .4 * s(t * 1.7 + i))) * 100) / 100}"/>`; return q + '</g>'; };
  // túnel vivo: anillos que se acercan (parece 3D)
  function tunel(t, vel, cols, cx = 540, cy = 900) {
    const N = 17; let q = `<rect width="1080" height="1920" x="0" y="0" fill="${cols[2]}"/>`, D = []; const fr = (t * vel) % 1, base = Math.floor(t * vel);
    for (let i = N; i >= 0; i--) { const z = i + 1 - fr; D.push([z, base + i]); } D.sort((a, b) => a[0] - b[0]);
    D.forEach(([z, n]) => { const r = 1500 / Math.pow(Math.max(.35, z), .92), ox = cx + 5 * z * s(t * .8 + z * .22), oy = cy + 5 * z * c(t * .6 + z * .2), k = cl(z / N); let d = ''; const M = 40; for (let i = 0; i <= M; i++) { const a = i / M * 2 * PI, rr = r * (1 + .055 * s(a * 6 + n * 1.7) + .03 * s(t * 3 + a * 3)); d += `${i ? 'L' : 'M'}${f(ox + c(a) * rr)} ${f(oy + s(a) * rr * 1.12)}`; } const mix = n % 2 ? cols[0] : cols[1]; q += `<path d="${d}Z" fill="${osc(mix, -.72 * k)}" stroke="${osc(mix, .22 - k * .9)}" stroke-width="${f(Math.max(2, 26 / z))}"/>`; });
    return q;
  }
  window.R = { perro, perroLado, gato, bol, defs, persona, brazo, gas, humo, bacteria, bolt, pildora, sello, rayos, lineas, luces, tunel, L, cl, f, osc };
})();
