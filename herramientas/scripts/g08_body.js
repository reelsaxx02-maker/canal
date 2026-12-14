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
  const SC = [0, 15, 31, 46, 68, 88, 107, 128, 159, 171, 183, 196, 223, 241, 262, 277, 292, 317, 343, 366, 391, 416, 431, 436];
  const suelo = (g, y = 230, f = 'url(#g-tierra)') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const halo = (g, x, y, r = 70) => mk('circle', { cx: x, cy: y, r, fill: 'url(#g-halo)' }, g);
  const bocadillo = (g, x, y, txt, size = 40, col = CR, wd = 520) => { const b = mk('g', { transform: `translate(${x} ${y})` }, g); mk('path', { d: `M${-wd / 2} -55 H${wd / 2} Q${wd / 2 + 20} -55 ${wd / 2 + 20} -35 V35 Q${wd / 2 + 20} 55 ${wd / 2} 55 H30 L10 85 L0 55 H${-wd / 2} Q${-wd / 2 - 20} 55 ${-wd / 2 - 20} 35 V-35 Q${-wd / 2 - 20} -55 ${-wd / 2} -55 Z`, fill: 'rgba(255,255,255,.12)', stroke: col, 'stroke-width': 3 }, b); tx(b, 0, 14, txt, size, col); return b; };
  const lena = (g, x, y, sc = 1) => { const l = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); for (let i = 0; i < 5; i++) mk('rect', { x: -60, y: -12 - i * 14, width: 120, height: 14, rx: 7, fill: i % 2 ? '#8A5A30' : '#A06A3A', stroke: '#4A2E16', 'stroke-width': 2, transform: `rotate(${(i % 2 ? 4 : -4)})` }, l); return l; };
  const carnero = (g, x, y, sc = 1) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); use(c, 'oveja', 0, 0, 1.4); [[-1, 0], [1, 0]].forEach(([s]) => mk('path', { d: `M${-42 + s * 6} -58 q${-18 * s} -20 ${-4 * s} -32 q${16 * s} -6 ${14 * s} 14`, stroke: '#D8C8A0', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, c)); return c; };
  const monte = (g, x, y, sc = 1, col = '#6A5A44') => mk('path', { d: `M${x - 420 * sc} ${y} L${x - 60 * sc} ${y - 360 * sc} L${x + 40 * sc} ${y - 320 * sc} L${x + 420 * sc} ${y} Z`, fill: col }, g);

  // ===== 0 · gancho: padre e hijo hacia el monte =====
  { const g = G(0, 560);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#2A1420', opacity: 0.4 }, g);
    monte(g, 420, 250, 1.3); suelo(g, 250, '#5A4A34');
    const par = mk('g', {}, g); use(par, 'persona', 0, 0, 1.3); use(par, 'persona', 90, 0, 0.9); lena(par, 90, -112, 0.5);
    frame.push((t) => par.setAttribute('transform', `translate(${(-560 + 70 * t).toFixed(0)} ${(250 + 3 * Math.abs(Math.sin(t * 4))).toFixed(1)})`));
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(16), null);
    ap(tx(g, 0, -100, 'EPISODIO 8', 44, MOR, { f: 'Mono' }), w(23), null);
    ap(tx(g, 0, 30, 'ISAAC', 120, CR), w(25), null);
    ap(tx(g, 0, 110, 'EL SACRIFICIO QUE NO FUE', 46, AC), w(27), null);
    const fila = ap(mk('g', { transform: 'translate(0 230)' }, g), w(23), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 7 ? AC : 'rgba(255,255,255,.18)', stroke: i === 7 ? AC : 'none', 'stroke-width': 5 }, fila));
    frame.push((t) => dots[7].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · la promesa se cumple =====
  { const g = G(2, 560); suelo(g, 250, '#8A7A44');
    use(g, 'tienda', -560, 250, 1.3);
    const sa = mk('g', {}, g); use(sa, 'mujer', -180, 250, 1.4);
    const ab = mk('g', {}, g); use(ab, 'persona', 260, 250, 1.4);
    const be = ap(mk('g', { transform: 'translate(-80 150)' }, g), w(41), null); halo(be, 0, -20, 120); use(be, 'bebe', 0, 0, 1.6);
    ap(tx(g, -180, -60, '90', 90, CR), w(37), null); ap(tx(g, 260, -60, '100', 90, AC), w(45), null);
    ap(tx(g, -80, 300, 'ISAAC', 40, AC), w(41), null);
    ap(tx(g, 0, -280, 'LA PROMESA SE CUMPLE', 72, AC), w(32), null);
  }
  // ===== 3 · tensión en la casa =====
  { const g = G(3, 560); suelo(g, 250, '#8A7A44');
    const sa = mk('g', {}, g); use(sa, 'mujer', -420, 250, 1.4); tx(g, -420, 300, 'SARA', 32, CR, { f: 'Mono' });
    const ag = ap(mk('g', {}, g), w(59), null); use(ag, 'mujer', 280, 250, 1.4); ap(tx(g, 280, 300, 'AGAR', 32, AZ, { f: 'Mono' }), w(59), null);
    const is = ap(mk('g', {}, g), w(55), null); use(is, 'persona', 420, 250, 0.95); ap(tx(g, 440, 300, 'ISMAEL', 32, AZ, { f: 'Mono' }), w(55), null);
    const ray = ap(mk('path', { d: 'M-260 40 L-170 0 L-80 50 L10 0 L100 50', stroke: RO, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, g), w(51), null);
    ap(tx(g, 0, -280, 'TENSIÓN', 84, RO), w(50), w(62));
    ap(tx(g, 0, -280, '«ÉCHALOS»', 84, CR), w(62), null);
    frame.push((t) => ray.setAttribute('transform', `translate(0 ${(6 * Math.sin(t * 9)).toFixed(1)})`));
  }
  // ===== 4 · al desierto de Beerseba =====
  { const g = G(4, 560); suelo(g, 250, '#D0A86A');
    const it = ap(mk('g', { transform: 'translate(-520 60)' }, g), w(71), null); for (let i = 0; i < 2; i++) mk('ellipse', { cx: -40 + i * 60, cy: 0, rx: 46, ry: 22, fill: '#D9A45A', stroke: '#8A5A20', 'stroke-width': 3 }, it);
    const od = ap(mk('g', { transform: 'translate(-340 60)' }, g), w(74), null); mk('path', { d: 'M-40 -50 Q-70 20 -30 50 Q0 64 30 50 Q70 20 40 -50 Q20 -70 0 -60 Q-20 -70 -40 -50 Z', fill: '#8A5A30', stroke: '#4A2E16', 'stroke-width': 3 }, od); tx(od, 0, 100, 'ODRE', 28, CR, { f: 'Mono' });
    const par = mk('g', {}, g); use(par, 'mujer', 0, 0, 1.2); use(par, 'persona', 80, 0, 0.85);
    ap(tx(g, 0, -280, 'DESIERTO DE BEERSEBA', 72, AC), w(85), null);
    frame.push((t) => { const k = C.inOut(S(t, w(77), w(88))); par.setAttribute('transform', `translate(${(-60 + 640 * k).toFixed(0)} ${(250 + 3 * Math.abs(Math.sin(t * 4)) * (k > 0 && k < 1 ? 1 : 0)).toFixed(1)})`); });
  }
  // ===== 5 · se acaba el agua =====
  { const g = G(5, 560); suelo(g, 250, '#D0A86A');
    const od = mk('g', { transform: 'translate(-560 20)' }, g); mk('rect', { x: -50, y: -160, width: 100, height: 200, rx: 30, fill: 'none', stroke: CR, 'stroke-width': 5 }, od); const ag = mk('rect', { x: -44, y: -154, width: 88, height: 188, rx: 24, fill: '#3A8AC8' }, od); tx(od, 0, 90, 'AGUA', 30, CR, { f: 'Mono' });
    const ar = ap(mk('g', {}, g), w(97), null); use(ar, 'planta', 80, 250, 2.0); use(ar, 'persona', 80, 250, 0.7);
    const mu = mk('g', {}, g); use(mu, 'mujer', 0, 0, 1.3);
    ap(tx(g, 0, -280, 'SE ACABA EL AGUA', 72, RO), w(88), null);
    frame.push((t) => { const k = S(t, w(89), w(92) + 0.4); ag.setAttribute('height', (188 * (1 - k)).toFixed(0)); ag.setAttribute('y', (-154 + 188 * k).toFixed(0)); const m = C.inOut(S(t, w(101), w(106))); mu.setAttribute('transform', `translate(${(200 + 360 * m).toFixed(0)} 250)`); });
  }
  // ===== 6 · un pozo =====
  { const g = G(6, 560); suelo(g, 250, '#D0A86A');
    const luz = mk('path', { d: 'M-80 -560 L80 -560 L200 250 L-200 250 Z', fill: 'url(#g-halo)', opacity: 0 }, g);
    const po = ap(mk('g', { transform: 'translate(0 250)' }, g), w(113), null); mk('ellipse', { cx: 0, cy: -60, rx: 140, ry: 34, fill: '#3A8AC8', stroke: '#6A5A44', 'stroke-width': 10 }, po); mk('rect', { x: -150, y: -60, width: 300, height: 60, fill: '#8A7A64', stroke: '#4A3A2A', 'stroke-width': 4 }, po);
    use(g, 'mujer', -360, 250, 1.3); use(g, 'persona', -250, 250, 0.85);
    ap(tx(g, 0, -280, 'DIOS ABRE SUS OJOS', 70, CR), w(108), w(116));
    ap(tx(g, 0, -280, 'UNA GRAN NACIÓN', 76, AC), w(124), null);
    frame.push((t) => luz.setAttribute('opacity', (0.6 * S(t, w(108), w(111))).toFixed(2)));
  }
  // ===== 7 · la prueba =====
  { const g = G(7);
    ap(tx(g, 0, -280, 'LA PRUEBA', 84, RO), w(130), null);
    const lineas = [['«TOMA A TU HIJO,', 133], ['A TU ÚNICO,', 137], ['AL QUE AMAS,', 140], ['A ISAAC»', 143]];
    lineas.forEach(([s, i], k) => ap(tx(g, 0, -120 + k * 80, s, 62, k === 3 ? AC : CR), w(i), null));
    ap(tx(g, 0, 250, 'TIERRA DE MORIÁ', 44, MOR, { f: 'Mono' }), w(151), null);
  }
  // ===== 8 · madruga con la leña =====
  { const g = G(8, 560);
    const sol = mk('circle', { cx: -600, cy: 200, r: 90, fill: 'url(#g-sol)' }, g); suelo(g, 250, '#8A7A44');
    const le = ap(lena(g, -300, 250, 1.4), w(161), null);
    const gr = mk('g', {}, g); use(gr, 'persona', 0, 0, 1.3); use(gr, 'persona', 90, 0, 0.9); const cr = ap(mk('g', {}, gr), w(169), null); use(cr, 'persona', -120, 0, 1.15); use(cr, 'persona', -220, 0, 1.15);
    ap(tx(g, 0, -280, 'ABRAHAM MADRUGA', 72, AC), w(160), null);
    frame.push((t) => { sol.setAttribute('cy', (200 - 220 * C.out(S(t, w(159), w(166)))).toFixed(0)); const k = C.inOut(S(t, w(165), w(171))); gr.setAttribute('transform', `translate(${(60 + 500 * k).toFixed(0)} 250)`); });
  }
  // ===== 9 · tercer día =====
  { const g = G(9, 560); suelo(g, 250, '#8A7A44'); monte(g, 520, 250, 0.7, '#5A4A3A');
    const d = ap(tx(g, -360, 20, '', 220, AC), w(172), null); ap(tx(g, -360, 100, 'DÍA', 54, CR), w(172), null);
    ap(tx(g, 520, 300, 'MORIÁ', 34, MOR, { f: 'Mono' }), w(176), null);
    ap(tx(g, 0, -280, 'LO VE DE LEJOS', 72, CR), w(176), null);
    frame.push((t) => { d.textContent = 1 + Math.min(2, Math.floor(S(t, w(171), w(173)) * 3)); });
  }
  // ===== 10 · Isaac carga la leña =====
  { const g = G(10, 560); monte(g, 200, 250, 1.6, '#6A5A44'); suelo(g, 250, '#5A4A34');
    const cr = mk('g', {}, g); use(cr, 'persona', -760, 250, 1.1); use(cr, 'persona', -650, 250, 1.1);
    const sube = mk('g', {}, g); use(sube, 'persona', 0, 0, 1.2); const is = mk('g', {}, sube); use(is, 'persona', 90, 0, 0.85); const le = ap(lena(is, 90, -100, 0.5), w(183), null);
    const fu = ap(mk('g', {}, sube), w(190), null); mk('path', { d: 'M-40 -110 q-10 -30 6 -50 q4 20 14 24 q10 -16 4 -36 q24 22 10 62 Z', fill: '#FF8A2A' }, fu);
    ap(tx(g, 0, -280, 'ISAAC CARGA LA LEÑA', 70, AC), w(183), null);
    ap(tx(g, -700, 300, 'LOS CRIADOS ESPERAN', 30, CR, { f: 'Mono' }), w(179), null);
    frame.push((t) => { const k = C.inOut(S(t, w(183), w(196))); sube.setAttribute('transform', `translate(${(-420 + 300 * k).toFixed(0)} ${(250 - 160 * k).toFixed(0)})`); });
  }
  // ===== 11 · ¿dónde está el cordero? =====
  { const g = G(11, 560); monte(g, 0, 250, 1.8, '#6A5A44');
    const ab = mk('g', {}, g); use(ab, 'persona', -140, 120, 1.3); const is = mk('g', {}, g); use(is, 'persona', 110, 120, 0.95); lena(g, 110, 30, 0.5);
    ap(bocadillo(g, 260, -170, '¿DÓNDE ESTÁ EL CORDERO?', 40, CR, 560), w(210), w(217));
    ap(bocadillo(g, -300, -170, '«DIOS PROVEERÁ»', 46, AC, 460), w(217), null);
    ap(tx(g, 0, -280, 'POR EL CAMINO', 64, CR), w(196), w(210));
  }
  // ===== 12 · el altar =====
  { const g = G(12, 560);
    const os = mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0608', opacity: 0 }, g);
    monte(g, 0, 250, 2.2, '#6A5A44');
    const al = mk('g', { transform: 'translate(0 -60)' }, g); const piedras = [];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) piedras.push(mk('rect', { x: -150 + r * 40 + i * 80, y: -r * 46, width: 74, height: 44, rx: 10, fill: '#9A8A74', stroke: '#4A3A2A', 'stroke-width': 3, opacity: 0 }, al));
    const le = ap(lena(al, 0, -138, 1.0), w(232), null);
    ap(tx(g, 0, -280, 'CONSTRUYE EL ALTAR', 70, CR), w(224), w(236));
    frame.push((t) => { const k = S(t, w(223), w(226)) * piedras.length; piedras.forEach((p, i) => p.setAttribute('opacity', Math.max(0, Math.min(1, k - i)).toFixed(2))); os.setAttribute('opacity', (0.55 * S(t, w(236), w(240))).toFixed(2)); });
  }
  // ===== 13 · el ángel =====
  { const g = G(13, 560); monte(g, 0, 250, 2.2, '#6A5A44');
    const luz = mk('path', { d: 'M-120 -620 L120 -620 L260 20 L-260 20 Z', fill: 'url(#g-halo)', opacity: 0 }, g);
    use(g, 'altar', 0, 20, 1.2); use(g, 'persona', -220, 20, 1.2);
    ap(tx(g, 0, -280, '«¡ABRAHAM, ABRAHAM!»', 76, AC), w(248), w(250));
    ap(tx(g, 0, -280, '«NO LE HAGAS NADA»', 76, CR), w(250), null);
    ap(tx(g, 420, -40, 'UN ÁNGEL', 44, AC), w(242), null);
    frame.push((t) => luz.setAttribute('opacity', (0.9 * S(t, w(241), w(244))).toFixed(2)));
    X.sonido(w(242), 'swoosh', 0.5);
  }
  // ===== 14 · el carnero =====
  { const g = G(14, 560); suelo(g, 250, '#6A6A44');
    use(g, 'persona', -420, 250, 1.3);
    const ma = mk('g', {}, g); for (let i = 0; i < 9; i++) mk('circle', { cx: 120 + (i % 5) * 60 - 60, cy: 200 - Math.floor(i / 5) * 50, r: 46, fill: '#4A6A34' }, ma);
    const ca = ap(carnero(g, 180, 240, 1.3), w(269), null);
    ap(tx(g, 180, 300, 'ENREDADO POR LOS CUERNOS', 30, CR, { f: 'Mono' }), w(272), null);
    ap(tx(g, 0, -280, 'UN CARNERO', 80, AC), w(269), w(277));
    ap(tx(g, 0, -280, 'EN LUGAR DE SU HIJO', 72, CR), w(278), null);
    frame.push((t) => ca.setAttribute('transform', `translate(180 240) scale(1.3) rotate(${(3 * Math.sin(t * 5)).toFixed(1)})`));
  }
  // ===== 15 · el Señor proveerá =====
  { const g = G(15);
    const c = ap(tarjeta(g, 0, 10, 860, 400, AC), w(287), null);
    tx(c, 0, -90, 'יְהוָה יִרְאֶה', 96, CR, { f: HEB }); tx(c, 0, 40, '«EL SEÑOR PROVEERÁ»', 64, AC); tx(c, 0, 130, 'NOMBRE DEL LUGAR', 30, GR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'LLAMA A ESE LUGAR…', 64, CR), w(284), null);
  }
  // ===== 16 · la Akedá =====
  { const g = G(16);
    const c = ap(tarjeta(g, 0, 10, 760, 380, MOR), w(298), null);
    tx(c, 0, -80, 'עֲקֵדָה', 110, CR, { f: HEB }); tx(c, 0, 40, 'AKEDÁ', 70, AC); tx(c, 0, 120, '«LA ATADURA»', 44, CR);
    ap(tx(g, 0, -280, 'UNO DE LOS TEXTOS MÁS DISCUTIDOS', 54, CR), w(307), null);
    ap(tx(g, 0, -280, 'EN HEBREO', 64, CR), w(292), w(307));
  }
  // ===== 17 · una lectura =====
  { const g = G(17);
    const a = ap(tarjeta(g, -360, 20, 560, 300, GR), w(327), null); tx(a, 0, -50, 'ALGUNOS PUEBLOS VECINOS', 32, GR); tx(a, 0, 20, 'SACRIFICABAN NIÑOS', 40, CR);
    const fl = ap(mk('g', {}, g), w(334), null); traza(mk('path', { d: 'M-60 20 H50 M20 -10 L50 20 L20 50', stroke: AC, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, fl), w(334), w(335));
    const b = ap(tarjeta(g, 360, 20, 560, 300, AC), w(336), null); tx(b, 0, -50, 'ESTE RELATO', 34, AC); tx(b, 0, 20, 'DIOS LO IMPIDE', 48, CR);
    ap(tx(g, 0, -280, 'UNA LECTURA FRECUENTE', 64, CR), w(317), null);
  }
  // ===== 18 · Moriá = Jerusalén =====
  { const g = G(18, 560);
    monte(g, 0, 250, 1.6, '#7A6A54'); suelo(g, 250, '#5A4A34');
    const te = ap(mk('g', { transform: 'translate(-20 -240)' }, g), w(355), null); mk('rect', { x: -110, y: -120, width: 220, height: 120, fill: '#E6D6A8', stroke: '#8A7A54', 'stroke-width': 4 }, te); mk('rect', { x: -130, y: -140, width: 260, height: 24, fill: '#D8C48A' }, te); mk('rect', { x: -26, y: -70, width: 52, height: 70, fill: '#4A3A2A' }, te);
    const ro = ap(mk('g', { transform: 'translate(-560 -60)' }, g), w(347), null); use(ro, 'rollo', 0, 0, 1.0); tx(ro, 0, 150, '2 CRÓNICAS 3:1', 30, MOR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'MONTE MORIÁ = JERUSALÉN', 66, AC), w(362), null);
    ap(tx(g, 0, -280, '¿DÓNDE ESTÁ MORIÁ?', 70, CR), w(343), w(362));
  }
  // ===== 19 · la roca bajo la Cúpula =====
  { const g = G(19, 560);
    mk('rect', { x: -700, y: 90, width: 1400, height: 160, fill: '#A8987A', stroke: '#6A5A44', 'stroke-width': 4 }, g);
    const cu = ap(mk('g', { transform: 'translate(0 90)' }, g), w(387), null); mk('path', { d: 'M-260 0 V-160 L-180 -220 H180 L260 -160 V0 Z', fill: '#3A6AA8', stroke: '#1A3A6A', 'stroke-width': 4 }, cu); mk('path', { d: 'M-140 -220 Q0 -400 140 -220 Z', fill: '#E8C04A', stroke: '#A8802A', 'stroke-width': 4 }, cu);
    const roca = mk('path', { d: 'M-120 220 Q-80 160 0 170 Q90 160 120 220 Z', fill: '#B8A888', stroke: AC, 'stroke-width': 0 }, g);
    ap(tx(g, 420, 40, 'LA ROCA DE LA AKEDÁ', 34, AC), w(373), w(387));
    ap(tx(g, 0, -280, 'TRADICIÓN JUDÍA', 70, CR), w(368), w(387));
    ap(tx(g, 0, -280, 'LA CÚPULA DE LA ROCA', 70, AC), w(387), null);
    frame.push((t) => roca.setAttribute('stroke-width', (8 * S(t, w(373), w(376)) * (0.6 + 0.4 * Math.sin(t * 4))).toFixed(1)));
  }
  // ===== 20 · islam =====
  { const g = G(20);
    const c = ap(tarjeta(g, 0, 10, 900, 400, VE), w(393), null);
    tx(c, 0, -110, 'ISLAM', 70, VE); tx(c, 0, -20, 'MUCHOS CREEN QUE EL HIJO FUE', 36, CR);
    const is = ap(mk('g', {}, c), w(405), null); tx(is, 0, 60, 'ISMAEL', 76, AC);
    const fi = ap(mk('g', {}, c), w(413), null); tx(fi, 0, 140, 'FIESTA DEL SACRIFICIO · EID AL-ADHA', 32, CR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'UNA HISTORIA PARECIDA', 64, CR), w(394), null);
  }
  // ===== 21 · cristianismo =====
  { const g = G(21, 560); monte(g, 300, 250, 1.4, '#6A5A44'); suelo(g, 250, '#5A4A34');
    const is = mk('g', {}, g); use(is, 'persona', 0, 0, 1.0); lena(is, 0, -116, 0.6);
    ap(tx(g, 0, -280, 'PARA LOS CRISTIANOS', 66, CR), w(417), w(422));
    ap(tx(g, 0, -280, 'UN HIJO QUE CARGA LA MADERA', 60, AC), w(422), null);
    frame.push((t) => { const k = C.inOut(S(t, w(422), w(431))); is.setAttribute('transform', `translate(${(-200 + 400 * k).toFixed(0)} ${(250 - 200 * k).toFixed(0)})`); });
  }
  // ===== 22 · tres religiones =====
  { const g = G(22);
    [['JUDAÍSMO', -450], ['CRISTIANISMO', 0], ['ISLAM', 450]].forEach(([n, x], i) => { const c = ap(tarjeta(g, x, 40, 400, 200, AC), w(431) + i * 0.25, null); tx(c, 0, 18, n, 52, CR); });
    ap(tx(g, 0, -280, 'UN MISMO RELATO', 80, AC), w(433), null);
  }
  // ===== 23 · próximo episodio =====
  { const g = G(23);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono', keep: 1 }), w(437), null);
    ap(tx(g, -260, -190, 'JACOB Y ESAÚ', 90, AC), w(440), null);
    const ge = ap(mk('g', {}, g), w(443), null); use(ge, 'persona', -460, 250, 1.2); use(ge, 'persona', -300, 250, 1.2, 'scale(-1 1)'); tx(ge, -380, 300, 'GEMELOS', 34, CR, { f: 'Mono' });
    const ray = ap(mk('path', { d: 'M-400 60 L-370 20 L-350 70 L-320 30', stroke: RO, 'stroke-width': 8, fill: 'none' }, g), w(444), null);
    const sus = ap(mk('g', { transform: 'translate(200 140)' }, g), w(449) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 200, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(455), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(449) + 0.2, w(449) + 0.6)); sus.setAttribute('transform', `translate(200 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(449) + 0.3, 'click', 0.6); X.sonido(w(437), 'notificacion', 0.4);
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

  const BOLT = [{ a: w(15), b: w(31) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' }]; const EXS = ['contento', 'picaro', 'piensa', 'sorpresa', 'duda'], POS = ['explica', 'senala', 'explica', 'piensa'];
  { const fin0 = w(436); for (let i = 2, k = 0; i < SC.length; i += 2, k++) { const a = w(SC[i]); if (a >= fin0 - 1.5) break; const j = i + 2; let b = j < SC.length ? w(SC[j]) - 0.3 : fin0 - 0.3; b = Math.min(b, fin0 - 0.3); BOLT.push({ a, b, x: 1770, s: 0.62, ex: EXS[k % 5], pose: POS[k % 4] }); } }
  BOLT.push({ a: w(436), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(449) });
  const base = K.base({ cam, color: '#FFC23B', semilla: 8808,
    claves: ['padre.', 'Isaac,', 'cumple:', 'cien.', 'tensión.', 'eche.', 'Beerseba.', 'agua,', 'pozo.', 'nación.', 'prueba.', 'Moriá.', 'leña', 'tercer', 'cuchillo.', 'cordero?', 'proveerá', 'altar,', 'ángel', 'carnero', 'Akedá:', 'atadura.', 'impide.', 'Crónicas', 'Jerusalén.', 'Roca.', 'Ismael,', 'Sacrificio.', 'Jesús:', 'religiones,', 'Jacob', 'Suscríbete'],
    titular: [0, w(15) - 0.4],
    callouts: [['cBib', w(31), w(128) - 0.3], ['cBib2', w(128), w(292) - 0.3], ['cHis', w(292), w(343) - 0.3], ['cBib3', w(343), w(366) - 0.3], ['cHis2', w(366), w(391) - 0.3], ['cHis3', w(391), w(436) - 0.3]],
    bolt: BOLT });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
