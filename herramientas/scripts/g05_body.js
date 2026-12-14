X.listo(() => {
  const $ = K.$, mk = K.mk, S = X.seg, C = X.C;
  const P = X.TL.palabras, w = (i) => P[i].s;
  const CX = (i) => 960 + 2600 * i;
  const raiz = $('contenido');
  const G = (i, y = 540) => mk('g', { transform: `translate(${CX(i)} ${y})` }, raiz);
  const tx = (g, x, y, s, size, fill, o = {}) => { if (y < -240 && !o.keep) y += 70; const e = mk('text', { x, y, 'text-anchor': o.a || 'middle', class: 'wl', style: `font-size:${size}px;fill:${fill};font-weight:800;${o.f ? 'font-family:' + o.f + ';' : ''}` }, g); e.textContent = s; return e; };
  const use = (g, id, x, y, sc = 1, extra = '') => mk('use', { href: '#' + id, transform: `translate(${x} ${y}) scale(${sc}) ${extra}` }, g);
  const AP = []; const ap = (e, a, b) => { AP.push([e, a, b]); return e; };
  const AC = '#FFC23B', MOR = '#C08BFF', AZ = '#7FD4FF', VE = '#7BD88F', RO = '#FF6A5A', CR = '#F3EEE6', GR = '#B8B0A4';
  const HEB = "'DejaVu Sans'";
  const frame = [];
  const SC = [0, 12, 26, 39, 54, 60, 79, 91, 104, 114, 134, 158, 170, 189, 208, 228, 262, 274, 322, 355, 374, 385, 408, 427];
  const suelo = (g, y = 230, f = 'url(#g-tierra)') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  // zigurat: base en (0,0), n pisos; devuelve los pisos para animarlos
  const zig = (g, n, ancho, alto, col = ['#B98A5A', '#A87A4A'], rampa = true) => {
    const pisos = [];
    for (let i = 0; i < n; i++) { const wd = ancho * (1 - i * 0.8 / n); const p = mk('g', {}, g);
      mk('rect', { x: -wd / 2, y: -(i + 1) * alto, width: wd, height: alto, fill: col[i % 2], stroke: '#4A2E16', 'stroke-width': 3 }, p);
      for (let k = 1; k < 4; k++) mk('path', { d: `M${-wd / 2} ${-(i + 1) * alto + k * alto / 4} H${wd / 2}`, stroke: 'rgba(60,36,16,.35)', 'stroke-width': 2 }, p);
      pisos.push(p); }
    if (rampa) mk('path', { d: `M-30 0 L-18 ${-alto * Math.min(3, n)} H18 L30 0 Z`, fill: '#C89A64', stroke: '#4A2E16', 'stroke-width': 3 }, g);
    return pisos; };
  const crece = (pisos, a, b) => frame.push((t) => { const k = S(t, a, b) * pisos.length; pisos.forEach((p, i) => p.setAttribute('opacity', Math.max(0, Math.min(1, k - i)).toFixed(2))); });
  const burbuja = (g, x, y, txt, col = CR, sz = 34) => { const b = mk('g', { transform: `translate(${x} ${y})` }, g); mk('path', { d: 'M-70 -40 H70 Q84 -40 84 -26 V14 Q84 28 70 28 H-10 L-26 46 L-24 28 H-70 Q-84 28 -84 14 V-26 Q-84 -40 -70 -40 Z', fill: 'rgba(255,255,255,.12)', stroke: col, 'stroke-width': 3 }, b); tx(b, 0, 2, txt, sz, col, { f: HEB }); return b; };

  // ===== 0 · gancho: ruinas de un zigurat y la torre que fue =====
  { const g = G(0, 560); suelo(g, 250, '#8A6A44');
    const fan = mk('g', { transform: 'translate(0 250)', opacity: 0.25 }, g); zig(fan, 7, 900, 66, ['#C9A06A', '#B48A58'], false);
    const ru = mk('g', { transform: 'translate(0 250)' }, g); zig(ru, 2, 900, 66, ['#8A6440', '#7A5634'], false);
    for (let i = 0; i < 9; i++) mk('rect', { x: -480 + i * 110, y: 250 - 140 - (i % 3) * 14, width: 70, height: 26, fill: '#6A4A2E', transform: `rotate(${(i * 13) % 20 - 10} ${-445 + i * 110} 120)` }, g);
    const scan = mk('rect', { x: -500, y: -250, width: 1000, height: 8, fill: AC, opacity: 0.6 }, g);
    frame.push((t) => { fan.setAttribute('opacity', (0.12 + 0.18 * (0.5 + 0.5 * Math.sin(t * 2))).toFixed(2)); const y = 250 - ((t * 120) % 520); scan.setAttribute('y', y.toFixed(0)); });
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(14), null);
    ap(tx(g, 0, -100, 'EPISODIO 5', 44, MOR, { f: 'Mono' }), w(20), null);
    ap(tx(g, 0, 40, 'LA TORRE DE BABEL', 110, CR), w(22), null);
    const fila = ap(mk('g', { transform: 'translate(0 220)' }, g), w(20), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 4 ? AC : 'rgba(255,255,255,.18)', stroke: i === 4 ? AC : 'none', 'stroke-width': 5 }, fila));
    tx(fila, 0, 70, 'TEMPORADA 1 · GÉNESIS', 30, CR, { f: 'Mono' });
    frame.push((t) => dots[4].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · una sola lengua =====
  { const g = G(2); suelo(g);
    const ids = ['persona', 'mujer', 'persona', 'persona', 'mujer', 'persona', 'mujer'];
    ids.forEach((id, i) => ap(use(mk('g', {}, g), id, -660 + i * 220, 230, 1.2), w(32) + i * 0.1, null));
    const bs = [];
    for (let i = 0; i < 7; i++) bs.push(ap(burbuja(g, -640 + i * 220, -20, 'HOLA', AC, 34), w(36) + i * 0.08, null));
    ap(tx(g, 0, -280, 'DESPUÉS DEL DILUVIO', 60, CR), w(26), w(32));
    ap(tx(g, 0, -280, 'UNA SOLA LENGUA', 84, AC), w(36), null);
    frame.push((t) => bs.forEach((b, i) => b.setAttribute('transform', `translate(${-640 + i * 220} ${(-20 + 8 * Math.sin(t * 2 + i)).toFixed(1)})`)));
  }
  // ===== 3 · la llanura de Sinar =====
  { const g = G(3);
    mk('rect', { x: -820, y: -250, width: 1640, height: 520, rx: 30, fill: '#C9B184', opacity: 0.14 }, g);
    traza(mk('path', { d: 'M-640 -220 C-440 -120 -320 0 -120 80 S 280 200 520 240', stroke: '#3A8AC8', 'stroke-width': 18, fill: 'none' }, g), w(39), w(42));
    traza(mk('path', { d: 'M-320 -230 C-170 -140 -20 -60 100 20 S 380 180 520 240', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none' }, g), w(39), w(42));
    tx(g, -560, -130, 'ÉUFRATES', 30, AZ, { f: 'Mono' }); tx(g, 190, -40, 'TIGRIS', 30, AZ, { f: 'Mono' });
    const zg = ap(mk('g', {}, g), w(44), null); const zona = mk('ellipse', { cx: 40, cy: 90, rx: 300, ry: 120, fill: 'rgba(255,194,59,.18)', stroke: AC, 'stroke-width': 6, 'stroke-dasharray': '20 12' }, zg);
    ap(tx(g, 40, 100, 'SINAR', 70, AC), w(49), null);
    ap(tx(g, 0, -280, 'UNA LLANURA', 70, CR), w(44), w(51));
    ap(tx(g, 0, -280, 'MESOPOTAMIA', 80, AC), w(51), null);
    frame.push((t) => zona.setAttribute('stroke-dashoffset', (-t * 30).toFixed(1)));
  }
  // ===== 4 · ladrillos cocidos al fuego =====
  { const g = G(4); suelo(g, 240, '#8A6A44');
    const molde = ap(mk('g', { transform: 'translate(-450 120)' }, g), w(55), null);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) mk('rect', { x: -150 + i * 105, y: -40 - j * 50, width: 95, height: 44, rx: 4, fill: '#9A7048', stroke: '#5A3A1E', 'stroke-width': 3 }, molde);
    tx(molde, 0, 90, 'BARRO', 34, CR, { f: 'Mono' });
    const horno = ap(mk('g', { transform: 'translate(350 230)' }, g), w(57), null);
    mk('path', { d: 'M-220 0 V-180 Q0 -320 220 -180 V0 Z', fill: '#6A4A2E', stroke: '#3A2414', 'stroke-width': 6 }, horno);
    const boca = mk('path', { d: 'M-80 0 V-80 Q0 -140 80 -80 V0 Z', fill: 'url(#g-fuego)' }, horno);
    const llamas = Array.from({ length: 6 }, (_, i) => mk('path', { fill: i % 2 ? '#FFC23B' : '#FF7A2A', opacity: 0.9 }, horno));
    tx(horno, 0, 60, 'AL FUEGO', 34, AC, { f: 'Mono' });
    ap(tx(g, 0, -280, '«HAGAMOS LADRILLOS»', 70, CR), w(54), null);
    frame.push((t) => llamas.forEach((l, i) => { const x = -60 + i * 24, h = 50 + 26 * Math.sin(t * 7 + i * 1.7); l.setAttribute('d', `M${x - 14} -4 Q${x} ${(-h - 10).toFixed(0)} ${x + 14} -4 Z`); }));
    X.sonido(w(57), 'whoosh', 0.4);
  }
  // ===== 5 · ladrillo en vez de piedra, betún en vez de argamasa =====
  { const g = G(5);
    const a = ap(tarjeta(g, -390, 30, 600, 420, AC), w(67), null);
    tx(a, 0, -150, 'EN VEZ DE PIEDRA', 34, GR, { f: 'Mono' });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) mk('rect', { x: -200 + c * 100 + (r % 2) * 50 - 25, y: -90 + r * 50, width: 92, height: 42, rx: 3, fill: '#B07A4A', stroke: '#5A3A1E', 'stroke-width': 3 }, a);
    tx(a, 0, 170, 'LADRILLO', 54, AC);
    const b = ap(tarjeta(g, 390, 30, 600, 420, '#9A9A9A'), w(74), null);
    tx(b, 0, -150, 'EN VEZ DE ARGAMASA', 34, GR, { f: 'Mono' });
    const gota = mk('path', { d: 'M0 -90 Q70 10 0 70 Q-70 10 0 -90 Z', fill: '#141010', stroke: '#3A3430', 'stroke-width': 4 }, b);
    mk('ellipse', { cx: -18, cy: -10, rx: 12, ry: 22, fill: 'rgba(255,255,255,.25)' }, b);
    tx(b, 0, 170, 'BETÚN', 54, CR);
    ap(tx(g, 0, -280, 'UN DETALLE TÉCNICO', 70, CR), w(60), null);
    frame.push((t) => gota.setAttribute('transform', `translate(0 ${(6 * Math.sin(t * 2)).toFixed(1)})`));
    X.sonido(w(74), 'pop', 0.4);
  }
  // ===== 6 · Mesopotamia: barro sí, piedra casi no =====
  { const g = G(6); suelo(g, 230, '#9A7A50');
    for (let i = 0; i < 6; i++) { const c = ap(mk('g', { transform: `translate(${-620 + i * 250} 180)` }, g), w(80) + i * 0.15, null); zig(c, 1 + (i % 3), 180, 40, ['#B98A5A', '#A87A4A'], false); }
    const pie = ap(mk('g', { transform: 'translate(0 -70)' }, g), w(88), null);
    mk('path', { d: 'M-60 30 Q-70 -30 -10 -40 Q60 -50 70 0 Q70 40 10 44 Q-50 50 -60 30 Z', fill: '#8A8A8A', stroke: '#5A5A5A', 'stroke-width': 4 }, pie);
    const tach = mk('path', { d: 'M-110 -90 L110 90 M110 -90 L-110 90', stroke: RO, 'stroke-width': 16, 'stroke-linecap': 'round' }, pie);
    traza(tach, w(88), w(90));
    ap(tx(g, 0, -280, 'CASI NO HABÍA PIEDRA', 72, CR), w(86), null);
    ap(tx(g, 0, 300 - 20, 'ASÍ SE CONSTRUÍA', 44, AC), w(80), w(86));
  }
  // ===== 7 · una ciudad y una torre hasta el cielo =====
  { const g = G(7, 560); suelo(g, 260, '#8A6A44');
    for (let i = 0; i < 10; i++) { const x = -800 + i * 170; if (Math.abs(x) < 220) continue; ap(mk('rect', { x: x - 60, y: 260 - 90 - (i % 3) * 30, width: 120, height: 90 + (i % 3) * 30, fill: i % 2 ? '#A88050' : '#987044', stroke: '#4A2E16', 'stroke-width': 3 }, g), w(95) + i * 0.08, null); }
    const to = mk('g', { transform: 'translate(0 260)' }, g); const pisos = zig(to, 9, 420, 62);
    crece(pisos, w(98), w(103));
    const nubes = mk('g', {}, g); for (let i = 0; i < 4; i++) mk('ellipse', { cx: -300 + i * 200, cy: -330, rx: 150, ry: 40, fill: '#fff', opacity: 0.2 }, nubes);
    ap(tx(g, -560, -100, 'UNA CIUDAD', 54, CR), w(95), null);
    ap(tx(g, 560, -100, 'UNA TORRE', 54, AC), w(98), null);
    ap(tx(g, 560, -40, '«HASTA EL CIELO»', 40, AC, { f: 'Mono' }), w(103), null);
    frame.push((t) => nubes.setAttribute('transform', `translate(${(40 * Math.sin(t * 0.3)).toFixed(1)} 0)`));
  }
  // ===== 8 · hagámonos un nombre =====
  { const g = G(8); suelo(g, 240, '#8A6A44');
    const to = mk('g', { transform: 'translate(-420 240)' }, g); zig(to, 6, 380, 56);
    const pl = ap(tarjeta(g, 330, -20, 620, 280, AC), w(104), null);
    tx(pl, 0, -60, '«HAGÁMONOS', 60, AC); tx(pl, 0, 20, 'UN NOMBRE»', 60, AC); tx(pl, 0, 90, 'GN 11:4', 30, CR, { f: 'Mono' });
    const gente = ap(mk('g', {}, g), w(107), null);
    for (let i = 0; i < 5; i++) use(gente, i % 2 ? 'mujer' : 'persona', 120 + i * 100, 240, 0.8);
    ap(tx(g, 330, -230, 'PARA NO DISPERSARSE', 44, CR, { keep: 1 }), w(109), null);
  }
  // ===== 9 · Dios tiene que bajar para verla =====
  { const g = G(9, 560); suelo(g, 260, '#8A6A44');
    const to = mk('g', { transform: 'translate(-260 260)' }, g); zig(to, 6, 300, 48);
    const mini = ap(tx(g, -260, 300 - 10, 'TAN ALTA…', 36, CR, { f: 'Mono' }), w(122), null);
    const rayo = mk('path', { fill: 'url(#g-halo)', opacity: 0 }, g);
    const luz = mk('circle', { cx: 300, cy: -400, r: 60, fill: '#FFF4C0', opacity: 0 }, g);
    frame.push((t) => { const k = C.inOut(S(t, w(128), w(133))); const y = -400 + 420 * k; luz.setAttribute('cy', y.toFixed(0)); luz.setAttribute('opacity', (0.9 * S(t, w(127), w(128))).toFixed(2)); rayo.setAttribute('d', `M240 -600 L360 -600 L${(300 + 90).toFixed(0)} ${y.toFixed(0)} L${(300 - 90).toFixed(0)} ${y.toFixed(0)} Z`); rayo.setAttribute('opacity', (0.5 * S(t, w(127), w(128))).toFixed(2)); });
    ap(tx(g, 0, -280, 'SENTIDO DEL HUMOR', 70, CR), w(117), w(126));
    ap(tx(g, 0, -280, 'DIOS BAJA PARA VERLA', 72, AC), w(128), null);
    X.sonido(w(131), 'swoosh', 0.4);
  }
  // ===== 10 · confundamos su lengua =====
  { const g = G(10); suelo(g);
    const letras = ['שָׁלוֹם', 'ΓΕΙΑ', 'SALVE', 'ПРИВЕТ', 'مرحبا', 'ԲԱՐԵՎ', 'HALLO'];
    const bs = [];
    for (let i = 0; i < 7; i++) { use(g, i % 3 === 1 ? 'mujer' : 'persona', -660 + i * 220, 230, 1.2);
      const b = mk('g', {}, g); mk('path', { d: 'M-70 -40 H70 Q84 -40 84 -26 V14 Q84 28 70 28 H-10 L-26 46 L-24 28 H-70 Q-84 28 -84 14 V-26 Q-84 -40 -70 -40 Z', fill: 'rgba(255,255,255,.12)', stroke: CR, 'stroke-width': 3 }, b);
      const a = tx(b, 0, 2, 'HOLA', 34, AC, { f: HEB }); const z = tx(b, 0, 2, letras[i], 28, [AC, AZ, VE, RO, MOR, '#FF9AD5', CR][i], { f: HEB });
      bs.push([b, a, z]); }
    ap(tx(g, 0, -280, '«CONFUNDAMOS SU LENGUA»', 64, CR), w(150), null);
    ap(tx(g, 0, -280, 'UN SOLO PUEBLO', 64, CR), w(134), w(150));
    frame.push((t) => { const k = S(t, w(150), w(152)); bs.forEach(([b, a, z], i) => { b.setAttribute('transform', `translate(${-640 + i * 220} ${(-20 + 8 * Math.sin(t * 2 + i) + 10 * k * Math.sin(t * 9 + i)).toFixed(1)})`); a.setAttribute('opacity', (1 - k).toFixed(2)); z.setAttribute('opacity', k.toFixed(2)); }); });
    X.sonido(w(151), 'feedback', 0.3);
  }
  // ===== 11 · dispersión: dejan de construir =====
  { const g = G(11); suelo(g, 240, '#8A6A44');
    const to = mk('g', { transform: 'translate(0 240)' }, g); zig(to, 4, 420, 56);
    const and = mk('g', { transform: 'translate(0 240)' }, g); mk('path', { d: 'M-140 -224 V-300 M140 -224 V-300 M-140 -260 H140', stroke: '#8A6A44', 'stroke-width': 8 }, and);
    const gs = []; for (let i = 0; i < 10; i++) { const p = mk('g', {}, g); use(p, i % 3 ? 'persona' : 'mujer', 0, 0, 0.8); gs.push(p); }
    frame.push((t) => { const k = C.inOut(S(t, w(159), w(165))); gs.forEach((p, i) => { const ang = (i / 10) * Math.PI * 2 + 0.3; const r = 160 + 760 * k; p.setAttribute('transform', `translate(${(Math.cos(ang) * r).toFixed(0)} ${(240 - Math.abs(Math.sin(ang)) * 60 * (1 - k)).toFixed(0)})`); p.setAttribute('opacity', (1 - 0.6 * S(t, w(165), w(169))).toFixed(2)); }); });
    ap(tx(g, 0, -280, 'LOS DISPERSA', 80, CR), w(160), w(165));
    ap(tx(g, 0, -280, 'LA OBRA SE QUEDA A MEDIAS', 62, AC), w(165), null);
  }
  // ===== 12 · Babel / balal =====
  { const g = G(12);
    const a = ap(tarjeta(g, -380, 0, 560, 420, AC), w(176), null); tx(a, 0, -130, 'BABEL', 44, AC, { f: 'Mono' }); tx(a, 0, 40, 'בָּבֶל', 140, AC, { f: HEB }); tx(a, 0, 160, 'GN 11:9', 32, CR, { f: 'Mono' });
    const b = ap(tarjeta(g, 380, 0, 560, 420, MOR), w(184), null); tx(b, 0, -130, 'HEBREO', 44, MOR, { f: 'Mono' }); tx(b, 0, 40, 'בָּלַל', 140, MOR, { f: HEB }); tx(b, 0, 160, 'BALAL = CONFUNDIR', 36, CR);
    const eq = ap(tx(g, 0, 50, '≈', 120, CR), w(186), null);
    ap(tx(g, 0, -280, 'SE LLAMÓ BABEL', 72, CR), w(175), null);
    frame.push((t) => eq.setAttribute('transform', `translate(0 ${(6 * Math.sin(t * 3)).toFixed(1)})`));
  }
  // ===== 13 · Bab-ilim: la puerta de Dios =====
  { const g = G(13);
    const pu = ap(mk('g', { transform: 'translate(-330 250)' }, g), w(194), null);
    mk('rect', { x: -230, y: -440, width: 460, height: 440, fill: '#1E4FA0', stroke: '#0E2A60', 'stroke-width': 6 }, pu);
    mk('path', { d: 'M-110 0 V-240 Q0 -330 110 -240 V0 Z', fill: '#0A1220' }, pu);
    for (let i = 0; i < 3; i++) { mk('rect', { x: -230 + i * 140 + 20, y: -460, width: 90, height: 40, fill: '#1E4FA0', stroke: '#0E2A60', 'stroke-width': 4 }, pu); }
    for (let i = 0; i < 2; i++) mk('path', { d: `M${-190 + i * 330} ${-120} q20 -30 50 -10 l10 30 h-60 Z`, fill: '#E8C060' }, pu);
    ap(tx(g, 330, -180, 'ACADIO', 44, AZ, { f: 'Mono' }), w(196), null);
    ap(tx(g, 330, -70, 'BĀB-ILIM', 110, AC), w(203), null);
    ap(tx(g, 330, 40, '«LA PUERTA DE DIOS»', 54, CR), w(205), null);
    ap(tx(g, 0, -280, 'BABILONIA', 72, CR), w(189), w(203));
    X.sonido(w(203), 'pop', 0.4);
  }
  // ===== 14 · el Génesis le da la vuelta al nombre =====
  { const g = G(14);
    const a = ap(tarjeta(g, -420, 20, 560, 300, AZ), w(216), null); tx(a, 0, -40, 'PUERTA DE DIOS', 54, AZ); tx(a, 0, 50, 'BĀB-ILIM', 40, CR, { f: 'Mono' });
    const fl = ap(mk('g', {}, g), w(221), null); traza(mk('path', { d: 'M-120 20 H110 M80 -10 L120 20 L80 50', stroke: AC, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, fl), w(221), w(222));
    const b = ap(tarjeta(g, 420, 20, 560, 300, RO), w(224), null); tx(b, 0, -40, 'CIUDAD DE LA', 50, RO); tx(b, 0, 30, 'CONFUSIÓN', 64, RO); tx(b, 0, 100, 'BABEL · BALAL', 30, CR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'UN JUEGO DE PALABRAS', 70, CR), w(208), null);
    frame.push((t) => { const k = S(t, w(213), w(215)); a.setAttribute('transform', `translate(-420 20) rotate(${(-3 * Math.sin(t * 1.4) * k).toFixed(2)})`); });
  }
  // ===== 15 · Génesis 10 y las 7.000 lenguas =====
  { const g = G(15);
    const r = ap(mk('g', { transform: 'translate(-430 0)' }, g), w(236), null); use(r, 'rollo', 0, 0, 1.8); tx(r, 0, 230, 'GÉNESIS 10', 44, MOR, { f: 'Mono' });
    ap(tx(g, -430, -230, '«SEGÚN SUS LENGUAS»', 40, CR, { keep: 1 }), w(247), null);
    const cnt = ap(tx(g, 380, 60, '', 160, AC), w(253), null);
    ap(tx(g, 380, 150, 'LENGUAS HOY', 54, CR), w(258), null);
    const pts = ap(mk('g', {}, g), w(253), null); const dots = Array.from({ length: 40 }, (_, i) => mk('circle', { cx: 120 + (i * 53) % 520, cy: -200 + ((i * 37) % 120), r: 7, fill: [AC, AZ, VE, RO, MOR][i % 5] }, pts));
    frame.push((t) => { const k = S(t, w(255), w(261)); cnt.textContent = Math.round(7000 * C.out(k)).toLocaleString('es-ES'); dots.forEach((d, i) => d.setAttribute('opacity', (k * i / 40 < k * k ? 1 : 0.15).toFixed(2))); });
    ap(tx(g, 0, -280, 'UN DETALLE CURIOSO', 64, CR), w(230), w(236));
  }
  // ===== 16 · los zigurats =====
  { const g = G(16); suelo(g, 240, '#9A7A50');
    const z = mk('g', { transform: 'translate(0 240)' }, g); const pisos = zig(z, 3, 980, 120);
    crece(pisos, w(268), w(273));
    const tem = ap(mk('rect', { x: -90, y: 240 - 360 - 90, width: 180, height: 90, fill: '#D9B07A', stroke: '#4A2E16', 'stroke-width': 3 }, g), w(273), null);
    ap(tx(g, 0, -280, '¿Y LA TORRE?', 80, AC), w(262), w(269));
    ap(tx(g, 0, -280, 'ZIGURATS', 96, AC), w(273), null);
    ap(tx(g, 600, -60, 'TORRES DE PISOS', 40, CR, { f: 'Mono' }), w(269), null);
  }
  // ===== 17 · el zigurat de Ur =====
  { const g = G(17, 560);
    const z = mk('g', { transform: 'translate(-280 240)' }, g); zig(z, 3, 760, 110, ['#9A7048', '#8A6440']);
    const corte = ap(mk('g', { transform: 'translate(-280 240)' }, g), w(304), null);
    mk('rect', { x: -380, y: -110, width: 760, height: 110, fill: 'none', stroke: AC, 'stroke-width': 6 }, corte);
    mk('rect', { x: -340, y: -96, width: 680, height: 82, fill: '#C9A878' }, corte); tx(corte, 0, -42, 'ADOBE', 40, '#3A2414');
    const piel = ap(mk('g', {}, g), w(309), null); tx(piel, 380, 150, 'PIEL DE LADRILLO COCIDO', 34, AC); tx(piel, 380, 200, '+ BETÚN', 40, CR);
    traza(mk('path', { d: 'M180 140 L110 200', stroke: AC, 'stroke-width': 5, fill: 'none' }, piel), w(309), w(310));
    ap(tx(g, 380, -60, 'UR', 120, AC), w(281), null);
    ap(tx(g, 380, 0, 'LA CIUDAD DE ABRAHAM', 36, CR, { f: 'Mono' }), w(290), null);
    ap(tx(g, 380, 60, 'UR-NAMMU · ≈ 2100 A. C.', 36, CR, { f: 'Mono' }), w(295), null);
    ap(tx(g, 0, -280, 'DE LAS MEJOR CONSERVADAS', 60, CR), w(277), w(316));
    ap(tx(g, 0, -280, 'LO MISMO QUE DICE EL TEXTO', 60, AC), w(316), null);
  }
  // ===== 18 · Etemenanki =====
  { const g = G(18, 560); suelo(g, 260, '#9A7A50');
    const z = mk('g', { transform: 'translate(-300 260)' }, g); const pisos = zig(z, 7, 620, 64, ['#D9C29A', '#C8AE82']);
    crece(pisos, w(323), w(329));
    const tem = mk('rect', { x: -300 - 50, y: 260 - 7 * 64 - 60, width: 100, height: 60, fill: '#2A5AB0', stroke: '#0E2A60', 'stroke-width': 3 }, g);
    ap(tx(g, 380, -100, 'ETEMENANKI', 84, AC), w(332), null);
    ap(tx(g, 380, -30, '«CASA DEL FUNDAMENTO', 36, CR, { f: 'Mono' }), w(334), null);
    ap(tx(g, 380, 20, 'DEL CIELO Y DE LA TIERRA»', 36, CR, { f: 'Mono' }), w(338), null);
    ap(tx(g, 380, 110, 'NABUCODONOSOR II', 48, AZ), w(345), null);
    ap(tx(g, 380, 170, '≈ 2.600 AÑOS', 44, CR), w(351), null);
    ap(tx(g, 380, -280, 'BABILONIA · DIOS MARDUK', 54, CR), w(322), null);
    frame.push((t) => tem.setAttribute('opacity', S(t, w(328), w(329)).toFixed(2)));
  }
  // ===== 19 · ¿90 metros? =====
  { const g = G(19, 560); suelo(g, 260, '#9A7A50');
    const tb = ap(mk('g', { transform: 'translate(-620 60)' }, g), w(356), null); use(tb, 'tablilla', 0, 0, 1.4); tx(tb, 0, 230, 'TABLILLA DE ESAGILA', 30, CR, { f: 'Mono' });
    const z = mk('g', { transform: 'translate(120 260)' }, g); zig(z, 7, 520, 64, ['#D9C29A', '#C8AE82']);
    const cota = mk('g', {}, g); traza(mk('path', { d: 'M460 260 V-200', stroke: AC, 'stroke-width': 6, fill: 'none' }, cota), w(362), w(363));
    mk('path', { d: 'M440 -200 H480 M440 260 H480', stroke: AC, 'stroke-width': 6 }, cota);
    const n = ap(tx(g, 620, 40, '≈ 91 M', 70, AC), w(362), null);
    const baja = ap(mk('g', {}, g), w(373), null); mk('path', { d: 'M380 -20 H560', stroke: RO, 'stroke-width': 6, 'stroke-dasharray': '16 10' }, baja); tx(baja, 640, -10, '¿MÁS BAJA?', 40, RO);
    ap(tx(g, 0, -280, 'SEGÚN UNA TABLILLA', 64, CR), w(356), w(366));
    ap(tx(g, 0, -280, 'NO TODOS ESTÁN DE ACUERDO', 60, CR), w(366), null);
    frame.push((t) => cota.setAttribute('opacity', S(t, w(362), w(362) + 0.3).toFixed(2)));
  }
  // ===== 20 · Koldewey, 1913 =====
  { const g = G(20, 560);
    const hz = mk('g', {}, g);
    mk('rect', { x: -800, y: -40, width: 1600, height: 340, fill: '#7A5A3A' }, hz);
    const cim = ap(mk('g', {}, g), w(384), null);
    mk('rect', { x: -360, y: 60, width: 720, height: 220, fill: 'none', stroke: AC, 'stroke-width': 8, 'stroke-dasharray': '24 12' }, cim);
    mk('rect', { x: -330, y: 90, width: 660, height: 160, fill: '#5A4028' }, cim); tx(cim, 0, 190, 'CIMIENTOS ≈ 91 × 91 M', 40, AC);
    use(g, 'persona', 520, -40, 0.9);
    const pala = mk('path', { d: 'M560 -150 L640 -40', stroke: '#C8C0B0', 'stroke-width': 8 }, g);
    ap(tx(g, -420, -200, '1913', 110, AC), w(377), null);
    ap(tx(g, 200, -200, 'ROBERT KOLDEWEY', 60, CR), w(380), null);
    frame.push((t) => pala.setAttribute('transform', `rotate(${(10 * Math.sin(t * 3)).toFixed(1)} 560 -150)`));
    X.sonido(w(382), 'click', 0.5);
  }
  // ===== 21 · la estela de 2011 =====
  { const g = G(21);
    const es = ap(mk('g', { transform: 'translate(-260 20)' }, g), w(395), null);
    mk('path', { d: 'M-200 250 V-200 Q0 -300 200 -200 V250 Z', fill: '#4A4440', stroke: '#2A2420', 'stroke-width': 6 }, es);
    const mz = mk('g', { transform: 'translate(-60 170)' }, es); zig(mz, 7, 170, 40, ['#8A8480', '#7A7470'], false);
    use(es, 'persona', 100, 170, 1.0); mk('path', { d: 'M76 -40 L100 -64 L124 -40 Z', fill: '#8A8480' }, es);
    ap(tx(g, 330, -180, '2011', 110, AC), w(389), null);
    ap(tx(g, 330, -70, 'LA IMAGEN MÁS ANTIGUA', 50, CR), w(398), null);
    ap(tx(g, 330, 0, 'DE LA TORRE', 50, CR), w(403), null);
    ap(tx(g, 330, 100, '+ NABUCODONOSOR II', 46, AZ), w(406), null);
    ap(tx(g, 330, 160, 'COLECCIÓN SCHØYEN', 30, GR, { f: 'Mono' }), w(406), null);
    X.sonido(w(395), 'pop', 0.4);
  }
  // ===== 22 · inspiración, no prueba =====
  { const g = G(22); suelo(g, 240, '#8A6A44');
    const a = mk('g', { transform: 'translate(-420 240)' }, g); zig(a, 6, 420, 56);
    tx(g, -420, 290, 'ZIGURAT REAL', 36, CR, { f: 'Mono' });
    const b = ap(mk('g', { transform: 'translate(420 240)', opacity: 0.6 }, g), w(414), null); zig(b, 9, 380, 44, ['#C9A0FF', '#A880E0'], false);
    tx(g, 420, 290, 'EL RELATO', 36, MOR, { f: 'Mono' });
    const fl = ap(mk('g', {}, g), w(414), null); traza(mk('path', { d: 'M-160 -40 Q0 -140 160 -40', stroke: AC, 'stroke-width': 10, fill: 'none', 'stroke-dasharray': '1 1' }, fl), w(414), w(415));
    const q = ap(tx(g, 0, 60, '?', 160, AC), w(421), null);
    ap(tx(g, 0, -280, '¿LA INSPIRARON?', 72, CR), w(408), w(417));
    ap(tx(g, 0, -280, 'NO SE PUEDE DEMOSTRAR', 72, AC), w(421), null);
    frame.push((t) => q.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 2)).toFixed(1)})`));
  }
  // ===== 23 · próximo episodio =====
  { const g = G(23);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono', keep: 1 }), w(428), null);
    ap(tx(g, -260, -170, 'ABRAHAM', 110, AC), w(431), null);
    const via = ap(mk('g', { transform: 'translate(-420 160)' }, g), w(433), null);
    traza(mk('path', { d: 'M-260 60 Q-60 -140 260 -40', stroke: AC, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '1 1' }, via), w(433), w(437));
    use(via, 'tienda', 250, -10, 0.8); use(via, 'persona', -250, 90, 0.9);
    const sus = ap(mk('g', { transform: 'translate(300 140)' }, g), w(438) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 300, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(444), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(438) + 0.2, w(438) + 0.6)); sus.setAttribute('transform', `translate(300 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(438) + 0.3, 'click', 0.6); X.sonido(w(428), 'notificacion', 0.4);
  }

  // ===== cámara =====
  const ini = SC.map((s, i) => i ? w(s) - 0.5 : 0);
  const fin = ini.slice(1).concat([X.dur]);
  const cam = [{ t: 0, x: CX(0), y: 560, z: 0.98, r: -0.3, rx: 2, ry: -3 }];
  ini.forEach((a, i) => {
    if (i) cam.push({ t: a, x: CX(i), y: 540, z: 1.0, r: i % 2 ? 0.25 : -0.25, rx: 2, ry: i % 2 ? 3 : -3, dur: 1.1 });
    if (fin[i] - a > 6) cam.push({ t: a + 3.6, x: CX(i) + (i % 2 ? 30 : -30), y: 535, z: 1.04, r: 0, rx: 1, ry: 0, dur: 3.2, q: 1 });
  });
  cam.sort((a, b) => a.t - b.t);

  const base = K.base({ cam, color: '#FFC23B', semilla: 5503,
    claves: ['Babel.', 'lengua.', 'Sinar,', 'ladrillos', 'fuego.', 'piedra,', 'betún', 'ciudad,', 'torre', 'cielo.', 'nombre,', 'bajar', 'Confundamos', 'dispersa', 'Babel:', 'balal.', 'acadio,', 'Bab-ilim,', 'confusión.', 'siete', 'zigurats.', 'Ur,', 'adobe', 'Marduk.', 'Etemenanki:', 'Nabucodonosor', 'noventa', 'Koldewey', 'estela', 'demostrar', 'Abraham,', 'Suscríbete'],
    titular: [0, w(12) - 0.4],
    callouts: [['cBib', w(26), w(189) - 0.3], ['cHis', w(189), w(228) - 0.3], ['cBib2', w(228), w(262) - 0.3], ['cArq', w(274), w(322) - 0.3], ['cArq2', w(322), w(374) - 0.3], ['cArq3', w(374), w(385) - 0.3], ['cArq4', w(385), w(408) - 0.3], ['cHip', w(408), w(427) - 0.3]],
    bolt: [
      { a: w(12), b: w(26) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' },
      { a: w(114), b: w(134) - 0.3, x: 1770, s: 0.62, ex: 'contento', pose: 'explica', mudo: true },
      { a: w(262), b: w(274) - 0.4, x: 1770, s: 0.62, ex: 'sorpresa', pose: 'explica', mudo: true },
      { a: w(39), b: w(54) - 0.3, x: 1770, s: 0.62, ex: 'piensa', pose: 'piensa', mudo: true },
      { a: w(427), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(438) }] });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
