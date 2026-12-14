X.listo(() => {
  const $ = K.$, mk = K.mk, S = X.seg, C = X.C, az = X.azar(2201);
  const P = X.TL.palabras, w = (i) => P[i].s, we = (i) => P[i].e;
  const CX = (i) => 960 + 2600 * i;
  const raiz = $('contenido');
  const G = (i, y = 540) => mk('g', { transform: `translate(${CX(i)} ${y})` }, raiz);
  const tx = (g, x, y, s, size, fill, o = {}) => { const e = mk('text', { x, y, 'text-anchor': o.a || 'middle', class: 'wl', style: `font-size:${size}px;fill:${fill};font-weight:800;${o.f ? 'font-family:' + o.f + ';' : ''}${o.ns ? 'stroke:none;' : ''}` }, g); e.textContent = s; return e; };
  const use = (g, id, x, y, sc = 1, extra = '') => mk('use', { href: '#' + id, transform: `translate(${x} ${y}) scale(${sc}) ${extra}` }, g);
  const AP = []; const ap = (e, a, b) => { AP.push([e, a, b]); return e; };
  const AC = '#FFC23B', MOR = '#C08BFF', AZ = '#7FD4FF', VE = '#7BD88F', RO = '#FF6A5A', CR = '#F3EEE6', GR = '#B8B0A4';
  const HEB = "'DejaVu Sans'";
  const frame = [];
  const SC = [0, 23, 39, 62, 85, 106, 130, 166, 221, 246, 270, 302, 349, 391, 424, 465, 494, 527, 566, 620, 664];
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const bocadillo = (g, x, y, wd, txt, col, cola) => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('path', { d: `M${cola * 40} 40 L${cola * 100} 120 L${cola * 110} 40 Z`, fill: '#F3EEE6', stroke: col, 'stroke-width': 6, 'stroke-linejoin': 'round' }, gg); mk('rect', { x: -wd / 2, y: -55, width: wd, height: 110, rx: 30, fill: '#F3EEE6', stroke: col, 'stroke-width': 6 }, gg); mk('path', { d: `M${cola * 46} 52 L${cola * 104} 52`, stroke: '#F3EEE6', 'stroke-width': 8 }, gg); tx(gg, 0, 15, txt, 42, '#2A1E12', { ns: 1 }); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };

  // ===== 0 · gancho: la manzana =====
  { const g = G(0, 560);
    const man = mk('g', {}, g); use(man, 'manzana', 0, 0, 2.3);
    const x1 = ap(mk('path', { d: 'M-190 -190 L190 190 M190 -190 L-190 190', stroke: RO, 'stroke-width': 26, 'stroke-linecap': 'round', fill: 'none' }, g), w(17), null);
    ap(tx(g, 0, 300, 'EL GÉNESIS NUNCA DICE «MANZANA»', 54, AC), w(18), null);
    const rol = ap(mk('g', { transform: 'translate(-620 60)' }, g), w(16), null); use(rol, 'rollo', 0, 0, 1.1); tx(rol, 0, 175, 'GÉNESIS', 40, AC);
    ap(tx(g, 620, 100, '?', 260, CR), w(10), null);
    frame.push((t) => man.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 1.6)).toFixed(1)}) rotate(${(3 * Math.sin(t * 0.9)).toFixed(2)})`));
    X.sonido(w(17), 'pop', 0.6);
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(24), null);
    ap(tx(g, 0, -100, 'EPISODIO 2', 44, MOR, { f: 'Mono' }), w(31), null);
    ap(tx(g, 0, 10, 'ADÁN, EVA Y', 84, CR), w(33), null); ap(tx(g, 0, 105, 'EL FRUTO PROHIBIDO', 84, AC), w(37), null);
    const fila = ap(mk('g', { transform: 'translate(0 230)' }, g), w(31), null);
    const dots = [];
    for (let i = 0; i < 10; i++) { dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i === 0 ? AC : 'rgba(255,255,255,.18)', stroke: i === 1 ? AC : 'none', 'stroke-width': 5 }, fila)); }
    tx(fila, 0, 70, 'TEMPORADA 1 · GÉNESIS', 30, CR, { f: 'Mono' });
    frame.push((t) => dots[1].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · el huerto =====
  { const g = G(2);
    mk('path', { d: 'M-1100 200 Q0 150 1100 200 V700 H-1100 Z', fill: 'url(#g-tierra)' }, g);
    const rio = mk('path', { d: 'M-1100 300 Q-400 250 0 320 T1100 300', fill: 'none', stroke: '#3A8AC8', 'stroke-width': 34, opacity: 0.8 }, g);
    [[-760, 1.5], [-560, 1.2], [520, 1.3], [760, 1.6], [-340, 0.9], [330, 0.95]].forEach(([x, s], i) => ap(use(g, 'arbol', x, 205, s), w(52) - 0.4 + i * 0.1, null));
    ap(tx(g, 0, -330, 'EL HUERTO DE EDÉN', 76, AC), w(52), null);
    const per = ap(mk('g', {}, g), w(46), null); use(per, 'persona', -60, 210, 1.7);
    const azada = mk('path', { d: 'M0 0 L60 -150 M60 -150 L100 -140', stroke: '#8A6A40', 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }, per);
    ap(tx(g, -320, -40, 'CULTIVAR', 52, VE), w(58), null); ap(tx(g, 260, -40, 'CUIDAR', 52, AZ), w(61), null);
    frame.push((t) => { azada.setAttribute('transform', `translate(10 120) rotate(${(-18 * Math.max(0, Math.sin(t * 3))).toFixed(1)})`); rio.setAttribute('stroke-dashoffset', (-t * 40).toFixed(0)); });
    rio.setAttribute('stroke-dasharray', '60 30');
  }
  // ===== 3 · los dos árboles =====
  { const g = G(3);
    mk('path', { d: 'M-1100 230 Q0 190 1100 230 V700 H-1100 Z', fill: 'url(#g-tierra)' }, g);
    const vida = ap(mk('g', { transform: 'translate(-400 230)' }, g), w(71), null);
    const halo = mk('circle', { cx: 0, cy: -260, r: 240, fill: 'url(#g-halo)' }, vida); use(vida, 'arbol', 0, 0, 2.3);
    for (let i = 0; i < 6; i++) mk('circle', { cx: -80 + (i % 3) * 80, cy: -300 + Math.floor(i / 3) * 70, r: 14, fill: '#FFE08A' }, vida);
    tx(vida, 0, -500, 'ÁRBOL DE LA VIDA', 52, AC);
    const con = ap(mk('g', { transform: 'translate(400 230)' }, g), w(77), null); use(con, 'arbol', 0, 0, 2.3);
    for (let i = 0; i < 6; i++) mk('circle', { cx: -80 + (i % 3) * 80, cy: -300 + Math.floor(i / 3) * 70, r: 16, fill: i % 2 ? '#F3EEE6' : '#1A1410', stroke: '#888', 'stroke-width': 2 }, con);
    tx(con, 0, -540, 'ÁRBOL DEL CONOCIMIENTO', 46, CR); tx(con, 0, -485, 'DEL BIEN Y DEL MAL', 40, MOR);
    ap(tx(g, 260, 120, 'BIEN', 40, CR, { f: 'Mono' }), w(81), null); ap(tx(g, 540, 120, 'MAL', 40, RO, { f: 'Mono' }), w(84), null);
    frame.push((t) => halo.setAttribute('r', (230 + 20 * Math.sin(t * 2)).toFixed(0)));
  }
  // ===== 4 · una sola regla =====
  { const g = G(4);
    ap(tx(g, 0, -330, 'UNA SOLA REGLA', 80, AC), w(88), null);
    for (let i = 0; i < 9; i++) { const x = -800 + i * 200, gg = ap(mk('g', { transform: `translate(${x} 60)` }, g), w(90) + i * 0.08, null); use(gg, 'arbol', 0, 0, 0.9);
      if (i !== 4) ap(mk('path', { d: 'M-24 30 L-6 50 L28 10', stroke: VE, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, gg), w(93) + i * 0.08, null);
      else { ap(mk('circle', { cx: 0, cy: -100, r: 120, fill: 'none', stroke: RO, 'stroke-width': 10 }, gg), w(96), null); ap(mk('path', { d: 'M-24 14 L24 54 M24 14 L-24 54', stroke: RO, 'stroke-width': 12, 'stroke-linecap': 'round' }, gg), w(98), null); } }
    ap(tx(g, 0, 190, 'EL DÍA QUE COMAS DE ÉL…', 46, CR), w(99), null);
    ap(tx(g, 0, 275, 'MORIRÁS', 76, RO), w(105) - 0.1, null);
    X.sonido(w(96), 'pop', 0.5);
  }
  // ===== 5 · desnudos · arumim =====
  { const g = G(5);
    mk('path', { d: 'M-1100 230 Q0 200 1100 230 V700 H-1100 Z', fill: 'url(#g-tierra)' }, g);
    ap(use(g, 'arbol', -760, 230, 1.6), w(106), null);
    const par = ap(mk('g', {}, g), w(113), null); use(par, 'persona', -500, 230, 2.1); use(par, 'mujer', -280, 230, 2.1);
    ap(tx(g, -390, -300, 'SIN VERGÜENZA', 56, CR), w(122), null);
    const c = ap(tarjeta(g, 400, -30, 560, 460, AC), w(124), null);
    tx(c, 0, -150, 'DESNUDOS', 40, CR, { f: 'Mono' }); tx(c, 0, 30, 'עֲרוּמִּים', 120, AC, { f: HEB }); tx(c, 0, 160, 'ARUMIM', 60, CR);
    X.sonido(w(124), 'pop', 0.5);
  }
  // ===== 6 · arum · el juego de palabras =====
  { const g = G(6);
    const a = ap(tarjeta(g, -390, -110, 460, 380, 'rgba(255,255,255,.25)'), w(131), null);
    tx(a, 0, -110, 'DESNUDOS', 36, CR, { f: 'Mono' }); tx(a, 0, 30, 'עֲרוּמִּים', 100, CR, { f: HEB }); tx(a, 0, 140, 'ARUMIM', 52, CR);
    const b = ap(tarjeta(g, 390, -110, 460, 380, VE), w(145), null);
    tx(b, 0, -110, 'ASTUTO', 36, VE, { f: 'Mono' }); tx(b, 0, 30, 'עָרוּם', 110, VE, { f: HEB }); tx(b, 0, 140, 'ARUM', 52, CR);
    ap(tx(g, 0, -80, '≈', 150, AC), w(150), null);
    ap(tx(g, 0, 140, 'CASI LA MISMA PALABRA', 52, AC), w(150), w(162));
    ap(tx(g, 0, 140, 'SE PIERDE AL TRADUCIR', 52, RO), w(162), null);
    const sp = ap(mk('g', {}, g), w(137), null); const spi = use(sp, 'serp', 0, 250, 1.1);
    frame.push((t) => spi.setAttribute('transform', `translate(${(10 * Math.sin(t * 1.4)).toFixed(1)} 250) scale(1.1)`));
    X.sonido(w(145), 'pop', 0.5); X.sonido(w(150), 'click', 0.5);
  }
  // ===== 7 · el diálogo =====
  { const g = G(7);
    mk('path', { d: 'M-1100 240 Q0 210 1100 240 V700 H-1100 Z', fill: 'url(#g-tierra)' }, g);
    use(g, 'arbol', 470, 240, 2.4);
    for (let i = 0; i < 5; i++) mk('circle', { cx: 400 + (i % 3) * 70, cy: -40 - Math.floor(i / 3) * 60, r: 16, fill: '#E8902A' }, g);
    const sp = use(g, 'serp', 300, -10, 1.0);
    use(g, 'mujer', -420, 240, 2.2);
    ap(bocadillo(g, 260, -340, 640, '¿DE TODOS LOS ÁRBOLES?', VE, 1), w(173), w(186));
    ap(bocadillo(g, -380, -250, 640, 'SOLO DE UNO. NI TOCARLO', MOR, -1), w(186), w(201));
    ap(bocadillo(g, 260, -340, 520, '¡NO MORIRÉIS!', RO, 1), w(203), w(206));
    ap(bocadillo(g, 260, -340, 680, 'SERÉIS COMO DIOS', AC, 1), w(206), null);
    frame.push((t) => sp.setAttribute('transform', `translate(300 ${(-10 + 8 * Math.sin(t * 1.8)).toFixed(1)}) scale(1.0)`));
    [173, 186, 203, 206].forEach((i) => X.sonido(w(i), 'pop', 0.45));
  }
  // ===== 8 · el fruto =====
  { const g = G(8);
    const halo = mk('circle', { cx: 0, cy: -40, r: 240, fill: 'url(#g-halo)' }, g);
    const fr = mk('g', { transform: 'translate(0 -40)' }, g);
    mk('circle', { cx: 0, cy: 0, r: 130, fill: 'url(#g-fruto)' }, fr); mk('path', { d: 'M0 -126 Q8 -170 26 -180', stroke: '#5A3A1E', 'stroke-width': 10, fill: 'none' }, fr);
    const mord = ap(mk('circle', { cx: 120, cy: -50, r: 56, fill: '#1A120A' }, fr), w(232), null);
    ap(tx(g, -520, -220, 'BUENO', 60, VE), w(228), null); ap(tx(g, 520, -220, 'BONITO', 60, AZ), w(229), null); ap(tx(g, 0, -330, 'DESEABLE', 66, AC), w(231), null);
    const m1 = ap(mk('g', {}, g), w(221), null); use(m1, 'mujer', -560, 260, 1.8);
    const m2 = ap(mk('g', {}, g), w(237), null); use(m2, 'persona', 560, 260, 1.8);
    ap(traza(mk('path', { d: 'M-400 160 Q0 260 400 160', stroke: AC, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '1 1' }, g), w(234), w(238)), w(234), null);
    ap(tx(g, 0, 270, 'Y ÉL COME TAMBIÉN', 50, CR), w(243), null);
    frame.push((t) => halo.setAttribute('r', (230 + 25 * Math.sin(t * 2.2)).toFixed(0)));
    X.sonido(w(232), 'click', 0.6);
  }
  // ===== 9 · se abren los ojos · hojas de higuera =====
  { const g = G(9);
    const ojo = mk('g', { transform: 'translate(0 -150)' }, g);
    const ojoIn = mk('g', {}, ojo);
    mk('path', { d: 'M-220 0 Q0 -150 220 0 Q0 150 -220 0Z', fill: '#F3EEE6', stroke: CR, 'stroke-width': 6 }, ojoIn); mk('circle', { cx: 0, cy: 0, r: 70, fill: '#5A8AC0' }, ojoIn); mk('circle', { cx: 0, cy: 0, r: 34, fill: '#111' }, ojoIn); mk('circle', { cx: 18, cy: -18, r: 12, fill: '#fff' }, ojoIn);
    ap(tx(g, 0, 40, 'SE DESCUBREN DESNUDOS', 54, RO), w(256), null);
    [-450, 0, 450].forEach((x, i) => ap(use(g, 'hoja', x, 210, 1.6, `rotate(${(i - 1) * 14})`), w(261) + i * 0.2, null));
    ap(tx(g, 0, -360, 'DELANTALES DE HOJAS DE HIGUERA', 50, VE), w(267), null);
    frame.push((t) => { const k = C.inOut(S(t, w(248) - 0.2, w(250))); const parp = 1 - 0.9 * Math.max(0, 1 - Math.abs(((t * 0.4) % 1) - 0.5) * 40); ojoIn.setAttribute('transform', `scale(1 ${Math.max(0.04, k * parp).toFixed(3)})`); });
    X.sonido(w(248), 'whoosh', 0.4);
  }
  // ===== 10 · ¿qué fruto era? =====
  { const g = G(10);
    ap(tx(g, 0, -330, '¿QUÉ FRUTO ERA?', 80, AC), w(275), null);
    ap(tx(g, 0, -250, 'EL TEXTO SOLO DICE «FRUTO»', 42, CR), w(279), null);
    [['higo', 'HIGO', -480, 290], ['uvas', 'UVAS', 0, 298], ['trigo', 'TRIGO', 480, 301]].forEach(([id, n, x, i]) => { const c = ap(tarjeta(g, x, 30, 360, 360, 'rgba(255,255,255,.22)'), w(i) - 0.15, null); use(c, id, 0, -40, 1.6); tx(c, 0, 140, n, 52, CR); X.sonido(w(i), 'pop', 0.45); });
    ap(tx(g, -480, 260, '¿POR LAS HOJAS DE HIGUERA?', 30, VE, { f: 'Mono' }), w(294), null);
  }
  // ===== 11 · malum / mālum =====
  { const g = G(11);
    ap(tx(g, 0, -340, '¿Y LA MANZANA?', 76, AC), w(302), null);
    const a = ap(tarjeta(g, -390, -90, 460, 300, RO), w(318), null); tx(a, 0, -70, 'MAL', 40, RO, { f: 'Mono' }); tx(a, 0, 50, 'MALUM', 96, CR);
    const b = ap(tarjeta(g, 390, -90, 460, 300, AC), w(323), null); tx(b, 0, -70, 'MANZANA', 40, AC, { f: 'Mono' }); tx(b, 0, 50, 'MĀLUM', 96, CR);
    ap(tx(g, 0, -60, '≈', 140, AC), w(325), null);
    ap(tx(g, 0, 110, 'EN LATÍN SUENAN CASI IGUAL', 44, CR), w(325), w(331));
    const cuadro = ap(mk('g', { transform: 'translate(0 210)' }, g), w(331), null);
    mk('rect', { x: -230, y: -100, width: 460, height: 210, fill: '#5A3A1E', rx: 6 }, cuadro); mk('rect', { x: -210, y: -82, width: 420, height: 174, fill: '#2E4A3A' }, cuadro);
    use(cuadro, 'arbol', -110, 80, 0.75); use(cuadro, 'manzana', 90, 10, 0.5);
    ap(tx(g, 420, 230, 'PINTORES EUROPEOS', 34, CR, { f: 'Mono' }), w(332), null);
    X.sonido(w(318), 'pop', 0.45); X.sonido(w(323), 'pop', 0.45);
  }
  // ===== 12 · ¿la serpiente es el diablo? =====
  { const g = G(12);
    const s = ap(mk('g', {}, g), w(354), null); use(s, 'serp', -460, -60, 1.6);
    ap(tx(g, -460, 80, 'SERPIENTE', 56, VE), w(366), null); ap(tx(g, -460, 135, 'UN ANIMAL DEL CAMPO', 32, CR, { f: 'Mono' }), w(368), null);
    ap(tx(g, 450, -60, '¿EL DIABLO?', 80, RO), w(357), w(373));
    ap(tx(g, 0, -340, 'EL GÉNESIS NO LO DICE', 66, AC), w(361), null);
    ap(tx(g, 450, -80, 'SATANÁS', 80, RO), w(375), null); ap(tx(g, 450, -15, 'SE IDENTIFICA SIGLOS DESPUÉS', 32, CR, { f: 'Mono' }), w(376), null);
    const eje = ap(mk('g', { transform: 'translate(0 240)' }, g), w(359), null);
    traza(mk('path', { d: 'M-760 0 H760', stroke: 'rgba(255,255,255,.4)', 'stroke-width': 6, fill: 'none' }, eje), w(359), w(390));
    [['GÉNESIS', -700, 359, VE], ['TEXTOS TARDÍOS', 0, 380, CR], ['APOCALIPSIS', 700, 390, RO]].forEach(([n, x, i, col]) => { const p = ap(mk('g', { transform: `translate(${x} 0)` }, eje), w(i) - 0.1, null); mk('circle', { r: 18, fill: col }, p); tx(p, 0, -34, n, 34, col, { f: 'Mono' }); });
  }
  // ===== 13 · el juicio =====
  { const g = G(13);
    mk('path', { d: 'M-1100 230 Q0 200 1100 230 V700 H-1100 Z', fill: 'url(#g-tierra)' }, g);
    ap(tx(g, 0, -330, '¿DÓNDE ESTÁS?', 90, AC), w(399) - 0.1, w(414));
    ap(tx(g, 0, -330, 'NADIE ASUME LA CULPA', 76, RO), w(414), null);
    use(g, 'persona', -520, 230, 2.0); use(g, 'mujer', 0, 230, 2.0); use(g, 'serp', 520, 160, 1.2);
    ap(traza(mk('path', { d: 'M-470 -60 Q-260 -230 -60 -60', stroke: RO, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, g), w(402), w(406)), w(402), null);
    ap(mk('path', { d: 'M-90 -90 L-60 -60 L-100 -50', stroke: RO, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, g), w(406), null);
    ap(traza(mk('path', { d: 'M50 -60 Q260 -230 470 30', stroke: RO, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, g), w(409), w(413)), w(409), null);
    ap(mk('path', { d: 'M440 10 L470 30 L478 -6', stroke: RO, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, g), w(413), null);
    ap(tx(g, -260, -170, 'ELLA', 40, RO, { f: 'Mono' }), w(406), null); ap(tx(g, 260, -170, 'LA SERPIENTE', 40, RO, { f: 'Mono' }), w(413), null);
  }
  // ===== 14 · las sentencias =====
  { const g = G(14);
    ap(tx(g, 0, -360, 'CADA UNO, SU SENTENCIA', 60, AC), w(419), null);
    const c1 = ap(tarjeta(g, -560, -40, 480, 400, VE), w(424), null); use(c1, 'serp', 0, -40, 1.1); tx(c1, 0, 120, 'SE ARRASTRARÁ', 44, VE);
    const c2 = ap(tarjeta(g, 0, -40, 480, 400, MOR), w(431), null); use(c2, 'mujer', 0, 50, 1.5); tx(c2, 0, 120, 'DARÁ A LUZ CON DOLOR', 36, MOR);
    const c3 = ap(tarjeta(g, 560, -40, 480, 400, AC), w(438), null); use(c3, 'persona', -30, 50, 1.5); use(c3, 'trigo', 90, -10, 0.9); tx(c3, 0, 120, 'SUDOR DE SU FRENTE', 38, AC);
    ap(tx(g, 0, 270, 'POLVO ERES, Y AL POLVO VOLVERÁS', 54, CR), w(458), null);
    const polvo = Array.from({ length: 60 }, () => mk('circle', { r: 2 + az() * 4, fill: '#C9B184', opacity: 0 }, g));
    frame.push((t) => { const k = S(t, w(459), w(464) + 1.5); polvo.forEach((c, i) => { const u = ((t * 0.25 + i / 60) % 1); c.setAttribute('cx', (-800 + (i * 137) % 1600).toFixed(0)); c.setAttribute('cy', (-300 + 560 * u).toFixed(0)); c.setAttribute('opacity', (0.6 * k * Math.sin(Math.PI * u)).toFixed(2)); }); });
    [424, 431, 438].forEach((i) => X.sonido(w(i), 'pop', 0.45));
  }
  // ===== 15 · Eva · Javá =====
  { const g = G(15);
    ap(tx(g, -480, -40, 'EVA', 150, CR), w(475) - 0.1, null);
    const h = ap(mk('g', {}, g), w(478) - 0.1, null); tx(h, 0, -40, 'חַוָּה', 150, AC, { f: HEB }); tx(h, 0, 50, 'JAVÁ', 50, AC);
    const v = ap(mk('g', {}, g), w(482) - 0.1, null); tx(v, 480, -40, 'חַי', 150, VE, { f: HEB }); tx(v, 480, 50, 'VIDA', 50, VE);
    ap(tx(g, -240, -60, '=', 100, CR), w(478), null); ap(tx(g, 240, -60, '≈', 100, CR), w(482), null);
    ap(tx(g, 0, 230, 'MADRE DE TODOS LOS VIVIENTES', 56, CR), w(489), null);
    X.sonido(w(478), 'pop', 0.45); X.sonido(w(482), 'pop', 0.45);
  }
  // ===== 16 · fuera del huerto =====
  { const g = G(16);
    mk('path', { d: 'M-1100 230 Q0 200 1100 230 V700 H-1100 Z', fill: 'url(#g-tierra)' }, g);
    const vida = mk('g', { transform: 'translate(720 230)' }, g); mk('circle', { cx: 0, cy: -230, r: 200, fill: 'url(#g-halo)' }, vida); use(vida, 'arbol', 0, 0, 1.9);
    const par = mk('g', {}, g); use(par, 'persona', -60, 230, 1.8); use(par, 'mujer', 60, 230, 1.8);
    ap(tx(g, -420, -300, 'TÚNICAS DE PIEL', 52, AC), w(497), w(505));
    ap(tx(g, 300, -360, 'AL ORIENTE DE EDÉN', 52, AC), w(505), null);
    const qu = ap(mk('g', {}, g), w(510), null); use(qu, 'alas', 160, -170, 0.9); use(qu, 'alas', 440, -170, 0.9); tx(qu, 300, -60, 'QUERUBINES', 34, CR, { f: 'Mono' });
    const esp = ap(mk('g', { transform: 'translate(300 100)' }, g), w(513), null); const espIn = mk('g', {}, esp);
    mk('rect', { x: -10, y: -130, width: 20, height: 200, rx: 8, fill: 'url(#g-fuego)' }, espIn); mk('rect', { x: -40, y: 60, width: 80, height: 16, rx: 6, fill: '#8A6010' }, espIn);
    const fuego = mk('circle', { cx: 0, cy: 0, r: 150, fill: 'url(#g-halo)' }, esp);
    ap(tx(g, 0, 280, 'GUARDAN EL CAMINO AL ÁRBOL DE LA VIDA', 46, CR), w(519), null);
    frame.push((t) => { const k = C.inOut(S(t, w(500), w(504) + 0.6)); par.setAttribute('transform', `translate(${(-600 * k).toFixed(0)} 0)`); espIn.setAttribute('transform', `rotate(${(t * 140 % 360).toFixed(1)})`); fuego.setAttribute('r', (130 + 20 * Math.sin(t * 6)).toFixed(0)); });
    X.sonido(w(513), 'whoosh', 0.5);
  }
  // ===== 17 · ¿pecado original? =====
  { const g = G(17);
    ap(tx(g, 0, -300, 'PECADO ORIGINAL', 96, CR), w(534) - 0.1, null);
    const sello = ap(mk('g', { transform: 'translate(0 -180) rotate(-6)' }, g), w(539), null);
    mk('rect', { x: -380, y: -46, width: 760, height: 92, rx: 14, fill: 'none', stroke: RO, 'stroke-width': 8 }, sello); tx(sello, 0, 18, 'NO APARECE EN EL GÉNESIS', 50, RO);
    const ag = ap(mk('g', { transform: 'translate(-460 150)' }, g), w(548), null);
    use(ag, 'persona', -40, 60, 1.5); use(ag, 'rollo', 90, -40, 0.5, 'rotate(-12)'); tx(ag, 0, 130, 'SAN AGUSTÍN', 46, AC);
    const ju = ap(mk('g', { transform: 'translate(460 150)' }, g), w(555), null);
    use(ju, 'rollo', 0, -30, 0.8); tx(ju, 0, 130, 'JUDAÍSMO: OTRA LECTURA', 40, AZ);
    ap(tx(g, 460, -60, 'SIN ESA DOCTRINA', 34, AZ, { f: 'Mono' }), w(563), null);
    X.sonido(w(539), 'click', 0.6);
  }
  // ===== 18 · ¿dónde estaba el Edén? =====
  { const g = G(18);
    mk('rect', { x: -860, y: -330, width: 1720, height: 600, rx: 30, fill: '#C9B184', opacity: 0.18 }, g);
    const viejo = ap(mk('path', { d: 'M150 270 C220 150 400 40 860 -60 L860 60 C520 120 380 180 300 270 Z', fill: '#3A8AC8', opacity: 0.32, stroke: AZ, 'stroke-width': 4, 'stroke-dasharray': '14 12' }, g), w(604), null);
    mk('path', { d: 'M300 270 C380 180 520 120 860 60 L860 270 Z', fill: 'url(#g-agua)' }, g);
    ap(tx(g, 640, 210, 'GOLFO PÉRSICO', 34, CR, { f: 'Mono' }), w(602), null);
    ap(tx(g, 560, 20, 'HOY BAJO EL MAR', 36, AZ), w(608), null);
    const eu = traza(mk('path', { d: 'M-760 -300 C-500 -200 -350 -50 -150 60 C0 150 120 220 300 270', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, g), w(583), w(585));
    const ti = traza(mk('path', { d: 'M-460 -320 C-300 -250 -100 -150 20 -40 C120 50 220 160 300 270', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, g), w(580), w(582));
    ap(tx(g, -560, -120, 'ÉUFRATES', 40, AZ), w(584), null); ap(tx(g, -120, -230, 'TIGRIS', 40, AZ), w(581), null);
    const pi = ap(mk('path', { d: 'M-840 60 C-640 90 -400 160 -220 250', stroke: GR, 'stroke-width': 10, fill: 'none', 'stroke-dasharray': '18 14' }, g), w(577), null);
    const gu = ap(mk('path', { d: 'M-840 180 C-640 200 -460 240 -360 280', stroke: GR, 'stroke-width': 10, fill: 'none', 'stroke-dasharray': '18 14' }, g), w(579), null);
    ap(tx(g, -680, 40, 'PISÓN ?', 36, GR, { f: 'Mono' }), w(577), null); ap(tx(g, -700, 165, 'GUIJÓN ?', 36, GR, { f: 'Mono' }), w(579), null);
    ap(tx(g, -40, 40, 'MESOPOTAMIA', 46, CR), w(590), null); ap(tx(g, -40, 90, '(IRAK)', 34, CR, { f: 'Mono' }), w(593), null);
    ap(tx(g, 0, -380, '¿DÓNDE ESTABA EL EDÉN?', 66, AC), w(567), null);
    const marca = ap(mk('g', { transform: 'translate(300 250)' }, g), w(599), null); const anillo = mk('circle', { r: 40, fill: 'none', stroke: AC, 'stroke-width': 8 }, marca); tx(marca, 0, 16, '?', 50, AC);
    frame.push((t) => anillo.setAttribute('r', (40 + 10 * Math.sin(t * 4)).toFixed(1)));
    eu.setAttribute('opacity', 1); ti.setAttribute('opacity', 1);
  }
  // ===== 19 · la nuez de Adán =====
  { const g = G(19);
    const cab = mk('g', { transform: 'translate(-200 0)' }, g);
    mk('path', { d: 'M-250 -330 C-120 -380 40 -330 60 -200 C70 -140 40 -100 30 -60 L40 -40 C20 -30 30 -10 40 0 C46 80 56 160 66 260 L-260 260 C-250 140 -240 40 -250 -60 C-330 -120 -330 -280 -250 -330Z', fill: '#C9A27E' }, cab);
    const nuez = mk('circle', { cx: 46, cy: 70, r: 26, fill: '#C9A27E' }, cab);
    const aro = ap(mk('circle', { cx: 46, cy: 70, r: 70, fill: 'none', stroke: AC, 'stroke-width': 8 }, cab), w(624), null);
    ap(tx(g, 330, -60, 'NUEZ DE ADÁN', 70, AC), w(630) - 0.1, null);
    const tr = ap(mk('g', {}, g), w(639), null); const trozo = mk('circle', { r: 22, fill: 'url(#g-fruto)' }, tr);
    ap(tx(g, 330, 40, '¿UN TROZO DEL FRUTO?', 46, CR), w(639), null);
    const sello = ap(mk('g', { transform: 'translate(330 150) rotate(-6)' }, g), w(649), null); mk('rect', { x: -200, y: -44, width: 400, height: 88, rx: 14, fill: 'none', stroke: GR, 'stroke-width': 8 }, sello); tx(sello, 0, 18, 'SOLO UNA LEYENDA', 46, GR);
    ap(tx(g, 0, 280, 'GRABADA EN NUESTRA CULTURA', 52, AC), w(659), null);
    frame.push((t) => { const k = C.inOut(S(t, w(640), w(646))); trozo.setAttribute('cx', (-150 + 96 * k).toFixed(0)); trozo.setAttribute('cy', (-140 + 210 * k).toFixed(0)); });
  }
  // ===== 20 · próximo episodio =====
  { const g = G(20);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono' }), w(665), null);
    ap(tx(g, -260, -205, 'CAÍN Y ABEL', 90, CR), w(668), null); ap(tx(g, -260, -120, 'EL PRIMER CRIMEN', 70, RO), w(672), null);
    const dos = ap(mk('g', {}, g), w(668), null); use(dos, 'persona', -640, 230, 1.6); use(dos, 'persona', -420, 230, 1.6);
    const sus = ap(mk('g', { transform: 'translate(120 140)' }, g), w(677) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 120, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(684), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(677) + 0.2, w(677) + 0.6)); sus.setAttribute('transform', `translate(120 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(677) + 0.3, 'click', 0.6); X.sonido(w(666), 'notificacion', 0.4);
  }

  // ===== cámara =====
  const ini = SC.map((s, i) => i ? w(s) - 0.5 : 0);
  const fin = ini.slice(1).concat([X.dur]);
  const cam = [{ t: 0, x: CX(0), y: 560, z: 0.98, r: -0.3, rx: 2, ry: -3 }];
  ini.forEach((a, i) => {
    if (i) cam.push({ t: a, x: CX(i), y: 540, z: 1.0, r: i % 2 ? 0.25 : -0.25, rx: 2, ry: i % 2 ? 3 : -3, dur: 1.1 });
    if (fin[i] - a > 6) cam.push({ t: a + 3.6, x: CX(i) + (i % 2 ? 30 : -30), y: 535, z: 1.04, r: 0, rx: 1, ry: 0, dur: 3.2, q: 1 });
  });
  // zoom al bocadillo de la serpiente y al mapa
  cam.push({ t: w(203) - 0.5, x: CX(7) + 120, y: 430, z: 1.18, r: 0.3, rx: 0, ry: 3, dur: 1.0 }, { t: w(221) - 0.5, x: CX(8), y: 540, z: 1.0, r: -0.25, rx: 2, ry: -3, dur: 1.1 });
  cam.push({ t: w(600) - 0.5, x: CX(18) + 380, y: 560, z: 1.3, r: 0.3, rx: 0, ry: 3, dur: 1.1 }, { t: w(612), x: CX(18), y: 540, z: 1.0, r: 0, rx: 2, ry: 0, dur: 1.1 });
  cam.sort((a, b) => a.t - b.t);
  // quita derivas que caigan dentro de un zoom
  const camF = cam.filter((k) => !(k.q && ((k.t > w(203) - 0.5 && k.t < w(221)) || (k.t > w(600) - 0.5 && k.t < w(612) + 1.5))));

  const base = K.base({ cam: camF, color: '#FFC23B', semilla: 2203,
    claves: ['manzana.', 'Génesis', 'prohibido.', 'Edén', 'vida,', 'conocimiento', 'regla:', 'morirás.', 'desnudos,', 'arumim.', 'serpiente', 'astuto', 'arum.', 'moriréis.', 'Dios,', 'deseable.', 'higuera', 'fruto.', 'higo,', 'uvas,', 'trigo.', 'latín.', 'malum,', 'mālum.', 'diablo.', 'Satanás', 'Apocalipsis.', '¿dónde', 'culpa.', 'sentencia.', 'polvo', 'Eva.', 'Javá,', 'vida.', 'querubines', 'fuego', 'pecado', 'original.', 'Agustín,', 'judaísmo,', 'Tigris', 'Éufrates.', 'hipótesis,', 'nuez', 'leyenda', 'Caín', 'Abel,', 'Suscríbete'],
    titular: [0, 7.6],
    callouts: [['cBib', w(39), w(106) - 0.3], ['cBib2', w(130), w(246) - 0.3], ['cHis', w(283), w(302) - 0.3], ['cHip', w(340), w(349) - 0.3], ['cBib3', w(383), w(391) - 0.3], ['cHis2', w(544), w(566) - 0.3], ['cHip2', w(612), w(620) - 0.3], ['cLey', w(633), w(664) - 0.3]],
    bolt: [
      { a: 8.0, b: w(39) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' },
      { a: w(248), b: w(270) - 0.4, x: 1760, s: 0.66, ex: 'sorpresa', pose: 'explica', mudo: true },
      { a: w(475), b: w(494) - 0.4, x: 1770, s: 0.62, ex: 'contento', pose: 'explica', mudo: true },
      { a: w(527), b: w(544) - 0.2, x: 200, s: 0.7, ex: 'piensa', pose: 'piensa', mudo: true },
      { a: w(623), b: w(664) - 0.4, x: 1730, s: 0.7, ex: 'duda', pose: 'piensa', mudo: true },
      { a: w(664), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(677) }] });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
