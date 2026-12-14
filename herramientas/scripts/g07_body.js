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
  const SC = [0, 8, 25, 41, 54, 73, 81, 95, 109, 127, 167, 195, 212, 233, 248, 263, 281, 295, 329, 348, 368, 404, 430];
  const suelo = (g, y = 230, f = 'url(#g-tierra)') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const ciudad = (g, x, y, sc = 1, n = 6) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); for (let i = 0; i < n; i++) { const h = 50 + ((i * 37) % 4) * 22; mk('rect', { x: -n * 22 + i * 44, y: -h, width: 40, height: h, fill: '#A88050', stroke: '#4A2E16', 'stroke-width': 3 }, c); mk('rect', { x: -n * 22 + i * 44 + 14, y: -h + 14, width: 12, height: 14, fill: '#3A2414' }, c); } return c; };
  const casa = (g, x, y, sc = 1) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('rect', { x: -150, y: -200, width: 300, height: 200, fill: '#A88050', stroke: '#4A2E16', 'stroke-width': 5 }, c); mk('rect', { x: -40, y: -110, width: 80, height: 110, fill: '#3A2414' }, c); mk('rect', { x: 70, y: -160, width: 46, height: 40, fill: '#3A2414' }, c); return c; };
  const halo = (g, x, y, r = 70) => mk('circle', { cx: x, cy: y, r, fill: 'url(#g-halo)' }, g);

  // ===== 0 · gancho: la balanza =====
  { const g = G(0);
    ciudad(g, 380, 230, 1.3);
    const pie = mk('g', { transform: 'translate(-260 230)' }, g);
    mk('path', { d: 'M-12 0 V-300 M-60 0 H60', stroke: GR, 'stroke-width': 12, 'stroke-linecap': 'round' }, pie);
    const brazo = mk('g', { transform: 'translate(0 -300)' }, pie);
    mk('path', { d: 'M-220 0 H220', stroke: GR, 'stroke-width': 10, 'stroke-linecap': 'round' }, brazo);
    const plato = (x, txt, col) => { const p = mk('g', {}, brazo); mk('path', { d: `M${x} 0 L${x - 70} 110 M${x} 0 L${x + 70} 110`, stroke: GR, 'stroke-width': 3 }, p); mk('path', { d: `M${x - 90} 110 Q${x} 150 ${x + 90} 110 Z`, fill: col }, p); tx(p, x, 100, txt, 34, CR); return p; };
    plato(-220, 'JUSTOS', AC); plato(220, 'CIUDAD', RO);
    ap(tx(g, 380, -40, '¿50? ¿10?', 60, AC), w(2), null);
    frame.push((t) => brazo.setAttribute('transform', `translate(0 -300) rotate(${(8 * Math.sin(t * 1.6)).toFixed(2)})`));
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(9), null);
    ap(tx(g, 0, -100, 'EPISODIO 7', 44, MOR, { f: 'Mono' }), w(16), null);
    ap(tx(g, 0, 30, 'SODOMA Y GOMORRA', 104, CR), w(18), null);
    const fila = ap(mk('g', { transform: 'translate(0 220)' }, g), w(16), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 6 ? AC : 'rgba(255,255,255,.18)', stroke: i === 6 ? AC : 'none', 'stroke-width': 5 }, fila));
    tx(fila, 0, 70, 'TEMPORADA 1 · GÉNESIS', 30, CR, { f: 'Mono' });
    frame.push((t) => dots[6].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · recuerda: Lot en Sodoma =====
  { const g = G(2);
    mk('path', { d: 'M-900 240 L-700 -40 L-560 100 L-420 -80 L-200 240 Z', fill: '#7A6A50' }, g);
    mk('path', { d: 'M-100 240 Q400 210 900 240 V300 H-100 Z', fill: '#5A9A44' }, g);
    traza(mk('path', { d: 'M100 240 C180 140 260 100 320 -20', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none' }, g), w(33), w(35));
    ap(tx(g, 100, 290, 'LLANURA DEL JORDÁN', 30, VE, { f: 'Mono' }), w(33), null);
    const so = ap(ciudad(g, 480, 230, 1.0, 5), w(39), null); ap(tx(g, 480, 80, 'SODOMA', 54, RO), w(40), null);
    const lot = mk('g', {}, g); use(lot, 'persona', 0, 0, 1.1); ap(tx(g, -560, 290, 'LOT', 36, AZ, { f: 'Mono' }), w(26), null);
    ap(tx(g, 0, -280, 'RECUERDA', 70, CR), w(25), null);
    frame.push((t) => { const k = C.inOut(S(t, w(31), w(39))); lot.setAttribute('transform', `translate(${(-560 + 940 * k).toFixed(0)} ${(240 + 3 * Math.abs(Math.sin(t * 5)) * (k > 0 && k < 1 ? 1 : 0)).toFixed(1)})`); });
  }
  // ===== 3 · Mamré: tres visitantes =====
  { const g = G(3, 560); suelo(g, 250, '#8A7A44');
    use(g, 'arbol', -560, 250, 1.8); use(g, 'tienda', -200, 250, 1.4);
    const ab = mk('g', {}, g); use(ab, 'persona', 30, 250, 1.3);
    ap(tx(g, -560, 300, 'ENCINAS DE MAMRÉ', 30, CR, { f: 'Mono' }), w(48), null);
    const vis = [0, 1, 2].map((i) => { const v = ap(mk('g', {}, g), w(52) + i * 0.2, null); halo(v, 0, -60, 90); use(v, 'persona', 0, 0, 1.3); return v; });
    ap(tx(g, 0, -280, 'TRES VISITANTES', 76, AC), w(52), null);
    frame.push((t) => vis.forEach((v, i) => { const k = C.out(S(t, w(51) + i * 0.2, w(53) + i * 0.2)); v.setAttribute('transform', `translate(${(900 - 480 * k + i * 150).toFixed(0)} 250)`); }));
  }
  // ===== 4 · la comida =====
  { const g = G(4);
    const item = (x, a, nombre, dibujo) => { const c = ap(tarjeta(g, x, 20, 330, 360, AC), a, null); dibujo(c); tx(c, 0, 140, nombre, 40, CR); return c; };
    item(-560, w(56), 'AGUA', (c) => { mk('path', { d: 'M-90 -20 Q0 70 90 -20 Z', fill: '#8A6A44', stroke: '#4A2E16', 'stroke-width': 4 }, c); mk('ellipse', { cx: 0, cy: -20, rx: 90, ry: 16, fill: '#3A8AC8' }, c); });
    item(-190, w(60), 'PAN', (c) => { for (let i = 0; i < 3; i++) mk('ellipse', { cx: -60 + i * 60, cy: -10 - (i % 2) * 20, rx: 50, ry: 26, fill: '#D9A45A', stroke: '#8A5A20', 'stroke-width': 4 }, c); });
    item(180, w(61), 'LECHE', (c) => { mk('path', { d: 'M-50 40 Q-70 -40 -30 -70 H30 Q70 -40 50 40 Z', fill: '#C08A5A', stroke: '#4A2E16', 'stroke-width': 4 }, c); mk('ellipse', { cx: 0, cy: -70, rx: 30, ry: 8, fill: '#F3EEE6' }, c); });
    item(550, w(64), 'UN TERNERO', (c) => { use(c, 'animal', 0, 50, 1.0); });
    ap(tx(g, 0, -280, 'HOSPITALIDAD', 76, AC), w(54), null);
  }
  // ===== 5 · dentro de un año: un hijo =====
  { const g = G(5);
    const cal = ap(mk('g', { transform: 'translate(-360 30)' }, g), w(73), null); const meses = [];
    for (let i = 0; i < 12; i++) { const r = mk('rect', { x: -260 + (i % 4) * 130, y: -170 + Math.floor(i / 4) * 120, width: 110, height: 100, rx: 14, fill: 'rgba(255,255,255,.08)', stroke: GR, 'stroke-width': 3 }, cal); meses.push(r); }
    tx(cal, 0, 250, '1 AÑO', 50, CR);
    const be = ap(mk('g', { transform: 'translate(360 60)' }, g), w(80), null); halo(be, 0, -40, 160); use(be, 'bebe', 0, 0, 2.2);
    ap(tx(g, 360, 240, 'UN HIJO', 60, AC), w(80), null);
    ap(tx(g, 0, -280, 'DENTRO DE UN AÑO', 76, CR), w(73), null);
    frame.push((t) => { const k = S(t, w(73), w(77)) * 12; meses.forEach((m, i) => m.setAttribute('fill', k > i ? 'rgba(255,194,59,.55)' : 'rgba(255,255,255,.08)')); });
  }
  // ===== 6 · Sara se ríe =====
  { const g = G(6, 560); suelo(g, 250, '#8A7A44');
    use(g, 'tienda', -100, 250, 2.2);
    const sa = mk('g', {}, g); use(sa, 'mujer', -420, 250, 1.4);
    ap(tx(g, -420, 300, 'SARA · 90 AÑOS', 34, CR, { f: 'Mono' }), w(84), null);
    const ja = [0, 1, 2].map((i) => ap(tx(g, -500 + i * 110, -40 - i * 50, 'JA', 56 + i * 8, AC), w(94) + i * 0.18, null));
    const vis = mk('g', {}, g); for (let i = 0; i < 3; i++) { halo(vis, 180 + i * 140, 190, 70); use(vis, 'persona', 180 + i * 140, 250, 1.2); }
    ap(tx(g, 0, -280, 'DETRÁS DE LA TIENDA…', 70, CR), w(86), null);
    frame.push((t) => { const k = S(t, w(94), w(95) + 0.5); sa.setAttribute('transform', `translate(0 ${(-10 * Math.abs(Math.sin(t * 14)) * k).toFixed(1)})`); ja.forEach((j, i) => j.setAttribute('transform', `translate(0 ${(-8 * Math.sin(t * 6 + i)).toFixed(1)})`)); });
  }
  // ===== 7 · Isaac = «se ríe» =====
  { const g = G(7);
    const c = ap(tarjeta(g, 0, 10, 820, 420, AC), w(100), null);
    tx(c, 0, -110, 'ISAAC', 84, AC); tx(c, 0, 30, 'יִצְחָק', 110, CR, { f: HEB });
    const sig = ap(mk('g', {}, c), w(105), null); tx(sig, 0, 150, '«ÉL SE RÍE»', 52, CR);
    ap(tx(g, 0, -280, 'EL NOMBRE DEL NIÑO', 64, CR), w(95), null);
    X.sonido(w(101), 'pop', 0.4);
  }
  // ===== 8 · el juicio y la negociación =====
  { const g = G(8, 560);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#1A1020', opacity: 0.45 }, g);
    suelo(g, 250, '#6A6040');
    ciudad(g, 200, 250, 1.0, 5); ciudad(g, 560, 250, 0.9, 4);
    ap(tx(g, 200, 300, 'SODOMA', 32, RO, { f: 'Mono' }), w(118), null); ap(tx(g, 560, 300, 'GOMORRA', 32, RO, { f: 'Mono' }), w(120), null);
    const ab = mk('g', {}, g); use(ab, 'persona', -500, 250, 1.4);
    const bu = ap(mk('g', { transform: 'translate(-500 -20)' }, g), w(126), null); mk('path', { d: 'M-170 -50 H170 Q190 -50 190 -30 V30 Q190 50 170 50 H30 L10 80 L0 50 H-170 Q-190 50 -190 30 V-30 Q-190 -50 -170 -50 Z', fill: 'rgba(255,255,255,.12)', stroke: CR, 'stroke-width': 3 }, bu); tx(bu, 0, 14, 'NEGOCIA', 46, AC);
    ap(tx(g, 0, -280, 'VA A JUZGAR', 80, CR), w(116), null);
  }
  // ===== 9 · ¿y si hay 50? … ¿10? =====
  { const g = G(9);
    ap(tx(g, 0, -280, '«¿DESTRUIRÁS AL JUSTO?»', 70, CR), w(127), w(133));
    ap(tx(g, 0, -280, '¿Y SI HAY…?', 80, CR), w(133), w(150));
    ap(tx(g, 0, -280, '«POR DIEZ NO LA DESTRUIRÉ»', 64, AC), w(157), w(163));
    ap(tx(g, 0, -280, 'PERO NO LOS HAY', 80, RO), w(163), null);
    const num = ap(tx(g, -100, 110, '', 300, AC), w(136), null); ap(tx(g, -100, 200, 'JUSTOS', 50, CR), w(137), null);
    const pasos = [[136, 50], [145, 45], [146, 40], [147, 30], [148, 20], [149, 10]];
    const hist = mk('g', {}, g); pasos.forEach(([i, n], k) => ap(tx(hist, 380, -120 + k * 62, String(n), 48, k === 5 ? AC : GR), w(i), null));
    const tach = ap(mk('path', { d: 'M-300 30 L100 150', stroke: RO, 'stroke-width': 18, 'stroke-linecap': 'round' }, g), w(165), null);
    frame.push((t) => { let n = 50; pasos.forEach(([i, v]) => { if (t >= w(i)) n = v; }); num.textContent = n; });
    pasos.forEach(([i]) => X.sonido(w(i), 'click', 0.35));
  }
  // ===== 10 · los visitantes en casa de Lot =====
  { const g = G(10, 560); suelo(g, 250, '#B49A6A');
    ciudad(g, -560, 250, 0.9, 4); ciudad(g, 600, 250, 0.8, 3);
    casa(g, 0, 250, 1.3);
    const lot = mk('g', {}, g); use(lot, 'persona', -120, 250, 1.1);
    const vis = [0, 1].map((i) => { const v = ap(mk('g', {}, g), w(167), w(180) + 0.4); halo(v, 0, -60, 80); use(v, 'persona', 0, 0, 1.1); return v; });
    const turba = []; for (let i = 0; i < 12; i++) { const p = ap(mk('g', {}, g), w(182) + i * 0.08, null); use(p, 'persona', 0, 0, 0.9); turba.push(p); }
    ap(tx(g, 0, -280, 'LOT LOS ACOGE', 72, CR), w(175), w(181));
    ap(tx(g, 0, -280, 'RODEAN LA CASA', 72, RO), w(186), null);
    frame.push((t) => { vis.forEach((v, i) => { const k = C.inOut(S(t, w(170), w(180))); v.setAttribute('transform', `translate(${(700 + i * 120 - (700 + i * 120 - 0) * k).toFixed(0)} 250)`); });
      turba.forEach((p, i) => { const lado = i % 2 ? 1 : -1, k = C.out(S(t, w(182) + i * 0.08, w(188))); const x = lado * (900 - (520 - (i % 6) * 40) * k); p.setAttribute('transform', `translate(${x.toFixed(0)} ${(250 + 2 * Math.sin(t * 8 + i)).toFixed(1)})`); }); });
  }
  // ===== 11 · ciegan a la multitud =====
  { const g = G(11, 560); suelo(g, 250, '#B49A6A');
    casa(g, 0, 250, 1.3);
    const turba = []; for (let i = 0; i < 10; i++) { const p = mk('g', {}, g); use(p, 'persona', (i % 2 ? 1 : -1) * (380 + (i >> 1) * 70), 250, 0.9); turba.push(p); }
    const fl = mk('circle', { cx: 0, cy: 80, r: 10, fill: '#FFF8D8', opacity: 0 }, g);
    ap(tx(g, 0, -280, 'LOS CIEGAN', 80, AC), w(197), w(205));
    ap(tx(g, 0, -280, '«SAL DE AQUÍ»', 80, CR), w(206), null);
    frame.push((t) => { const k = S(t, w(197), w(197) + 0.4), o = Math.sin(Math.PI * k); fl.setAttribute('r', (10 + 1300 * k).toFixed(0)); fl.setAttribute('opacity', (0.9 * o).toFixed(2)); const d = S(t, w(198), w(201)); turba.forEach((p, i) => p.setAttribute('transform', `translate(${(12 * d * Math.sin(t * 3 + i * 2)).toFixed(1)} 0) rotate(${(6 * d * Math.sin(t * 2.4 + i)).toFixed(1)} ${(i % 2 ? 1 : -1) * (380 + (i >> 1) * 70)} 250)`)); });
    X.sonido(w(197), 'swoosh', 0.5);
  }
  // ===== 12 · al amanecer: la huida =====
  { const g = G(12, 560);
    const sol = mk('circle', { cx: 600, cy: 260, r: 120, fill: 'url(#g-sol)' }, g);
    suelo(g, 250, '#8A6A44');
    mk('path', { d: 'M-940 250 L-720 -60 L-580 80 L-420 250 Z', fill: '#6A5A44' }, g); ap(tx(g, -680, 300, 'MONTE', 32, CR, { f: 'Mono' }), w(228), null);
    ciudad(g, 640, 250, 0.9, 4);
    const fam = mk('g', {}, g); halo(fam, -80, -60, 90); use(fam, 'persona', -80, 0, 1.0); use(fam, 'persona', 0, 0, 1.1); use(fam, 'mujer', 70, 0, 1.05); use(fam, 'mujer', 140, 0, 0.85); use(fam, 'mujer', 200, 0, 0.82);
    ap(tx(g, 0, -280, 'AL AMANECER', 72, AC), w(212), w(226));
    ap(tx(g, 0, -280, '«NO MIRÉIS ATRÁS»', 72, RO), w(229), null);
    frame.push((t) => { sol.setAttribute('cy', (260 - 300 * C.out(S(t, w(212), w(220)))).toFixed(0)); const k = C.inOut(S(t, w(214), w(232))); fam.setAttribute('transform', `translate(${(380 - 760 * k).toFixed(0)} ${(250 + 3 * Math.abs(Math.sin(t * 5)) * (k > 0 && k < 1 ? 1 : 0)).toFixed(1)})`); });
  }
  // ===== 13 · fuego y azufre =====
  { const g = G(13, 560);
    const cielo = mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#3A1208', opacity: 0 }, g);
    suelo(g, 250, '#5A4030');
    const cs = [ciudad(g, -260, 250, 1.1, 5), ciudad(g, 300, 250, 1.0, 5)];
    const bolas = Array.from({ length: 14 }, (_, i) => mk('circle', { r: 12 + (i % 3) * 5, fill: '#FF8A2A', opacity: 0 }, g));
    const fu = mk('path', { fill: 'url(#g-fuego)', opacity: 0 }, g);
    ap(tx(g, 0, -280, 'FUEGO Y AZUFRE', 84, '#FF8A2A'), w(234), null);
    ap(tx(g, 0, 320, 'DESTRUIDAS', 50, RO), w(247), null);
    frame.push((t) => { const k = S(t, w(233), w(236)); cielo.setAttribute('opacity', (0.7 * k).toFixed(2));
      bolas.forEach((b, i) => { const ph = ((t - w(234)) * 0.9 + i * 0.137) % 1; const on = t > w(234); b.setAttribute('cx', (-700 + i * 105 + ph * 160).toFixed(0)); b.setAttribute('cy', (-620 + ph * 880).toFixed(0)); b.setAttribute('opacity', on ? 0.9 : 0); });
      let d = 'M-560 250'; for (let x = -560; x <= 560; x += 20) d += ` L${x} ${(170 - 70 * S(t, w(240), w(247)) - 40 * Math.abs(Math.sin(x / 25 + t * 7))).toFixed(0)}`; fu.setAttribute('d', d + ' L560 250 Z'); fu.setAttribute('opacity', (0.9 * S(t, w(239), w(242))).toFixed(2));
      cs.forEach((c, i) => c.setAttribute('opacity', (1 - 0.7 * S(t, w(245), w(247))).toFixed(2))); });
    X.sonido(w(234), 'whoosh', 0.6);
  }
  // ===== 14 · la mujer de Lot =====
  { const g = G(14, 560); suelo(g, 250, '#8A6A44');
    const fu = mk('path', { fill: 'url(#g-fuego)', opacity: 0.6 }, g);
    const fam = mk('g', {}, g); use(fam, 'persona', -560, 250, 1.1); use(fam, 'mujer', -470, 250, 0.85); use(fam, 'mujer', -410, 250, 0.82);
    const mu = mk('g', {}, g); use(mu, 'mujer', 0, 0, 1.4);
    const col = mk('g', { opacity: 0 }, g); mk('path', { d: 'M-34 0 Q-44 -90 -26 -150 Q-30 -190 0 -200 Q30 -190 26 -150 Q44 -90 34 0 Z', fill: '#EDEAE2', stroke: '#B8B0A4', 'stroke-width': 4 }, col);
    for (let i = 0; i < 20; i++) mk('circle', { cx: -30 + (i * 37) % 60, cy: -10 - ((i * 53) % 190), r: 3, fill: '#FFFFFF' }, col);
    ap(tx(g, 0, -280, 'MIRA ATRÁS…', 80, CR), w(253), w(257));
    ap(tx(g, 0, -280, 'UNA COLUMNA DE SAL', 76, CR), w(258), null);
    frame.push((t) => { let d = 'M500 250'; for (let x = 500; x <= 1000; x += 20) d += ` L${x} ${(140 - 50 * Math.abs(Math.sin(x / 25 + t * 6))).toFixed(0)}`; fu.setAttribute('d', d + ' L1000 250 Z');
      const k = S(t, w(257), w(262)); mu.setAttribute('transform', `translate(0 250) scale(${t > w(253) ? -1 : 1} 1)`); mu.setAttribute('opacity', (1 - k).toFixed(2)); col.setAttribute('opacity', k.toFixed(2)); col.setAttribute('transform', `translate(0 250) scale(${(1.4 * (0.9 + 0.1 * k)).toFixed(3)})`); });
    X.sonido(w(257), 'swoosh', 0.4);
  }
  // ===== 15 · humo como de horno =====
  { const g = G(15, 560);
    mk('path', { d: 'M-1100 250 L-760 20 L-420 250 Z', fill: '#6A5A44' }, g);
    suelo(g, 250, '#4A3A2A');
    const ab = mk('g', {}, g); use(ab, 'persona', -760, 20, 1.1);
    const hu = Array.from({ length: 12 }, (_, i) => mk('circle', { r: 40, fill: '#5A5A5A', opacity: 0 }, g));
    ap(tx(g, 0, -280, 'A LA MAÑANA SIGUIENTE', 64, CR), w(263), w(274));
    ap(tx(g, 0, -280, 'HUMO, COMO DE UN HORNO', 64, GR), w(275), null);
    frame.push((t) => hu.forEach((h, i) => { const ph = ((t * 0.18) + i / 12) % 1; const on = S(t, w(273), w(276)); h.setAttribute('cx', (200 + 120 * Math.sin(i * 1.7) + ph * 140).toFixed(0)); h.setAttribute('cy', (240 - ph * 760).toFixed(0)); h.setAttribute('r', (40 + ph * 140).toFixed(0)); h.setAttribute('opacity', (on * 0.55 * (1 - ph)).toFixed(2)); }));
  }
  // ===== 16 · ¿dónde estaban? =====
  { const g = G(16);
    mk('rect', { x: -700, y: -240, width: 1400, height: 520, rx: 30, fill: '#C9B184', opacity: 0.14 }, g);
    mk('path', { d: 'M-60 -230 Q-110 -80 -70 60 Q-40 170 -90 270 L60 270 Q110 170 70 40 Q50 -80 60 -230 Z', fill: '#3A8AC8', opacity: 0.7 }, g);
    traza(mk('path', { d: 'M-20 -330 C-40 -290 0 -260 -20 -230', stroke: '#3A8AC8', 'stroke-width': 10, fill: 'none' }, g), w(281), w(284));
    ap(tx(g, 0, 40, 'MAR MUERTO', 34, CR, { f: 'Mono' }), w(301), null);
    const qs = [[-320, -100], [300, -60], [-260, 180], [280, 190]].map(([x, y], i) => ap(tx(g, x, y, '?', 110, AC), w(288) + i * 0.2, null));
    ap(tx(g, 0, -280, '¿DÓNDE ESTABAN?', 80, CR), w(286), null);
    frame.push((t) => qs.forEach((q, i) => q.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 2 + i)).toFixed(1)})`)));
  }
  // ===== 17 · el lugar más bajo, 10 veces más salado =====
  { const g = G(17);
    const reg = mk('g', { transform: 'translate(-380 0)' }, g);
    mk('path', { d: 'M-260 -150 H260', stroke: AZ, 'stroke-width': 5, 'stroke-dasharray': '18 12' }, reg); tx(reg, 200, -170, 'NIVEL DEL MAR', 28, AZ, { f: 'Mono' });
    const bar = mk('rect', { x: -60, y: -150, width: 120, height: 0, fill: '#3A8AC8' }, reg);
    const cnt = ap(tx(reg, 200, 120, '', 70, AC), w(313), null);
    const sal = mk('g', { transform: 'translate(460 0)' }, g);
    const b1 = mk('rect', { x: -170, y: 180, width: 110, height: 0, fill: AZ }, sal); tx(sal, -115, 240, 'OCÉANO', 28, CR, { f: 'Mono' });
    const b2 = mk('rect', { x: 50, y: 180, width: 110, height: 0, fill: CR }, sal); tx(sal, 105, 240, 'MAR MUERTO', 28, CR, { f: 'Mono' });
    const x10 = ap(tx(sal, 105, -220, '× 10', 70, AC), w(323), null);
    ap(tx(g, -80, -280, 'EL LUGAR MÁS BAJO DE LA TIERRA', 48, CR), w(303), null);
    frame.push((t) => { const k = C.out(S(t, w(310), w(314))); bar.setAttribute('height', (300 * k).toFixed(0)); cnt.textContent = '−' + Math.round(430 * k) + ' M'; const k2 = C.out(S(t, w(321), w(325))); b1.setAttribute('height', (36 * k2).toFixed(0)); b1.setAttribute('y', (180 - 36 * k2).toFixed(0)); b2.setAttribute('height', (360 * k2).toFixed(0)); b2.setAttribute('y', (180 - 360 * k2).toFixed(0)); });
  }
  // ===== 18 · monte Sodoma =====
  { const g = G(18);
    mk('path', { d: 'M-1100 260 H1100 V600 H-1100 Z', fill: '#3A8AC8', opacity: 0.6 }, g);
    const mo = mk('path', { d: 'M-640 260 L-520 40 L-380 90 L-200 0 L0 70 L200 -10 L380 80 L560 30 L660 260 Z', fill: '#E6E0D2', stroke: '#B8B0A4', 'stroke-width': 4 }, g);
    for (let i = 0; i < 14; i++) mk('path', { d: `M${-560 + i * 85} ${120 + (i % 3) * 30} l20 60`, stroke: '#C9C2B2', 'stroke-width': 4 }, g);
    const re = ap(mk('g', { transform: 'translate(0 285)' }, g), w(343), null); traza(mk('path', { d: 'M-640 0 H660 M-640 -20 V20 M660 -20 V20', stroke: AC, 'stroke-width': 6, fill: 'none' }, re), w(343), w(346)); ap(tx(g, 0, -110, '≈ 11 KM DE LARGO', 60, AC), w(344), null);
    ap(tx(g, 0, -280, 'MONTE SODOMA', 80, CR), w(334), w(337));
    ap(tx(g, 0, -280, 'CASI TODO SAL', 80, AC), w(338), null);
  }
  // ===== 19 · la lluvia esculpe columnas =====
  { const g = G(19, 560); suelo(g, 250, '#D8D0C0');
    const gotas = Array.from({ length: 30 }, (_, i) => mk('path', { d: 'M0 0 l-6 22', stroke: AZ, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, g));
    const cols = [-420, -150, 150, 420].map((x, i) => { const c = mk('path', { fill: '#EDEAE2', stroke: '#B8B0A4', 'stroke-width': 4 }, g); return [c, x, i]; });
    const et = ap(mk('g', { transform: 'translate(150 -80)' }, g), w(364), null); mk('path', { d: 'M0 30 V90', stroke: AC, 'stroke-width': 5 }, et); tx(et, 0, 10, '«LA MUJER DE LOT»', 44, AC);
    ap(tx(g, 0, -280, 'LA LLUVIA LA ESCULPE', 70, CR), w(348), null);
    frame.push((t) => { const on = 1 - S(t, w(357), w(358) + 0.5);
      gotas.forEach((d, i) => { const ph = ((t * 1.3) + i * 0.071) % 1; d.setAttribute('transform', `translate(${(-700 + (i * 47) % 1400).toFixed(0)} ${(-560 + ph * 800).toFixed(0)})`); d.setAttribute('opacity', (0.7 * on).toFixed(2)); });
      const k = C.inOut(S(t, w(352), w(356)));
      cols.forEach(([c, x, i]) => { const h = 220 + (i % 2) * 60, wd = 110 - 60 * k * (i === 2 ? 1.1 : 1); const cin = 30 * k; c.setAttribute('d', `M${x - 110} 250 Q${x - wd + cin} ${250 - h * 0.5} ${x - wd * 0.6} ${250 - h} Q${x} ${250 - h - 40} ${x + wd * 0.6} ${250 - h} Q${x + wd - cin} ${250 - h * 0.5} ${x + 110} 250 Z`); }); });
  }
  // ===== 20 · Tall el-Hammam y la explosión =====
  { const g = G(20, 560); suelo(g, 250, '#8A6A44');
    const ci = ciudad(g, 0, 250, 1.4, 6);
    ap(tx(g, 0, 20, 'TALL EL-HAMMAM', 40, CR, { f: 'Mono' }), w(381), null);
    ap(tx(g, -560, -60, '2021', 70, AC), w(369), null);
    ap(tx(g, 560, -60, '≈ 1650 A. C.', 56, AC), w(387), null);
    const met = mk('g', { opacity: 0 }, g); mk('circle', { r: 26, fill: '#FFD27A' }, met); mk('path', { d: 'M0 0 L-180 -120', stroke: '#FFB24A', 'stroke-width': 18, 'stroke-linecap': 'round', opacity: 0.6 }, met);
    const fl = mk('circle', { cx: 0, cy: -260, r: 10, fill: '#FFF2C8', opacity: 0 }, g);
    ap(tx(g, 0, -280, 'UNA EXPLOSIÓN EN EL AIRE', 66, CR), w(395), null);
    ap(tx(g, 0, -280, 'UN ESTUDIO PROPUSO…', 66, CR), w(372), w(394));
    frame.push((t) => { const k = S(t, w(395) - 0.8, w(395)); met.setAttribute('opacity', (k > 0 && k < 1) ? 1 : 0); met.setAttribute('transform', `translate(${(700 - 700 * k).toFixed(0)} ${(-560 + 300 * k).toFixed(0)})`); const f = S(t, w(395), w(395) + 0.8); fl.setAttribute('r', (10 + 700 * f).toFixed(0)); fl.setAttribute('opacity', (0.9 * Math.sin(Math.PI * f)).toFixed(2)); ci.setAttribute('opacity', (1 - 0.6 * S(t, w(395) + 0.3, w(398))).toFixed(2)); });
    X.sonido(w(395), 'whoosh', 0.6);
  }
  // ===== 21 · muy discutido: hipótesis =====
  { const g = G(21);
    const doc = ap(tarjeta(g, -360, 70, 400, 420, GR), w(405), null); for (let i = 0; i < 7; i++) mk('rect', { x: -150, y: -160 + i * 46, width: 300 - (i % 3) * 50, height: 14, rx: 7, fill: GR, opacity: 0.6 }, doc); tx(doc, 0, -220 + 0, '', 20, CR);
    const sello = ap(mk('g', { transform: 'translate(-360 100) rotate(-14)' }, g), w(412), null); mk('rect', { x: -190, y: -50, width: 380, height: 100, rx: 12, fill: 'none', stroke: RO, 'stroke-width': 8 }, sello); tx(sello, 0, 20, 'CORREGIDO', 58, RO);
    const ex = ap(mk('g', {}, g), w(416), null); [0, 1, 2].forEach((i) => { use(ex, 'persona', 200 + i * 140, 180, 1.0); tx(ex, 200 + i * 140, -20, '?', 70, AC); });
    ap(tx(g, 0, -280, 'MUY DISCUTIDO', 80, CR), w(408), w(425));
    ap(tx(g, 0, -280, 'HIPÓTESIS, NO PRUEBA', 76, VE), w(426), null);
  }
  // ===== 22 · próximo episodio =====
  { const g = G(22);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono', keep: 1 }), w(431), null);
    ap(tx(g, -260, -190, 'EL SACRIFICIO QUE NO FUE', 66, AC), w(437), null);
    const es = ap(mk('g', { transform: 'translate(-420 230)' }, g), w(434), null); use(es, 'monte', 0, 0, 1.2); use(es, 'altar', 0, -80, 0.9);
    const sus = ap(mk('g', { transform: 'translate(200 140)' }, g), w(442) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 200, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(448), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(442) + 0.2, w(442) + 0.6)); sus.setAttribute('transform', `translate(200 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(442) + 0.3, 'click', 0.6); X.sonido(w(431), 'notificacion', 0.4);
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

  const BOLT = [{ a: w(8), b: w(25) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' }]; const EXS = ['contento', 'picaro', 'piensa', 'sorpresa', 'duda'], POS = ['explica', 'senala', 'explica', 'piensa'];
  { const fin0 = w(430); for (let i = 2, k = 0; i < SC.length; i += 2, k++) { const a = w(SC[i]); if (a >= fin0 - 1.5) break; const j = i + 2; let b = j < SC.length ? w(SC[j]) - 0.3 : fin0 - 0.3; b = Math.min(b, fin0 - 0.3); BOLT.push({ a, b, x: 1770, s: 0.62, ex: EXS[k % 5], pose: POS[k % 4] }); } }
  BOLT.push({ a: w(430), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(442) });
  const base = K.base({ cam, color: '#FFC23B', semilla: 7707,
    claves: ['ciudad.', 'Sodoma,', 'Jordán', 'Mamré,', 'visitantes.', 'ternero.', 'hijo.', 'ríe.', 'Isaac,', 'juzgar', 'negocia.', 'cincuenta', 'Diez?', 'destruiré.', 'casa.', 'rodean', 'ciegan', 'familia.', 'amanecer,', 'atrás.', 'fuego', 'azufre', 'columna', 'humo,', 'Muerto,', 'cuatrocientos', 'salado', 'sal,', 'kilómetros', 'columnas', 'veintiuno,', 'explosión', 'meteorito.', 'discutido:', 'hipótesis,', 'Isaac', 'Suscríbete'],
    titular: [0, w(8) - 0.4],
    callouts: [['cBib', w(25), w(41) - 0.3], ['cBib2', w(41), w(109) - 0.3], ['cBib3', w(109), w(167) - 0.3], ['cBib4', w(167), w(281) - 0.3], ['cHis', w(295), w(329) - 0.3], ['cArq', w(329), w(368) - 0.3], ['cHip', w(368), w(430) - 0.3]],
    bolt: BOLT });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
