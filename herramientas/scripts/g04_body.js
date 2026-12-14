X.listo(() => {
  const $ = K.$, mk = K.mk, S = X.seg, C = X.C, az = X.azar(4401);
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
  const SC = [0, 14, 31, 62, 88, 109, 133, 173, 215, 237, 274, 310, 352, 387, 425, 449, 488, 504, 515];
  const suelo = (g, y = 230, f = 'url(#g-tierra)') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const agua = (g, y, a, b, y2) => { const r = mk('path', { fill: 'url(#g-agua)', opacity: 0.88 }, g); frame.push((t) => { const yy = y + (y2 - y) * C.inOut(S(t, a, b)); let d = `M-1200 ${yy.toFixed(0)}`; for (let x = -1200; x <= 1200; x += 60) d += ` L${x} ${(yy + 10 * Math.sin(x / 90 + t * 2)).toFixed(1)}`; r.setAttribute('d', d + ' V800 H-1200 Z'); }); return r; };
  const lluvia = (g, a, b) => { const ls = Array.from({ length: 70 }, () => mk('path', { stroke: '#9FC8F0', 'stroke-width': 3, opacity: 0 }, g)); frame.push((t) => { const k = S(t, a, a + 0.6) * (1 - S(t, b - 0.6, b)); ls.forEach((l, i) => { const x = -1000 + (i * 137) % 2000; const u = ((t * 1.3 + i * 0.137) % 1); const y = -560 + 1000 * u; l.setAttribute('d', `M${x} ${y.toFixed(0)} l-10 34`); l.setAttribute('opacity', (0.7 * k).toFixed(2)); }); }); };
  const pajaro = (g, id, sc) => { const p = mk('g', {}, g); use(p, id, 0, 0, sc); return p; };

  // ===== 0 · gancho: una tablilla más antigua que Noé =====
  { const g = G(0, 560);
    const tb = mk('g', { transform: 'translate(-430 30)' }, g); use(tb, 'tablilla', 0, 0, 1.6);
    const co = mk('g', { transform: 'translate(430 60)' }, g); use(co, 'coraculo', 0, 0, 1.3);
    tx(g, 0, 60, '?', 160, AC);
    frame.push((t) => co.setAttribute('transform', `translate(430 ${(60 + 8 * Math.sin(t * 1.4)).toFixed(1)}) rotate(${(2 * Math.sin(t)).toFixed(2)})`));
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(15), null);
    ap(tx(g, 0, -100, 'EPISODIO 4', 44, MOR, { f: 'Mono' }), w(22), null);
    ap(tx(g, 0, 40, 'EL DILUVIO', 120, CR), w(25), null);
    const fila = ap(mk('g', { transform: 'translate(0 220)' }, g), w(22), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 3 ? AC : 'rgba(255,255,255,.18)', stroke: i === 3 ? AC : 'none', 'stroke-width': 5 }, fila));
    tx(fila, 0, 70, 'TEMPORADA 1 · GÉNESIS', 30, CR, { f: 'Mono' });
    frame.push((t) => dots[3].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · diez generaciones =====
  { const g = G(2); suelo(g);
    const fig = [];
    for (let i = 0; i < 10; i++) { const f = ap(mk('g', {}, g), w(32) + i * 0.12, null); use(f, i % 3 === 1 ? 'mujer' : 'persona', -720 + i * 160, 230, 1.1); fig.push(f); }
    ap(tx(g, -720, 270, 'ADÁN', 34, CR, { f: 'Mono' }), w(35), null);
    const noe = ap(tx(g, 720, 270, 'NOÉ', 34, AC, { f: 'Mono' }), w(54), null);
    ap(tx(g, 0, -280, '10 GENERACIONES', 70, CR), w(32), w(39));
    const vio = ap(tx(g, 0, -280, 'VIOLENCIA', 90, RO), w(44), w(50));
    const halo = ap(mk('circle', { cx: 720, cy: 120, r: 120, fill: 'url(#g-halo)' }, g), w(53), null);
    ap(tx(g, 0, -280, 'UN HOMBRE JUSTO', 80, AC), w(50), null);
    const rojo = mk('rect', { x: -1100, y: -600, width: 2200, height: 1300, fill: '#FF3A2A', opacity: 0 }, g);
    frame.push((t) => { rojo.setAttribute('opacity', (0.12 * S(t, w(42), w(44)) * (1 - S(t, w(49), w(51)))).toFixed(3)); halo.setAttribute('r', (110 + 14 * Math.sin(t * 3)).toFixed(1)); });
  }
  // ===== 3 · medidas del arca =====
  { const g = G(3, 520);
    const ar = mk('g', { transform: 'translate(0 40)' }, g); use(ar, 'arca', 0, 0, 2.0);
    const cot = (x1, y1, x2, y2, txt, tx_, ty_, a) => { const c = ap(mk('g', {}, g), a, null); traza(mk('path', { d: `M${x1} ${y1} L${x2} ${y2}`, stroke: AC, 'stroke-width': 6, fill: 'none' }, c), a, a + 0.5); mk('path', { d: `M${x1} ${y1 - 18} v36 M${x2} ${y2 - 18} v36`, stroke: AC, 'stroke-width': 6 }, c); tx(c, tx_, ty_, txt, 48, AC); };
    cot(-520, 250, 520, 250, '300 CODOS', 0, 330 - 40, w(65));
    ap(tx(g, -650, -40, '30', 60, AC), w(73), null); ap(tx(g, -650, 10, 'CODOS', 30, AC, { f: 'Mono' }), w(73), null);
    ap(traza(mk('path', { d: 'M-580 -180 V180', stroke: AC, 'stroke-width': 6, fill: 'none' }, g), w(73), w(73) + 0.5), w(73), null);
    ap(tx(g, 0, -300, 'ANCHO: 50 CODOS', 54, CR), w(69), w(76));
    ap(tx(g, 0, -300, '≈ 135 METROS', 84, AC), w(76), null);
    const campo = ap(mk('g', { transform: 'translate(0 -150)' }, g), w(85), null);
    mk('rect', { x: -400, y: -50, width: 800, height: 100, fill: '#3F8A44', stroke: '#fff', 'stroke-width': 4 }, campo); mk('path', { d: 'M0 -50 V50', stroke: '#fff', 'stroke-width': 4 }, campo); mk('circle', { r: 26, fill: 'none', stroke: '#fff', 'stroke-width': 4 }, campo); tx(campo, 0, 12, 'CAMPO DE FÚTBOL', 30, '#fff', { f: 'Mono' });
  }
  // ===== 4 · por dentro: tres pisos, ventana, puerta, betún =====
  { const g = G(4, 520);
    const caja = mk('g', { transform: 'translate(0 40)' }, g);
    const bet = ap(mk('rect', { x: -560, y: -240, width: 1120, height: 440, rx: 20, fill: 'none', stroke: '#141010', 'stroke-width': 34 }, caja), w(101), null);
    mk('rect', { x: -540, y: -220, width: 1080, height: 400, fill: '#7A5230' }, caja);
    for (let i = 0; i < 14; i++) mk('path', { d: `M-540 ${-200 + i * 28} H540`, stroke: '#6A4426', 'stroke-width': 3 }, caja);
    const pisos = ap(mk('g', {}, caja), w(88), null);
    mk('path', { d: 'M-540 -87 H540 M-540 47 H540', stroke: '#F3EEE6', 'stroke-width': 8 }, pisos);
    ['1', '2', '3'].forEach((n, i) => tx(pisos, -470, 135 - i * 134, n, 50, AC));
    const ven = ap(mk('rect', { x: -80, y: -210, width: 160, height: 50, fill: '#BFE6FF', stroke: AC, 'stroke-width': 5 }, caja), w(91), null);
    const pu = ap(mk('rect', { x: 400, y: 60, width: 100, height: 120, fill: '#2A1A0E', stroke: AC, 'stroke-width': 5 }, caja), w(94), null);
    ap(tx(g, 0, -290, '3 PISOS · VENTANA · PUERTA', 52, CR, { keep: 1 }), w(88), w(98));
    ap(tx(g, 0, -290, 'MADERA DE GOFER', 60, AC, { keep: 1 }), w(98), w(101));
    ap(tx(g, 0, -290, 'BETÚN DENTRO Y FUERA', 60, CR, { keep: 1 }), w(101), null);
    const animales = ap(mk('g', {}, caja), w(90), null); use(animales, 'oveja', -200, 165, 0.7); use(animales, 'animal', 120, 170, 0.7); use(animales, 'oveja', 200, 30, 0.6); use(animales, 'persona', -120, 30, 0.6);
  }
  // ===== 5 · gofer =====
  { const g = G(5);
    const c = ap(tarjeta(g, -360, -20, 520, 420, AC), w(115), null); tx(c, 0, -120, 'GOFER', 40, AC, { f: 'Mono' }); tx(c, 0, 40, 'גֹּפֶר', 140, AC, { f: HEB }); tx(c, 0, 150, 'GN 6:14', 36, CR, { f: 'Mono' });
    ap(tx(g, 360, -170, 'APARECE', 60, CR), w(117), null); ap(tx(g, 360, -60, '1 SOLA VEZ', 96, AC), w(118), null);
    const arb = ap(mk('g', { transform: 'translate(360 220)' }, g), w(126), null); use(arb, 'arbol', 0, 0, 1.0); tx(arb, 0, -110, '?', 110, CR);
    frame.push((t) => arb.setAttribute('transform', `translate(360 220) rotate(${(3 * Math.sin(t * 2)).toFixed(2)})`));
  }
  // ===== 6 · tevá =====
  { const g = G(6);
    const c = ap(tarjeta(g, -560, -40, 420, 380, AZ), w(135), null); tx(c, 0, -110, 'ARCA', 40, AZ, { f: 'Mono' }); tx(c, 0, 40, 'תֵּבָה', 120, AZ, { f: HEB }); tx(c, 0, 140, 'TEVÁ', 56, CR);
    const ri = ap(mk('g', {}, g), w(142), null);
    mk('path', { d: 'M-260 160 Q100 130 560 160 V260 H-260 Z', fill: 'url(#g-agua)' }, ri);
    const ce = mk('g', {}, ri); use(ce, 'cesta', 150, 140, 1.4);
    tx(ri, 150, -120, 'LA CESTA DE MOISÉS', 48, CR); tx(ri, 150, -70, 'ÉXODO 2:3', 30, AZ, { f: 'Mono' });
    ap(tx(g, 0, -300, 'NO ES UN BARCO', 72, RO), w(159), w(163));
    ap(tx(g, 0, -300, 'UNA CAJA QUE FLOTA', 72, AC), w(163), null);
    frame.push((t) => ce.setAttribute('transform', `translate(0 ${(6 * Math.sin(t * 2)).toFixed(1)})`));
  }
  // ===== 7 · ¿cuántos animales? =====
  { const g = G(7);
    ap(tx(g, 0, -320, '¿CUÁNTOS ANIMALES?', 90, AC), w(173), w(207));
    const a = ap(tarjeta(g, -380, 20, 560, 360, MOR), w(183), null); tx(a, 0, -120, 'GÉNESIS 6:19', 34, MOR, { f: 'Mono' }); use(a, 'oveja', -60, 40, 1.0); use(a, 'oveja', 70, 40, 1.0); tx(a, 0, 140, '1 PAREJA', 54, CR);
    const b = ap(tarjeta(g, 380, 20, 560, 360, MOR), w(192), null); tx(b, 0, -120, 'GÉNESIS 7:2', 34, MOR, { f: 'Mono' });
    for (let i = 0; i < 7; i++) { use(b, 'oveja', -210 + i * 70, -10 + (i % 2) * 30, 0.55); }
    tx(b, 0, 100, '7 PAREJAS · PUROS', 40, CR); tx(b, 0, 150, '1 PAREJA · IMPUROS', 34, GR);
    const tr = ap(mk('g', { transform: 'translate(0 -215)' }, g), w(207), null);
    const p1 = mk('path', { stroke: AZ, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, tr), p2 = mk('path', { stroke: AC, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, tr);
    frame.push((t) => { let d1 = 'M-600 0', d2 = 'M-600 0'; for (let x = -600; x <= 600; x += 20) { const s = 30 * Math.sin(x / 60 + t * 2); d1 += ` L${x} ${s.toFixed(1)}`; d2 += ` L${x} ${(-s).toFixed(1)}`; } p1.setAttribute('d', d1); p2.setAttribute('d', d2); });
    ap(tx(g, 0, -300, 'DOS RELATOS ENTRELAZADOS', 46, CR, { keep: 1 }), w(211), null);
  }
  // ===== 8 · la lluvia =====
  { const g = G(8);
    mk('rect', { x: -1100, y: -600, width: 2200, height: 1300, fill: '#141A22', opacity: 0.6 }, g);
    for (let i = 0; i < 5; i++) mk('path', { d: `M${-900 + i * 420} 300 L${-700 + i * 420} ${-60 - (i % 2) * 90} L${-500 + i * 420} 300 Z`, fill: '#5A4A3A' }, g);
    lluvia(g, w(216), w(237));
    agua(g, 300, w(223), w(229), -230);
    const ark = mk('g', {}, g); use(ark, 'arca', 0, 0, 0.9);
    frame.push((t) => { const yy = 300 + (-230 - 300) * C.inOut(S(t, w(223), w(229))); ark.setAttribute('transform', `translate(${(40 * Math.sin(t * 0.5)).toFixed(1)} ${(yy - 40 + 6 * Math.sin(t * 1.6)).toFixed(1)}) rotate(${(2 * Math.sin(t)).toFixed(2)})`); ark.setAttribute('opacity', S(t, w(223), w(224)).toFixed(2)); });
    const cnt = ap(tx(g, 0, -300, '', 80, AC), w(218), w(234)); frame.push((t) => { cnt.textContent = `${Math.round(40 * S(t, w(218), w(222)))} DÍAS · 40 NOCHES`; });
    ap(tx(g, 0, -300, '150 DÍAS', 96, AC), w(234), null);
  }
  // ===== 9 · los montes de Ararat =====
  { const g = G(9);
    mk('rect', { x: -800, y: -260, width: 1400, height: 520, rx: 30, fill: '#C9B184', opacity: 0.16 }, g);
    mk('ellipse', { cx: -430, cy: -170, rx: 260, ry: 70, fill: '#3A8AC8', opacity: 0.6 }, g); tx(g, -430, -160, 'MAR NEGRO', 28, CR, { f: 'Mono' });
    mk('ellipse', { cx: 420, cy: 40, rx: 70, ry: 190, fill: '#3A8AC8', opacity: 0.6 }, g); tx(g, 420, 50, 'CASPIO', 26, CR, { f: 'Mono' });
    mk('ellipse', { cx: -700, cy: 210, rx: 160, ry: 60, fill: '#3A8AC8', opacity: 0.6 }, g);
    const mts = ap(mk('g', { transform: 'translate(60 40)' }, g), w(237), null);
    [[-80, 0, 1], [40, 20, 0.8], [140, 10, 0.9]].forEach(([x, y, s]) => use(mts, 'monte', x, y, s));
    use(mts, 'arca', -40, -120, 0.25);
    ap(tx(g, 60, 170, 'LOS MONTES DE ARARAT', 46, CR), w(244), null);
    const pl = ap(tx(g, 60, 225, '(PLURAL)', 40, AC, { f: 'Mono' }), w(255), null);
    const ur = ap(mk('circle', { cx: 60, cy: 20, r: 230, fill: 'none', stroke: AC, 'stroke-width': 8, 'stroke-dasharray': '22 14' }, g), w(263), null);
    ap(tx(g, 60, -260, 'REINO DE URARTU', 64, AC), w(266), null);
    frame.push((t) => ur.setAttribute('stroke-dashoffset', (-t * 30).toFixed(1)));
  }
  // ===== 10 · el cuervo y la paloma =====
  { const g = G(10); suelo(g, 240, '#5A4A3A');
    use(g, 'monte', -560, 240, 1.6); use(g, 'arca', -560, 20, 0.6);
    const cu = pajaro(g, 'cuervo', 2.0), pa = pajaro(g, 'paloma', 2.0);
    const ol = mk('g', {}, pa); mk('path', { d: 'M30 6 q30 -6 50 4', stroke: '#4A9A4A', 'stroke-width': 5, fill: 'none' }, ol); mk('ellipse', { cx: 62, cy: 0, rx: 12, ry: 5, fill: '#5ABF5A' }, ol);
    const lbl = mk('text', { x: 300, y: -260, 'text-anchor': 'middle', class: 'wl', style: `font-size:64px;fill:${CR};font-weight:800` }, g);
    const ida = (u, x0, y0, x1, y1, vuelve) => { const k = vuelve ? Math.sin(Math.PI * u) : C.inOut(u); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - 120 * Math.sin(Math.PI * Math.min(1, u * (vuelve ? 1 : 1)))]; };
    frame.push((t) => {
      const uc = S(t, w(275), w(282)); const [cx, cy] = ida((uc * 2) % 1, -500, -10, 500, -120, true); cu.setAttribute('transform', `translate(${cx.toFixed(0)} ${cy.toFixed(0)})`); cu.setAttribute('opacity', (uc > 0 && uc < 1 ? 1 : 0).toFixed(0));
      let px = -500, py = -10, vis = 0, olv = 0;
      const v1 = S(t, w(283), w(290)), v2 = S(t, w(291), w(303)), v3 = S(t, w(304), w(309) + 0.6);
      if (v1 > 0 && v1 < 1) { [px, py] = ida(v1, -500, -10, 450, -150, true); vis = 1; }
      else if (v2 > 0 && v2 < 1) { [px, py] = ida(v2, -500, -10, 450, -150, true); vis = 1; olv = v2 > 0.5 ? 1 : 0; }
      else if (v3 > 0 && v3 < 1) { [px, py] = ida(v3, -500, -10, 1100, -300, false); vis = 1; }
      pa.setAttribute('transform', `translate(${px.toFixed(0)} ${py.toFixed(0)})`); pa.setAttribute('opacity', vis); ol.setAttribute('opacity', olv);
      lbl.textContent = t < w(282) ? 'EL CUERVO VA Y VIENE' : t < w(291) ? 'LA PALOMA VUELVE' : t < w(304) ? 'VUELVE CON OLIVO' : 'YA NO VUELVE';
      lbl.setAttribute('opacity', S(t, w(275), w(276)).toFixed(2)); });
    X.sonido(w(298), 'pop', 0.4);
  }
  // ===== 11 · la alianza y el arco =====
  { const g = G(11, 560); suelo(g, 250, '#3F6A3A');
    const cols = ['#E5252A', '#FF8A1A', '#FFC23B', '#5ABF5A', '#3A8AC8', '#7A5AB0'];
    cols.forEach((c, i) => ap(traza(mk('path', { d: `M${-700 + i * 26} 250 A ${700 - i * 26} ${560 - i * 26} 0 0 1 ${700 - i * 26} 250`, stroke: c, 'stroke-width': 26, fill: 'none', opacity: 0.85 }, g), w(316), w(325)), w(316), null));
    ap(tx(g, 0, -300, 'NUNCA MÁS UN DILUVIO', 64, CR), w(315), w(322));
    const h = ap(tarjeta(g, 0, -120, 520, 200, AC), w(331), null); tx(h, -110, 40, 'קֶשֶׁת', 96, AC, { f: HEB }); tx(h, 120, 0, 'QUÉSHET', 46, CR); tx(h, 120, 50, 'ARCO', 32, CR, { f: 'Mono' });
    const bow = ap(mk('g', { transform: 'translate(0 170)' }, g), w(336), null); mk('path', { d: 'M-160 0 Q0 -140 160 0', stroke: '#8A5A30', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round' }, bow); mk('path', { d: 'M-160 0 H160', stroke: '#F3EEE6', 'stroke-width': 3 }, bow);
    frame.push((t) => bow.setAttribute('transform', `translate(0 ${(170 - 40 * C.inOut(S(t, w(340), w(344)))).toFixed(0)}) rotate(${(180 * C.inOut(S(t, w(340), w(344)))).toFixed(1)})`));
    ap(tx(g, 0, 60, 'EL GUERRERO DEJA SU ARMA', 46, AC), w(347), null);
  }
  // ===== 12 · Gilgamesh =====
  { const g = G(12);
    const tb = ap(mk('g', { transform: 'translate(-380 0)' }, g), w(361), null); use(tb, 'tablilla', 0, 0, 2.0);
    ap(tx(g, 330, -240, '1872', 110, AC), w(363), null);
    ap(tx(g, 330, -130, 'GEORGE SMITH', 60, CR), w(368), null);
    ap(tx(g, 330, -70, 'MUSEO BRITÁNICO', 40, CR, { f: 'Mono' }), w(373), null);
    ap(tx(g, 330, 40, 'TABLILLA DE NÍNIVE', 50, AC), w(377), null);
    ap(tx(g, 330, 130, 'EPOPEYA DE GILGAMESH', 50, CR), w(384), null);
    ap(tx(g, -380, 250, 'TABLILLA XI', 36, GR, { f: 'Mono' }), w(384), null);
  }
  // ===== 13 · Utnapishtim =====
  { const g = G(13);
    const a = ap(tarjeta(g, -400, 40, 640, 460, AC), w(388), null); tx(a, 0, -200, 'UTNAPISHTIM', 50, AC); tx(a, 0, -160, 'GILGAMESH', 26, GR, { f: 'Mono' });
    ap(use(a, 'arca', 0, -40, 0.7), w(401), null); ap(use(a, 'persona', -200, 80, 0.55), w(404), null); ap(use(a, 'oveja', 170, 70, 0.5), w(410), null);
    [['paloma', 419], ['golondrina', 421], ['cuervo', 424]].forEach(([id, i], k) => { const q = ap(mk('g', { transform: `translate(${-180 + k * 180} 180)` }, a), w(i), null); use(q, id === 'golondrina' ? 'paloma' : id, 0, 0, 0.9); tx(q, 0, 60, id.toUpperCase(), 22, CR, { f: 'Mono' }); });
    const b = ap(tarjeta(g, 400, 40, 640, 460, MOR), w(415), null); tx(b, 0, -200, 'NOÉ', 50, MOR); tx(b, 0, -160, 'GÉNESIS 8', 26, GR, { f: 'Mono' }); use(b, 'arca', 0, -40, 0.7);
    [['cuervo', 0], ['paloma', 1]].forEach(([id, k]) => { const q = mk('g', { transform: `translate(${-100 + k * 200} 180)` }, b); use(q, id, 0, 0, 0.9); tx(q, 0, 60, id.toUpperCase(), 22, CR, { f: 'Mono' }); });
    ap(tx(g, 0, -232, 'DOS RELATOS, MUY PARECIDOS', 56, CR), w(415), null);
  }
  // ===== 14 · la tablilla del arca redonda =====
  { const g = G(14);
    const tb = ap(mk('g', { transform: 'translate(-450 0)' }, g), w(431), null); use(tb, 'tablilla', 0, 0, 1.5);
    ap(tx(g, -450, 250, '2014 · MUSEO BRITÁNICO', 36, CR, { f: 'Mono' }), w(427), null);
    ap(tx(g, -450, -250, '≈ 3.700 AÑOS', 70, AC), w(439), null);
    const co = ap(mk('g', { transform: 'translate(380 0)' }, g), w(446), null); use(co, 'coraculo', 0, 0, 2.0);
    ap(tx(g, 380, -250, 'REDONDA', 96, AC), w(448), null);
    frame.push((t) => co.setAttribute('transform', `translate(380 0) rotate(${(t * 6).toFixed(1)})`));
    X.sonido(w(448), 'pop', 0.5);
  }
  // ===== 15 · Woolley en Ur =====
  { const g = G(15);
    const capas = [['#7A5A3A', 'CIUDADES POSTERIORES', -230], ['#B9A27A', 'BARRO ≈ 2,5 M', -90], ['#6A4A2E', 'RESTOS MÁS ANTIGUOS', 60]];
    const hz = ap(mk('g', { transform: 'translate(-220 0)' }, g), w(458), null);
    capas.forEach(([c, n, y], i) => { mk('rect', { x: -380, y: y - 70 + (i === 1 ? 0 : 0), width: 760, height: i === 1 ? 160 : 140, fill: c }, hz); tx(hz, 0, y + 15, n, 38, i === 1 ? AC : CR); });
    const brillo = mk('rect', { x: -380, y: -160, width: 760, height: 160, fill: 'none', stroke: AC, 'stroke-width': 8, opacity: 0 }, hz);
    use(hz, 'persona', 330, 10, 0.55);
    ap(tx(g, 480, -170, 'UR · 1929', 64, AC), w(456), null);
    ap(tx(g, 480, -90, 'LEONARD WOOLLEY', 40, CR, { f: 'Mono' }), w(460), null);
    ap(tx(g, 480, 20, '«¡EL DILUVIO!»', 54, CR), w(476), w(479));
    const st = ap(mk('g', { transform: 'translate(480 30) rotate(-8)' }, g), w(486), null); mk('rect', { x: -240, y: -50, width: 480, height: 100, rx: 12, fill: 'none', stroke: RO, 'stroke-width': 8 }, st); tx(st, 0, 18, 'INUNDACIÓN LOCAL', 46, RO);
    frame.push((t) => brillo.setAttribute('opacity', (S(t, w(466), w(468)) * (0.6 + 0.4 * Math.sin(t * 4))).toFixed(2)));
    X.sonido(w(486), 'click', 0.6);
  }
  // ===== 16 · Mesopotamia =====
  { const g = G(16);
    mk('rect', { x: -820, y: -250, width: 1640, height: 520, rx: 30, fill: '#C9B184', opacity: 0.14 }, g);
    const r1 = traza(mk('path', { d: 'M-600 -220 C-400 -120 -300 0 -100 80 S 300 200 520 240', stroke: '#3A8AC8', 'stroke-width': 18, fill: 'none' }, g), w(494), w(497));
    const r2 = traza(mk('path', { d: 'M-300 -230 C-150 -140 0 -60 120 20 S 380 180 520 240', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none' }, g), w(494), w(497));
    tx(g, -520, -130, 'ÉUFRATES', 30, AZ, { f: 'Mono' }); tx(g, -120, -170, 'TIGRIS', 30, AZ, { f: 'Mono' });
    const crec = mk('ellipse', { cx: 120, cy: 120, rx: 0, ry: 0, fill: '#3A8AC8', opacity: 0.35 }, g);
    ap(tx(g, 0, -300, 'GRANDES CRECIDAS', 72, CR), w(493), null);
    ap(tx(g, 0, 250, 'MESOPOTAMIA', 54, AC), w(497), null);
    frame.push((t) => { const k = S(t, w(494), w(500)); crec.setAttribute('rx', (380 * k * (1 + 0.04 * Math.sin(t * 2))).toFixed(0)); crec.setAttribute('ry', (150 * k).toFixed(0)); });
  }
  // ===== 17 · nadie la ha encontrado =====
  { const g = G(17); suelo(g, 260, '#5A4A3A');
    use(g, 'monte', 0, 260, 1.9);
    const q = ap(tx(g, 0, -60, '?', 200, AC), w(509), null);
    ap(tx(g, 0, -300, 'NADIE LA HA ENCONTRADO', 70, CR), w(511), null);
    const luz = mk('path', { fill: '#FFF4C0', opacity: 0.12 }, g);
    frame.push((t) => { const a = Math.sin(t * 0.8) * 0.6; luz.setAttribute('d', `M-800 400 L${(-100 + 400 * a).toFixed(0)} -200 L${(100 + 400 * a).toFixed(0)} -200 Z`); q.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 2)).toFixed(1)})`); });
  }
  // ===== 18 · próximo episodio =====
  { const g = G(18);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono', keep: 1 }), w(516), null);
    ap(tx(g, -260, -170, 'LA TORRE DE BABEL', 84, AC), w(520), null);
    const to = ap(mk('g', { transform: 'translate(-420 220)' }, g), w(520), null);
    for (let i = 0; i < 6; i++) mk('rect', { x: -220 + i * 30, y: -60 - i * 50, width: 440 - i * 60, height: 52, fill: i % 2 ? '#B98A5A' : '#A87A4A', stroke: '#5A3A1E', 'stroke-width': 3 }, to);
    const sus = ap(mk('g', { transform: 'translate(260 140)' }, g), w(523) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 260, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(529), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(523) + 0.2, w(523) + 0.6)); sus.setAttribute('transform', `translate(260 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(523) + 0.3, 'click', 0.6); X.sonido(w(517), 'notificacion', 0.4);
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

  const base = K.base({ cam, color: '#FFC23B', semilla: 4403,
    claves: ['arca.', 'diluvio', 'violencia.', 'justo:', 'trescientos', 'codos', 'metros:', 'fútbol.', 'pisos,', 'ventana', 'puerta', 'gofer,', 'betún', 'gofer', 'tevá.', 'Moisés', 'flota,', 'pareja', 'parejas', 'entrelazados.', 'lluvia:', 'cuarenta', 'Ararat.', 'plural.', 'Urartu,', 'cuervo,', 'paloma,', 'olivo', 'alianza:', 'arcoíris.', 'quéshet,', 'guerra.', 'Gilgamesh.', 'Utnapishtim,', 'redonda.', 'Woolley', 'barro', 'local.', 'Mesopotamia', 'hipótesis.', 'encontrado.', 'Babel.', 'Suscríbete'],
    titular: [0, w(14) - 0.4],
    callouts: [['cBib', w(31), w(173) - 0.3], ['cHip', w(207), w(215) - 0.3], ['cBib2', w(215), w(310) - 0.3], ['cBib3', w(310), w(352) - 0.3], ['cHis', w(362), w(425) - 0.3], ['cHis2', w(425), w(449) - 0.3], ['cHis3', w(454), w(488) - 0.3], ['cHip2', w(488), w(515) - 0.3]],
    bolt: [
      { a: w(14), b: w(31) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' },
      { a: w(109), b: w(133) - 0.3, x: 1770, s: 0.62, ex: 'duda', pose: 'piensa', mudo: true },
      { a: w(247), b: w(274) - 0.4, x: 1770, s: 0.62, ex: 'sorpresa', pose: 'explica', mudo: true },
      { a: w(449), b: w(479) - 0.3, x: 200, s: 0.62, ex: 'piensa', pose: 'piensa', mudo: true },
      { a: w(515), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(523) }] });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
