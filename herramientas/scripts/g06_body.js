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
  const SC = [0, 16, 27, 35, 76, 105, 121, 130, 148, 156, 176, 194, 211, 230, 243, 265, 288, 301, 320, 331, 343, 385, 397, 405];
  const suelo = (g, y = 230, f = 'url(#g-tierra)') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const viajero = (g, sc = 1) => { const v = mk('g', {}, g); use(v, 'persona', 0, 0, sc); mk('path', { d: `M${34 * sc} ${-110 * sc} L${50 * sc} 0`, stroke: '#8A5A30', 'stroke-width': 7 * sc, 'stroke-linecap': 'round' }, v); return v; };
  const estrellas = (g, n, sem, r = 900, h = 400, y0 = -560) => Array.from({ length: n }, (_, i) => { const x = -r + ((i * 7919 + sem) % (2 * r)), y = y0 + ((i * 104729 + sem * 3) % h); return mk('circle', { cx: x, cy: y, r: 2 + (i % 4), fill: '#FFF4C0' }, g); });

  const camello = (g, x, y, sc) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); const col = '#C89A5A';
    [-55, -25, 25, 55].forEach((lx) => mk('rect', { x: lx - 7, y: -70, width: 14, height: 70, rx: 6, fill: '#A87A40' }, c));
    mk('path', { d: 'M-80 -70 Q-80 -110 -50 -115 Q-30 -170 0 -120 Q25 -165 55 -115 Q80 -110 80 -75 Q80 -60 60 -60 H-60 Q-80 -60 -80 -70 Z', fill: col, stroke: '#6A4A20', 'stroke-width': 3 }, c);
    mk('path', { d: 'M70 -95 Q100 -120 100 -170 Q100 -185 115 -185 H130 Q140 -185 138 -172 Q120 -170 118 -150 Q115 -110 85 -75 Z', fill: col, stroke: '#6A4A20', 'stroke-width': 3 }, c);
    mk('circle', { cx: 124, cy: -178, r: 3, fill: '#2A1A0A' }, c); return c; };
  // ===== 0 · gancho: un anciano se pone en camino =====
  { const g = G(0, 560); suelo(g, 250, '#8A6A44');
    const v = viajero(g, 1.4);
    const huellas = Array.from({ length: 10 }, (_, i) => mk('ellipse', { cx: -700 + i * 70, cy: 255, rx: 14, ry: 6, fill: '#5A4028', opacity: 0 }, g));
    const luces = [0, 1, 2].map((i) => ap(mk('circle', { cx: 300 + i * 200, cy: -120, r: 46, fill: 'url(#g-halo)' }, g), w(11) + i * 0.25, null));
    ap(tx(g, 500, 30, '3 RELIGIONES', 54, AC), w(12), null);
    ap(tx(g, -500, -60, '75 AÑOS', 70, CR), w(3), null);
    frame.push((t) => { const x = -700 + Math.min(900, t * 130); v.setAttribute('transform', `translate(${x.toFixed(0)} ${(250 + 4 * Math.abs(Math.sin(t * 5))).toFixed(1)})`); huellas.forEach((h, i) => h.setAttribute('opacity', (x > -700 + i * 70 + 40 ? 0.7 : 0).toFixed(1))); luces.forEach((l, i) => l.setAttribute('r', (46 + 8 * Math.sin(t * 3 + i)).toFixed(1))); });
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(18), null);
    ap(tx(g, 0, -100, 'EPISODIO 6', 44, MOR, { f: 'Mono' }), w(24), null);
    ap(tx(g, 0, 40, 'ABRAHAM', 120, CR), w(26), null);
    const fila = ap(mk('g', { transform: 'translate(0 220)' }, g), w(24), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 5 ? AC : 'rgba(255,255,255,.18)', stroke: i === 5 ? AC : 'none', 'stroke-width': 5 }, fila));
    tx(fila, 0, 70, 'TEMPORADA 1 · GÉNESIS', 30, CR, { f: 'Mono' });
    frame.push((t) => dots[5].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · Abram, no Abraham =====
  { const g = G(2);
    const a = ap(tarjeta(g, -330, 0, 520, 380, GR), w(32), null); tx(a, 0, -100, 'ABRAHAM', 60, GR); const tach = mk('path', { d: 'M-190 -120 L190 -80', stroke: RO, 'stroke-width': 12, 'stroke-linecap': 'round' }, a); traza(tach, w(33), w(34)); tx(a, 0, 60, 'אַבְרָהָם', 80, GR, { f: HEB });
    const b = ap(tarjeta(g, 330, 0, 520, 380, AC), w(34), null); tx(b, 0, -100, 'ABRAM', 70, AC); tx(b, 0, 60, 'אַבְרָם', 96, AC, { f: HEB });
    ap(tx(g, 0, -280, 'AL PRINCIPIO SE LLAMA…', 64, CR), w(27), null);
  }
  // ===== 3 · de Ur a Harán =====
  { const g = G(3);
    mk('rect', { x: -820, y: -260, width: 1640, height: 540, rx: 30, fill: '#C9B184', opacity: 0.14 }, g);
    mk('path', { d: 'M-820 -60 Q-700 0 -760 280 H-820 Z', fill: '#3A8AC8', opacity: 0.5 }, g); tx(g, -770, 120, 'MAR', 26, AZ, { f: 'Mono' });
    traza(mk('path', { d: 'M40 -230 C120 -120 260 -40 400 60 S 600 200 700 250', stroke: '#3A8AC8', 'stroke-width': 16, fill: 'none' }, g), w(35), w(38));
    tx(g, 330, -40, 'ÉUFRATES', 28, AZ, { f: 'Mono' });
    const pin = (x, y, n, a, col = AC) => { const p = ap(mk('g', { transform: `translate(${x} ${y})` }, g), a, null); mk('circle', { r: 18, fill: col, stroke: '#1A1410', 'stroke-width': 4 }, p); tx(p, 0, -34, n, 40, col); return p; };
    pin(620, 200, 'UR', w(39));
    const zg = ap(mk('g', { transform: 'translate(620 280)' }, g), w(46), null); for (let i = 0; i < 3; i++) mk('rect', { x: -60 + i * 15, y: -(i + 1) * 18, width: 120 - i * 30, height: 18, fill: '#B98A5A', stroke: '#4A2E16', 'stroke-width': 2 }, zg);
    pin(80, -160, 'HARÁN', w(72));
    const ruta = traza(mk('path', { d: 'M620 200 C500 60 300 -120 80 -160', stroke: AC, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '1 1' }, g), w(56), w(72));
    const fam = ap(mk('g', {}, g), w(56), null); const f1 = mk('g', {}, fam); use(f1, 'persona', -30, 0, 0.5); use(f1, 'mujer', 0, 0, 0.5); use(f1, 'persona', 30, 0, 0.45);
    ap(tx(g, -420, -150, 'TÉRAJ · ABRAM', 40, CR), w(55), null); ap(tx(g, -420, -95, 'SARAI · LOT', 40, CR), w(62), null);
    frame.push((t) => { const k = C.inOut(S(t, w(56), w(72))); const u = 1 - k; const x = Math.pow(u, 3) * 620 + 3 * u * u * k * 500 + 3 * u * k * k * 300 + k * k * k * 80; const y = Math.pow(u, 3) * 200 + 3 * u * u * k * 60 + 3 * u * k * k * -120 + k * k * k * -160; f1.setAttribute('transform', `translate(${x.toFixed(0)} ${(y - 10).toFixed(0)})`); });
  }
  // ===== 4 · «sal de tu tierra» =====
  { const g = G(4, 560); suelo(g, 250, '#8A6A44');
    const cielo = mk('g', {}, g); estrellas(cielo, 40, 3, 900, 300, -560);
    const luz = mk('path', { d: 'M-60 -560 L60 -560 L160 250 L-160 250 Z', fill: 'url(#g-halo)', opacity: 0 }, g);
    const ab = viajero(g, 1.4); ab.setAttribute('transform', 'translate(0 250)');
    const casa = mk('g', { transform: 'translate(-560 250)' }, g); mk('rect', { x: -110, y: -150, width: 220, height: 150, fill: '#A88050', stroke: '#4A2E16', 'stroke-width': 4 }, casa); mk('rect', { x: -30, y: -80, width: 60, height: 80, fill: '#3A2414' }, casa);
    const t1 = ap(tx(g, 460, -100, 'TU TIERRA', 50, CR), w(87), null), t2 = ap(tx(g, 460, -30, 'TU PARENTELA', 50, CR), w(90), null), t3 = ap(tx(g, 460, 40, 'LA CASA DE TU PADRE', 44, CR), w(94), null);
    const fl = ap(mk('g', {}, g), w(100), null); traza(mk('path', { d: 'M120 160 H600 M560 130 L600 160 L560 190', stroke: AC, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, fl), w(100), w(102)); tx(fl, 360, 130, '¿ADÓNDE?', 40, AC);
    ap(tx(g, 0, -280, '«SAL DE TU TIERRA»', 80, AC), w(84), null);
    frame.push((t) => luz.setAttribute('opacity', (0.55 * S(t, w(81), w(83))).toFixed(2)));
    X.sonido(w(84), 'swoosh', 0.4);
  }
  // ===== 5 · una gran nación =====
  { const g = G(5); suelo(g, 250, '#8A6A44');
    const ab = mk('g', {}, g); use(ab, 'persona', 0, 250, 1.3);
    const gente = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -720 + i * 180 + (r % 2) * 90, y = 250 - 30 + r * 0 - r * 70; if (Math.abs(x) < 120 && r === 0) continue; const p = mk('g', { opacity: 0 }, g); use(p, (i + r) % 3 ? 'persona' : 'mujer', x, 250 - r * 60, 0.8 - r * 0.15); gente.push(p); }
    frame.push((t) => { const k = S(t, w(108), w(120)) * gente.length; gente.forEach((p, i) => p.setAttribute('opacity', Math.max(0, Math.min(1, k - i)).toFixed(2))); });
    ap(tx(g, 0, -280, '«UNA GRAN NACIÓN»', 80, AC), w(106), w(110));
    ap(tx(g, 0, -280, 'TODAS LAS FAMILIAS DE LA TIERRA', 54, CR), w(113), null);
  }
  // ===== 6 · 75 años, y se va =====
  { const g = G(6, 560); suelo(g, 250, '#8A6A44');
    const cnt = ap(tx(g, -420, 0, '', 200, AC), w(121), null); ap(tx(g, -420, 80, 'AÑOS', 54, CR), w(123), null);
    const v = viajero(g, 1.3);
    frame.push((t) => { cnt.textContent = Math.round(75 * C.out(S(t, w(122), w(126)))); const k = S(t, w(127), w(129) + 1.2); v.setAttribute('transform', `translate(${(200 + 700 * k).toFixed(0)} ${(250 + 4 * Math.abs(Math.sin(t * 5)) * (k > 0 ? 1 : 0)).toFixed(1)})`); });
    ap(tx(g, 300, -280, 'Y SE VA', 96, AC), w(127), null);
  }
  // ===== 7 · Canaán: tienda, encina, altar =====
  { const g = G(7); suelo(g, 240, '#7A7A44');
    ap(use(g, 'arbol', -420, 240, 1.6), w(140), null);
    const ti = ap(mk('g', {}, g), w(136), null); use(ti, 'tienda', 60, 240, 1.4);
    const al = ap(mk('g', {}, g), w(147), null); use(al, 'altar', 500, 240, 1.2);
    ap(tx(g, -420, 290, 'ENCINA DE MORÉ', 32, CR, { f: 'Mono' }), w(140), null);
    ap(tx(g, 0, -280, 'CANAÁN', 96, AC), w(132), w(141));
    ap(tx(g, 0, -280, 'CERCA DE SIQUEM', 72, CR), w(141), null);
  }
  // ===== 8 · hambre: baja a Egipto =====
  { const g = G(8);
    mk('rect', { x: -820, y: -260, width: 1640, height: 540, rx: 30, fill: '#C9B184', opacity: 0.14 }, g);
    const nilo = traza(mk('path', { d: 'M-520 280 C-500 150 -540 40 -460 -60', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none' }, g), w(148), w(150));
    const pin = (x, y, n, a, col = AC) => { const p = ap(mk('g', { transform: `translate(${x} ${y})` }, g), a, null); mk('circle', { r: 18, fill: col, stroke: '#1A1410', 'stroke-width': 4 }, p); tx(p, 0, -34, n, 40, col); return p; };
    pin(300, -120, 'CANAÁN', w(148)); pin(-420, 120, 'EGIPTO', w(155), AZ);
    const pir = ap(mk('path', { d: 'M-600 240 L-540 150 L-480 240 Z M-470 240 L-430 180 L-390 240 Z', fill: '#D9B07A', stroke: '#8A6020', 'stroke-width': 3 }, g), w(155), null);
    traza(mk('path', { d: 'M300 -120 C150 -60 -100 40 -420 120', stroke: AC, 'stroke-width': 8, fill: 'none' }, g), w(153), w(156));
    const trigo = ap(mk('g', { transform: 'translate(500 120)' }, g), w(151), null); use(trigo, 'trigo', 0, 0, 1.0); const x1 = mk('path', { d: 'M-60 -100 L60 40 M60 -100 L-60 40', stroke: RO, 'stroke-width': 12, 'stroke-linecap': 'round' }, trigo); traza(x1, w(151), w(152));
    ap(tx(g, 500, 220, 'HAMBRE', 50, RO), w(151), null);
  }
  // ===== 9 · el héroe con defectos =====
  { const g = G(9, 560); suelo(g, 250, '#B49A6A');
    const a = mk('g', {}, g); use(a, 'persona', -160, 250, 1.4); const s = mk('g', {}, g); use(s, 'mujer', 40, 250, 1.4);
    const sudor = ap(mk('path', { d: 'M-130 50 q8 14 0 22 q-8 -8 0 -22 Z', fill: AZ }, g), w(168), null);
    const bu = ap(mk('g', { transform: 'translate(-260 -60)' }, g), w(170), null); mk('path', { d: 'M-170 -50 H170 Q190 -50 190 -30 V30 Q190 50 170 50 H30 L10 80 L0 50 H-170 Q-190 50 -190 30 V-30 Q-190 -50 -170 -50 Z', fill: 'rgba(255,255,255,.12)', stroke: CR, 'stroke-width': 3 }, bu); tx(bu, 0, 14, '«ES MI HERMANA»', 40, CR);
    const pir = mk('path', { d: 'M380 250 L520 50 L660 250 Z', fill: '#D9B07A', stroke: '#8A6020', 'stroke-width': 4 }, g);
    ap(tx(g, 0, -280, 'UN HÉROE CON DEFECTOS', 72, AC), w(163), null);
    ap(tx(g, -160, 300, 'POR MIEDO', 36, RO, { f: 'Mono' }), w(168), null);
    frame.push((t) => sudor.setAttribute('transform', `translate(0 ${((t * 30) % 40).toFixed(1)})`));
  }
  // ===== 10 · los pastores se pelean =====
  { const g = G(10); suelo(g, 240, '#7A7A44');
    const ga = mk('g', {}, g), gb = mk('g', {}, g);
    for (let i = 0; i < 6; i++) { use(ga, 'oveja', -760 + i * 70, 220 - (i % 2) * 30, 0.8); use(gb, 'oveja', 400 + i * 70, 220 - (i % 2) * 30, 0.8); }
    const pa = mk('g', {}, g); use(pa, 'persona', -220, 240, 1.2); const pb = mk('g', {}, g); use(pb, 'persona', 220, 240, 1.2);
    tx(g, -500, 300, 'ABRAM', 36, AC, { f: 'Mono' }); tx(g, 560, 300, 'LOT', 36, AZ, { f: 'Mono' });
    const choque = ap(mk('path', { d: 'M-30 40 L0 0 L20 50 L50 10', stroke: RO, 'stroke-width': 8, fill: 'none' }, g), w(187), w(194));
    ap(tx(g, 0, -280, 'NO HAY PASTO PARA TODOS', 64, CR), w(188), null);
    frame.push((t) => { const k = S(t, w(186), w(187)) * (1 - S(t, w(193), w(194))); pa.setAttribute('transform', `translate(${(60 * k + 8 * k * Math.sin(t * 20)).toFixed(1)} 0)`); pb.setAttribute('transform', `translate(${(-60 * k - 8 * k * Math.sin(t * 20)).toFixed(1)} 0)`); });
  }
  // ===== 11 · Lot elige la llanura del Jordán =====
  { const g = G(11);
    const izq = mk('g', {}, g); mk('path', { d: 'M-900 240 L-700 -40 L-560 100 L-420 -80 L-200 240 Z', fill: '#7A6A50' }, izq); tx(g, -540, 290, 'MONTES', 34, CR, { f: 'Mono' });
    const der = ap(mk('g', {}, g), w(202), null); mk('path', { d: 'M100 240 Q500 210 900 240 V300 H100 Z', fill: '#5A9A44' }, der);
    traza(mk('path', { d: 'M300 240 C380 140 460 100 520 -20', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none' }, der), w(202), w(204));
    tx(der, 360, 290, 'LLANURA DEL JORDÁN', 30, VE, { f: 'Mono' });
    const so = ap(mk('g', { transform: 'translate(700 200)' }, g), w(208), null); for (let i = 0; i < 4; i++) mk('rect', { x: -80 + i * 42, y: -40 - (i % 2) * 24, width: 38, height: 40 + (i % 2) * 24, fill: '#A88050', stroke: '#4A2E16', 'stroke-width': 3 }, so);
    ap(tx(g, 700, 80, 'SODOMA', 54, RO), w(210), null);
    const lot = mk('g', {}, g); use(lot, 'persona', 0, 240, 1.2);
    ap(tx(g, 0, -280, 'ABRAM LE DEJA ELEGIR', 64, CR), w(194), null);
    frame.push((t) => lot.setAttribute('transform', `translate(${(380 * C.inOut(S(t, w(200), w(204)))).toFixed(0)} 0)`));
  }
  // ===== 12 · cuenta las estrellas =====
  { const g = G(12, 560);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0E1C', opacity: 0.75 }, g);
    suelo(g, 260, '#3A3020');
    const st = estrellas(g, 160, 11, 1000, 700, -560);
    const ab = mk('g', {}, g); use(ab, 'persona', 0, 260, 1.2);
    frame.push((t) => { const k = S(t, w(221), w(225)); st.forEach((s, i) => s.setAttribute('opacity', (i / st.length < 0.15 + 0.85 * k ? 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)) : 0).toFixed(2))); });
    ap(tx(g, 0, -280, '«CUENTA LAS ESTRELLAS»', 72, AC), w(217), w(226));
    ap(tx(g, 0, -280, 'ASÍ SERÁ TU DESCENDENCIA', 64, CR), w(226), null);
  }
  // ===== 13 · creyó =====
  { const g = G(13);
    const c = ap(tarjeta(g, 0, 0, 900, 360, MOR), w(234), null);
    tx(c, 0, -80, '«ABRAM CREYÓ,', 66, CR); tx(c, 0, 10, 'Y LE FUE CONTADO', 60, CR); tx(c, 0, 90, 'COMO JUSTICIA»', 60, AC); tx(c, 0, 150, 'GÉNESIS 15:6', 30, MOR, { f: 'Mono' });
    const est = mk('g', {}, g); estrellas(est, 40, 5, 900, 140, -460);
    X.sonido(w(235), 'pop', 0.4);
  }
  // ===== 14 · Agar e Ismael =====
  { const g = G(14, 560); suelo(g, 250, '#8A6A44');
    ap(use(g, 'tienda', -540, 250, 1.3), w(243), null);
    const sa = mk('g', {}, g); use(sa, 'mujer', -260, 250, 1.3);
    const ag = ap(mk('g', {}, g), w(259), null); use(ag, 'mujer', 160, 250, 1.3);
    const be = ap(mk('g', {}, g), w(263), null); use(be, 'bebe', 300, 200, 1.1);
    ap(tx(g, -260, 300, 'SARAI', 36, CR, { f: 'Mono' }), w(248), null);
    ap(tx(g, 160, 300, 'AGAR', 36, AZ, { f: 'Mono' }), w(259), null);
    ap(tx(g, 430, 120, 'ISMAEL', 54, AC), w(264), null);
    ap(tx(g, 0, -280, 'PASAN LOS AÑOS…', 72, CR), w(243), w(250));
    ap(tx(g, 0, -280, 'SIN HIJOS', 72, CR), w(251) + 0.3, w(259));
    frame.push((t) => be.setAttribute('transform', `translate(0 ${(4 * Math.sin(t * 3)).toFixed(1)})`));
  }
  // ===== 15 · Abram → Abraham =====
  { const g = G(15);
    ap(tx(g, 0, -280, '99 AÑOS · UN NOMBRE NUEVO', 64, CR), w(265), null);
    const a = ap(tarjeta(g, -400, 20, 600, 380, GR), w(275), null); tx(a, 0, -110, 'ABRAM', 64, CR); tx(a, 0, 20, 'אַבְרָם', 90, CR, { f: HEB }); tx(a, 0, 130, 'PADRE ENALTECIDO', 34, GR, { f: 'Mono' });
    const fl = ap(mk('g', {}, g), w(278), null); traza(mk('path', { d: 'M-80 20 H70 M40 -10 L80 20 L40 50', stroke: AC, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, fl), w(278), w(279));
    const b = ap(tarjeta(g, 400, 20, 600, 380, AC), w(281), null); tx(b, 0, -110, 'ABRAHAM', 64, AC); tx(b, 0, 20, 'אַבְרָהָם', 90, AC, { f: HEB }); tx(b, 0, 120, 'PADRE DE UNA MULTITUD', 32, CR, { f: 'Mono' }); tx(b, 0, 160, 'DE PUEBLOS', 32, CR, { f: 'Mono' });
    X.sonido(w(281), 'pop', 0.5);
  }
  // ===== 16 · Sarai → Sara; la señal =====
  { const g = G(16);
    const a = ap(tarjeta(g, -380, 0, 520, 320, GR), w(288), null); tx(a, 0, -60, 'SARAI', 60, CR); tx(a, 0, 60, 'שָׂרַי', 84, CR, { f: HEB });
    const fl = ap(mk('g', {}, g), w(291), null); traza(mk('path', { d: 'M-80 0 H70 M40 -30 L80 0 L40 30', stroke: AC, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, fl), w(291), w(292));
    const b = ap(tarjeta(g, 380, 0, 520, 320, AC), w(292), null); tx(b, 0, -60, 'SARA', 60, AC); tx(b, 0, 60, 'שָׂרָה', 84, AC, { f: HEB });
    ap(tx(g, 0, 260, 'SEÑAL DE LA ALIANZA: LA CIRCUNCISIÓN', 40, CR), w(295), null);
    ap(tx(g, 0, -280, 'TAMBIÉN SARAI', 64, CR), w(288), null);
  }
  // ===== 17 · Ur y Harán existieron: ciudades de la luna =====
  { const g = G(17);
    const lu = ap(mk('g', { transform: 'translate(0 -110)' }, g), w(319), null); mk('circle', { r: 110, fill: '#F3EEE6' }, lu); mk('circle', { cx: 50, cy: -20, r: 100, fill: '#1A1410' }, lu);
    const c1 = ap(tarjeta(g, -480, 120, 460, 260, AC), w(306), null); tx(c1, 0, -40, 'UR', 80, AC); tx(c1, 0, 40, 'DIOS LUNA: NANNA', 32, CR, { f: 'Mono' });
    const c2 = ap(tarjeta(g, 480, 120, 460, 260, AC), w(308), null); tx(c2, 0, -40, 'HARÁN', 80, AC); tx(c2, 0, 40, 'DIOS LUNA: SIN', 32, CR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'EXISTIERON', 84, CR), w(309), null);
    frame.push((t) => lu.setAttribute('transform', `translate(0 ${(-110 + 6 * Math.sin(t * 1.5)).toFixed(1)})`));
  }
  // ===== 18 · ninguna prueba directa =====
  { const g = G(18, 560);
    mk('rect', { x: -800, y: -60, width: 1600, height: 360, fill: '#7A5A3A' }, g);
    mk('rect', { x: -800, y: 80, width: 1600, height: 220, fill: '#6A4A2E' }, g);
    for (let i = 0; i < 6; i++) mk('rect', { x: -600 + i * 220, y: 120 + (i % 2) * 40, width: 70, height: 26, rx: 6, fill: '#9A7A50', opacity: 0.8 }, g);
    use(g, 'persona', -300, -60, 0.9);
    const lupa = mk('g', {}, g); mk('circle', { r: 70, fill: 'rgba(191,230,255,.15)', stroke: CR, 'stroke-width': 10 }, lupa); mk('path', { d: 'M50 50 L120 120', stroke: CR, 'stroke-width': 16, 'stroke-linecap': 'round' }, lupa);
    const q = ap(tx(g, 0, 60, '?', 180, AC), w(325), null);
    ap(tx(g, 0, -280, 'NINGUNA PRUEBA DIRECTA', 72, AC), w(324), null);
    frame.push((t) => lupa.setAttribute('transform', `translate(${(400 * Math.sin(t * 0.8)).toFixed(0)} ${(150 + 30 * Math.cos(t * 1.3)).toFixed(0)})`));
  }
  // ===== 19 · camellos en el texto =====
  { const g = G(19); suelo(g, 240, '#B49A6A');
    const cam = []; for (let i = 0; i < 3; i++) cam.push(ap(camello(g, -360 + i * 300, 240, 1.4 - i * 0.1), w(337) + i * 0.15, null));
    const r = ap(mk('g', { transform: 'translate(600 -40)' }, g), w(337), null); use(r, 'rollo', 0, 0, 1.0); tx(r, 0, 150, 'GN 12:16', 32, MOR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'UN DETALLE CURIOSO', 64, CR), w(332), w(339));
    ap(tx(g, 0, -280, 'ABRAM TENÍA CAMELLOS', 70, AC), w(339) + 0.3, null);
  }
  // ===== 20 · el estudio de Tel Aviv =====
  { const g = G(20);
    ap(tx(g, -500, -200, 'TEL AVIV · 2014', 56, AC), w(349), null);
    const hu = ap(mk('g', { transform: 'translate(-500 -20)' }, g), w(358), null); mk('path', { d: 'M-140 0 Q-80 -40 0 -20 Q80 0 140 -30 L150 10 Q80 40 0 20 Q-80 0 -150 30 Z', fill: '#E8DCC0', stroke: '#8A7A5A', 'stroke-width': 4 }, hu); tx(hu, 0, 90, 'HUESOS DE CAMELLO', 32, CR, { f: 'Mono' });
    const lin = mk('g', { transform: 'translate(0 160)' }, g);
    traza(mk('path', { d: 'M-760 0 H760', stroke: CR, 'stroke-width': 6, fill: 'none' }, lin), w(343), w(347));
    [['2000 A. C.', -600], ['1500', -200], ['1000', 200], ['500 A. C.', 600]].forEach(([n, x]) => { mk('path', { d: `M${x} -16 V16`, stroke: CR, 'stroke-width': 5 }, lin); tx(lin, x, 60, n, 30, GR, { f: 'Mono' }); });
    const ab = ap(mk('g', {}, lin), w(375), null); mk('rect', { x: -720, y: -40, width: 520, height: 26, rx: 13, fill: MOR, opacity: 0.6 }, ab); tx(ab, -460, -60, 'ÉPOCA QUE SE SUELE DAR A ABRAHAM', 26, MOR, { f: 'Mono' });
    const mk930 = ap(mk('g', { transform: 'translate(228 0)' }, lin), w(369), null); mk('path', { d: 'M0 -120 V0', stroke: AC, 'stroke-width': 8 }, mk930); mk('circle', { cy: -130, r: 16, fill: AC }, mk930); tx(mk930, 0, -160, '≈ 930 A. C.', 44, AC);
    ap(tx(g, 300, -200, 'CAMELLOS DOMÉSTICOS', 48, CR), w(358), null);
    ap(tx(g, 300, -140, 'SIGLOS DESPUÉS', 48, RO), w(374), null);
  }
  // ===== 21 · una pista de cuándo se escribió =====
  { const g = G(21);
    const r = ap(mk('g', { transform: 'translate(-380 150)' }, g), w(385), null); use(r, 'rollo', 0, 0, 1.5);
    const pl = ap(mk('g', { transform: 'translate(-160 80) rotate(-30)' }, g), w(394), null); mk('path', { d: 'M0 0 L180 -180', stroke: CR, 'stroke-width': 8 }, pl); mk('path', { d: 'M-6 6 L10 -14 L14 10 Z', fill: AC }, pl);
    ap(tx(g, 380, -40, '¿CUÁNDO SE', 70, CR), w(392), null);
    ap(tx(g, 380, 50, 'ESCRIBIÓ?', 90, AC), w(394), null);
    ap(tx(g, 0, -280, 'UNA PISTA', 72, CR), w(390), null);
  }
  // ===== 22 · tres religiones lo llaman padre =====
  { const g = G(22);
    [['JUDÍOS', -520, w(398)], ['CRISTIANOS', 0, w(399)], ['MUSULMANES', 520, w(401)]].forEach(([n, x, a]) => { const c = ap(tarjeta(g, x, 40, 440, 220, AC), a, null); tx(c, 0, 18, n, 54, CR); });
    const ab = ap(mk('g', {}, g), w(404), null); traza(mk('path', { d: 'M-520 -70 Q-260 -200 0 -210 Q260 -200 520 -70', stroke: AC, 'stroke-width': 6, fill: 'none' }, ab), w(403), w(404));
    ap(tx(g, 0, -280, 'LO LLAMAN PADRE', 80, AC), w(403), null);
  }
  // ===== 23 · próximo episodio =====
  { const g = G(23);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono', keep: 1 }), w(406), null);
    ap(tx(g, -260, -190, 'SODOMA Y GOMORRA', 80, AC), w(409), null);
    const so = ap(mk('g', { transform: 'translate(-420 220)' }, g), w(409), null);
    for (let i = 0; i < 5; i++) mk('rect', { x: -200 + i * 80, y: -60 - (i % 2) * 40, width: 70, height: 60 + (i % 2) * 40, fill: '#A88050', stroke: '#4A2E16', 'stroke-width': 3 }, so);
    const fu = mk('path', { fill: 'url(#g-fuego)', opacity: 0.8 }, so);
    const sus = ap(mk('g', { transform: 'translate(300 140)' }, g), w(416) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 300, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(422), null);
    frame.push((t) => { let d = 'M-210 0'; for (let x = -210; x <= 190; x += 20) d += ` L${x} ${(-110 - 40 * Math.abs(Math.sin(x / 30 + t * 6))).toFixed(0)}`; fu.setAttribute('d', d + ' L190 0 Z'); fu.setAttribute('opacity', (0.8 * S(t, w(410), w(411))).toFixed(2)); const k = Math.sin(Math.PI * S(t, w(416) + 0.2, w(416) + 0.6)); sus.setAttribute('transform', `translate(300 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(416) + 0.3, 'click', 0.6); X.sonido(w(406), 'notificacion', 0.4);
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

  const BOLT = [{ a: w(16), b: w(27) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' }]; const EXS = ['contento', 'picaro', 'piensa', 'sorpresa', 'duda'], POS = ['explica', 'senala', 'explica', 'piensa'];
  { const fin0 = w(405); for (let i = 2, k = 0; i < SC.length; i += 2, k++) { const a = w(SC[i]); if (a >= fin0 - 1.5) break; const j = i + 2; let b = j < SC.length ? w(SC[j]) - 0.3 : fin0 - 0.3; b = Math.min(b, fin0 - 0.3); BOLT.push({ a, b, x: 1770, s: 0.62, ex: EXS[k % 5], pose: POS[k % 4] }); } }
  BOLT.push({ a: w(405), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(416) });
  const base = K.base({ cam, color: '#FFC23B', semilla: 6603,
    claves: ['Abraham.', 'Abram.', 'Ur', 'Harán,', 'tierra,', 'nación,', 'va.', 'Canaán', 'altar.', 'Egipto.', 'hermana.', 'pelean,', 'Jordán,', 'Sodoma.', 'estrellas,', 'creyó,', 'justicia.', 'Agar,', 'Ismael.', 'nombre.', 'Abraham:', 'Sara.', 'alianza,', 'luna.', 'prueba', 'camellos.', 'Aviv,', 'treinta', 'escribió', 'padre.', 'Sodoma,', 'Suscríbete'],
    titular: [0, w(16) - 0.4],
    callouts: [['cBib', w(35), w(176) - 0.3], ['cBib2', w(176), w(211) - 0.3], ['cBib3', w(211), w(265) - 0.3], ['cBib4', w(265), w(301) - 0.3], ['cHis', w(306), w(320) - 0.3], ['cArq', w(320), w(331) - 0.3], ['cArq2', w(343), w(385) - 0.3], ['cHip', w(385), w(397) - 0.3]],
    bolt: BOLT });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
