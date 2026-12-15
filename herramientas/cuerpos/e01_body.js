X.listo(() => {
  const $ = K.$, mk = K.mk, S = X.seg, C = X.C;
  const P = X.TL.palabras, w = (i) => P[i].s;
  const CX = (i) => 960 + 2600 * i;
  const raiz = $('contenido');
  const G = (i, y = 540) => mk('g', { transform: `translate(${CX(i)} ${y})` }, raiz);
  const tx = (g, x, y, s, size, fill, o = {}) => { if (y < -240 && !o.keep) y += 70; const e = mk('text', { x, y, 'text-anchor': o.a || 'middle', class: 'wl', style: `font-size:${size}px;fill:${fill};font-weight:800;${o.f ? 'font-family:' + o.f + ';' : ''}` }, g); e.textContent = s; return e; };
  const use = (g, id, x, y, sc = 1, extra = '') => mk('use', { href: '#' + id, transform: `translate(${x} ${y}) scale(${sc}) ${extra}` }, g);
  const AP = []; const ap = (e, a, b) => { AP.push([e, a, b]); return e; };
  const AC = '#FFC23B', MOR = '#C08BFF', AZ = '#7FD4FF', VE = '#7BD88F', RO = '#FF6A5A', CR = '#F3EEE6', GR = '#B8B0A4', ORO = '#E8C04A', ARE = '#D8B878';
  const frame = [];
  const SC = [0, 24, 35, 66, 91, 122, 162, 189, 227, 264, 284, 318, 351, 376, 401, 435, 458, 497, 524, 577, 607, 629, 687, 715, 765, 792, 837, 879, 916, 956, 994, 1041, 1128, 1181, 1223, 1284, 1310, 1340];
  const suelo = (g, y = 250, f = '#8A7A44') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const halo = (g, x, y, r = 70) => mk('circle', { cx: x, cy: y, r, fill: 'url(#g-halo)' }, g);
  const rio = (g, y = 150, h = 200) => { mk('rect', { x: -1100, y, width: 2200, height: h, fill: '#2A6A8A' }, g); const ol = []; for (let i = 0; i < 4; i++) ol.push(mk('path', { fill: 'none', stroke: '#7FC8E8', 'stroke-width': 5, opacity: 0.5 }, g)); frame.push((t) => ol.forEach((p, i) => { let d = ''; for (let x = -1100; x <= 1100; x += 40) d += (x > -1100 ? 'L' : 'M') + x + ' ' + (y + 30 + i * 42 + 8 * Math.sin(x / 90 + t * 1.6 + i)).toFixed(1); p.setAttribute('d', d); })); };
  const juncos = (g, x0, x1, y) => { for (let x = x0; x <= x1; x += 26) { const h = 120 + ((x * 37) % 60); mk('path', { d: `M${x} ${y} Q${x + 8} ${y - h / 2} ${x + 4} ${y - h}`, stroke: '#6A8A3A', 'stroke-width': 7, fill: 'none' }, g); mk('ellipse', { cx: x + 4, cy: y - h, rx: 9, ry: 22, fill: '#8AAA4A' }, g); } };
  const ladrillo = (g, x, y, sc = 1) => { const l = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('rect', { x: -50, y: -24, width: 100, height: 48, rx: 4, fill: '#A8743A', stroke: '#5A3A1A', 'stroke-width': 3 }, l); for (let i = 0; i < 5; i++) mk('path', { d: `M${-38 + i * 18} ${-12 + (i % 2) * 14} l12 -4`, stroke: '#E0C080', 'stroke-width': 2 }, l); return l; };
  const palacio = (g, x, y, sc = 1) => { const p = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('rect', { x: -260, y: -220, width: 520, height: 220, fill: '#E0CDA0', stroke: '#8A7A50', 'stroke-width': 4 }, p); mk('path', { d: 'M-260 -220 L-290 -250 H290 L260 -220 Z', fill: '#C8B080' }, p); for (let i = 0; i < 6; i++) { mk('rect', { x: -230 + i * 88, y: -210, width: 34, height: 210, fill: '#F0E2C0', stroke: '#B8A070', 'stroke-width': 2 }, p); mk('rect', { x: -238 + i * 88, y: -214, width: 50, height: 16, fill: '#3A8AC8' }, p); } mk('rect', { x: -40, y: -110, width: 80, height: 110, fill: '#3A2A1A' }, p); return p; };
  const corona = (g, x, y, sc = 1) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('path', { d: 'M-34 0 L-40 -50 Q0 -70 40 -50 L34 0 Z', fill: '#3A6AA8', stroke: ORO, 'stroke-width': 4 }, c); for (let i = 0; i < 4; i++) mk('rect', { x: -38 + i * 20, y: -46, width: 6, height: 44, fill: ORO }, c); return c; };
  const pozo = (g, x, y, sc = 1) => { const p = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('path', { d: 'M-110 0 V-70 H110 V0 Z', fill: '#9A8A6A', stroke: '#5A4A30', 'stroke-width': 4 }, p); for (let i = 0; i < 4; i++) mk('path', { d: `M-110 ${-18 - i * 17} H110`, stroke: '#5A4A30', 'stroke-width': 2 }, p); mk('ellipse', { cx: 0, cy: -70, rx: 110, ry: 22, fill: '#1A1410', stroke: '#5A4A30', 'stroke-width': 4 }, p); return p; };
  // ----- mapa: Nilo, delta, Sinaí, golfos, Madián -----
  const mapa = (g) => {
    const m = mk('g', {}, g);
    mk('rect', { x: -720, y: -200, width: 1440, height: 520, rx: 30, fill: '#D8C8A0', opacity: 0.13, stroke: 'rgba(255,255,255,.25)', 'stroke-width': 3 }, m);
    mk('path', { d: 'M-720 -200 H720 V-150 Q400 -175 100 -150 Q-200 -125 -720 -150 Z', fill: '#2A5A88', opacity: 0.7 }, m); tx(m, -420, -172, 'MAR MEDITERRÁNEO', 22, AZ, { f: 'Mono', keep: 1 });
    mk('path', { d: 'M-430 320 Q-450 180 -430 30 Q-520 -60 -560 -140 M-430 30 Q-380 -60 -300 -140 M-430 30 Q-440 -60 -430 -140', stroke: '#3A8AC8', 'stroke-width': 10, fill: 'none' }, m);
    tx(m, -470, 250, 'NILO', 26, AZ, { f: 'Mono', a: 'end' }); tx(m, -560, 140, 'EGIPTO', 36, GR, { f: 'Mono' });
    mk('path', { d: 'M-210 -110 L-180 -110 L-40 320 L-80 320 Z', fill: '#2A5A88' }, m); mk('path', { d: 'M190 -90 L220 -90 L80 320 L40 320 Z', fill: '#2A5A88' }, m);
    tx(m, 0, 40, 'SINAÍ', 32, ARE, { f: 'Mono' }); tx(m, 470, 230, 'ARABIA', 32, GR, { f: 'Mono' }); tx(m, 230, 300, 'GOLFO DE ÁQABA', 20, AZ, { f: 'Mono', a: 'start' });
    return m; };
  const P_RIO = [-430, 80], P_PAL = [-370, -95], P_POZ = [360, 30];
  const marca = (g, [x, y], s, col) => { const m = mk('g', { transform: `translate(${x} ${y})` }, g); mk('circle', { r: 16, fill: col, stroke: '#1A1410', 'stroke-width': 4 }, m); tx(m, 0, -28, s, 26, col, { keep: 1 }); return m; };

  // 0 · gancho: la cesta en el río
  { const g = G(0, 480); mk('rect', { x: -1100, y: -620, width: 2200, height: 800, fill: '#E8A860', opacity: 0.12 }, g);
    mk('circle', { cx: 520, cy: -230, r: 90, fill: 'url(#g-sol)' }, g); rio(g, 120, 300); juncos(g, -900, -560, 150); juncos(g, 560, 900, 150);
    const ce = mk('g', {}, g); use(ce, 'cesta', 0, 0, 2.0); use(ce, 'bebe', 0, -14, 1.1);
    frame.push((t) => ce.setAttribute('transform', `translate(${(-260 + 30 * t).toFixed(1)} ${(170 + 10 * Math.sin(t * 2)).toFixed(1)}) rotate(${(4 * Math.sin(t * 1.4)).toFixed(2)})`));
    ap(tx(g, 0, -40, '¿CÓMO LLEGÓ HASTA AHÍ?', 66, AC), w(20), null); }
  // 1 · la serie
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(24), null);
    ap(tx(g, 0, -100, 'TEMPORADA 2 · EPISODIO 1', 44, MOR, { f: 'Mono' }), w(29), null);
    ap(tx(g, 0, 40, 'ÉXODO', 150, CR), w(33), null);
    const fila = ap(mk('g', { transform: 'translate(0 200)' }, g), w(31), null); const d0 = mk('circle', { cx: -90, cy: 0, r: 22, fill: AC }, fila); tx(fila, -90, 70, 'GÉNESIS ✓', 26, AC, { f: 'Mono' }); const d1 = mk('circle', { cx: 90, cy: 0, r: 22, fill: 'none', stroke: AC, 'stroke-width': 5 }, fila); tx(fila, 90, 70, 'ÉXODO', 26, CR, { f: 'Mono' });
    frame.push((t) => d1.setAttribute('r', (22 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1))); }
  // 2 · el viaje en el mapa
  { const g = G(2); mapa(g);
    ap(marca(g, P_RIO, 'RÍO NILO', AZ), w(50), null); ap(marca(g, P_PAL, 'PALACIO', ORO), w(54), null); ap(marca(g, P_POZ, 'POZO', VE), w(61), null);
    traza(mk('path', { d: `M${P_RIO} L${P_PAL}`, stroke: AC, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '1 1' }, g), w(52), w(55));
    traza(mk('path', { d: `M${P_PAL} Q0 -140 ${P_POZ}`, stroke: AC, 'stroke-width': 8, fill: 'none' }, g), w(59), w(65));
    ap(tx(g, 0, -290, 'SIGUE A MOISÉS EN EL MAPA', 62, CR), w(40), null); }
  // 3 · fin del Génesis
  { const g = G(3, 480); suelo(g, 250, '#7A8A44');
    const jo = mk('g', {}, g); use(jo, 'persona', -420, 250, 1.6); corona(jo, -420, 82, 0.9); halo(jo, -420, 120, 120); tx(g, -420, 300, 'JOSÉ', 30, AC, { f: 'Mono' });
    const fa = ap(mk('g', {}, g), w(76), null); for (let i = 0; i < 7; i++) use(fa, 'persona', -60 + i * 85, 250, 0.9 + (i % 2) * 0.15); use(fa, 'tienda', 560, 250, 1.1);
    const n = ap(tarjeta(g, 200, -20, 380, 140, AC), w(77), null); tx(n, 0, 0, '70 PERSONAS', 48, AC); tx(n, 0, 44, 'LA FAMILIA DE JACOB', 24, CR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'ASÍ TERMINÓ EL GÉNESIS', 66, CR), w(66), w(80)); ap(tx(g, 0, -280, 'SE INSTALAN EN GOSÉN', 66, VE), w(80), null); }
  // 4 · Gosén en el mapa
  { const g = G(4); mapa(g);
    const go = ap(mk('ellipse', { cx: -330, cy: -90, rx: 90, ry: 50, fill: 'rgba(123,216,143,.35)', stroke: VE, 'stroke-width': 4 }, g), w(94), null); ap(tx(g, -330, -80, 'GOSÉN', 32, VE, { keep: 1 }), w(94), null);
    const fl = ap(mk('g', {}, g), w(103), null); traza(mk('path', { d: 'M-240 -90 Q-120 -60 -20 -20', stroke: AC, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, fl), w(103), w(108));
    ap(tx(g, 0, -290, 'LA PUERTA HACIA EL DESIERTO', 58, CR), w(102), w(111)); ap(tx(g, 0, -290, 'TIERRA DE PASTOS', 64, VE), w(111), null);
    const ov = ap(mk('g', {}, g), w(115), null); for (let i = 0; i < 3; i++) use(ov, 'oveja', -560 + i * 90, 300, 0.55); }
  // 5 · Israel crece; nuevo rey
  { const g = G(5, 480); suelo(g, 250, '#B89A64');
    const gen = mk('g', {}, g); const ps = []; for (let i = 0; i < 24; i++) ps.push(use(gen, 'persona', -760 + (i % 12) * 105, 250 - Math.floor(i / 12) * 70, 0.7 - Math.floor(i / 12) * 0.1));
    frame.push((t) => { const k = S(t, w(129), w(140)); ps.forEach((p, i) => p.setAttribute('opacity', i < 4 + 20 * k ? 1 : 0)); });
    const re = ap(mk('g', {}, g), w(150), null); use(re, 'persona', 560, 250, 1.8); corona(re, 560, 64, 1.0); tx(g, 560, 300, 'NUEVO REY', 30, RO, { f: 'Mono' });
    ap(tx(g, 0, -280, 'LOS HEBREOS CRECEN', 66, CR), w(129), w(141));
    const fr = ap(tarjeta(g, -100, -60, 900, 120, MOR), w(150), null); tx(fr, 0, 16, '«QUE NO CONOCÍA A JOSÉ»', 50, CR); }
  // 6 · peligro → esclavos
  { const g = G(6, 480); suelo(g, 250, '#B89A64');
    use(g, 'persona', -520, 250, 1.6); corona(g, -520, 102, 0.9); const p = ap(tarjeta(g, -200, -40, 320, 120, RO), w(170), null); tx(p, 0, 16, '¿PELIGRO?', 54, RO);
    const es = ap(mk('g', {}, g), w(186), null); for (let i = 0; i < 4; i++) { use(es, 'persona', 120 + i * 120, 250, 1.05); mk('path', { d: `M${100 + i * 120} 210 h40`, stroke: '#6A6A74', 'stroke-width': 10 }, es); }
    const ca = ap(mk('g', {}, g), w(191), null); use(ca, 'persona', 640, 250, 1.4); mk('path', { d: 'M600 120 L560 40', stroke: '#5A3A1A', 'stroke-width': 10, 'stroke-linecap': 'round' }, ca); tx(ca, 640, 300, 'CAPATAZ', 28, RO, { f: 'Mono' });
    ap(tx(g, 0, -280, '¿Y SI SE UNEN A NUESTROS ENEMIGOS?', 52, CR), w(171), w(183)); ap(tx(g, 0, -280, 'LOS CONVIERTE EN ESCLAVOS', 62, RO), w(183), null); }
  // 7 · Pitón y Ramsés
  { const g = G(7, 480); suelo(g, 250, '#C8A86A');
    const ci = (x, s, a) => { const c = ap(mk('g', { transform: `translate(${x} 250)` }, g), a, null); for (let i = 0; i < 4; i++) mk('rect', { x: -200 + i * 100, y: -120 - (i % 2) * 40, width: 90, height: 120 + (i % 2) * 40, fill: '#B88A50', stroke: '#6A4A20', 'stroke-width': 3 }, c); mk('rect', { x: -220, y: -40, width: 440, height: 40, fill: '#9A6A3A' }, c); tx(c, 0, 60, s, 40, AC); return c; };
    ci(-330, 'PITÓN', w(203)); ci(330, 'RAMSÉS', w(205));
    ap(tx(g, 0, -280, 'CIUDADES ALMACÉN', 72, CR), w(197), w(210)); ap(tx(g, 0, -280, 'BARRO, LADRILLOS Y CAMPO', 62, RO), w(214), null); }
  // 8 · cómo se hacía un ladrillo
  { const g = G(8, 480); suelo(g, 250, '#A8905A');
    const pasos = [['BARRO DEL NILO', w(234)], ['+ PAJA PICADA', w(238)], ['MOLDE DE MADERA', w(244)], ['SECAR AL SOL', w(252)]];
    pasos.forEach(([s, a], i) => { const c = ap(tarjeta(g, -600 + i * 400, -60, 340, 280, AC), a, null); tx(c, 0, 110, s, 28, CR, { f: 'Mono' });
      if (i === 0) mk('ellipse', { cx: 0, cy: 0, rx: 100, ry: 50, fill: '#6A4A2A' }, c);
      if (i === 1) { mk('ellipse', { cx: 0, cy: 10, rx: 100, ry: 50, fill: '#6A4A2A' }, c); for (let k = 0; k < 9; k++) mk('path', { d: `M${-70 + k * 17} ${-10 + (k % 3) * 12} l20 -8`, stroke: '#E8C870', 'stroke-width': 4 }, c); }
      if (i === 2) { mk('rect', { x: -90, y: -40, width: 180, height: 80, fill: 'none', stroke: '#8A5A30', 'stroke-width': 12 }, c); ladrillo(c, 0, 0, 1.2); }
      if (i === 3) { mk('circle', { cx: 80, cy: -60, r: 34, fill: 'url(#g-sol)' }, c); ladrillo(c, -40, 10, 1.0); ladrillo(c, 40, 30, 0.9); } });
    const mi = ap(mk('g', {}, g), w(255), null); for (let i = 0; i < 16; i++) ladrillo(mi, -720 + (i % 8) * 110 + (Math.floor(i / 8) % 2) * 55, 210 - Math.floor(i / 8) * 50, 1.0);
    ap(tx(g, 0, -280, 'UN LADRILLO DE ADOBE', 66, AC), w(227), w(255)); ap(tx(g, 0, -280, 'MILES Y MILES', 72, CR), w(255), null); }
  // 9 · más se multiplican
  { const g = G(9, 480); suelo(g, 250, '#B89A64');
    const gr = mk('g', {}, g); const ps = []; for (let i = 0; i < 30; i++) ps.push(use(gr, 'persona', -700 + (i % 15) * 100, 250 - Math.floor(i / 15) * 70, 0.7 - Math.floor(i / 15) * 0.1));
    frame.push((t) => { const k = S(t, w(269), w(276)); ps.forEach((p, i) => p.setAttribute('opacity', i < 8 + 22 * k ? 1 : 0)); });
    const fl = ap(mk('g', {}, g), w(269), null); tx(fl, -300, -40, 'OPRESIÓN ↑', 56, RO); tx(fl, 300, -40, 'POBLACIÓN ↑', 56, VE);
    ap(tx(g, 0, -280, 'EL PLAN NO FUNCIONA', 70, CR), w(264), null); }
  // 10 · las parteras
  { const g = G(10, 480); suelo(g, 250, '#A8906A');
    use(g, 'persona', -520, 250, 1.6); corona(g, -520, 102, 0.9); tx(g, -520, 300, 'FARAÓN', 28, GR, { f: 'Mono' });
    const pa = ap(mk('g', {}, g), w(286), null); use(pa, 'mujer', 160, 250, 1.5); use(pa, 'mujer', 380, 250, 1.5);
    ap(tx(g, 160, 300, 'SIFRÁ', 34, AC), w(295), null); ap(tx(g, 380, 300, 'FUÁ', 34, AC), w(297), null);
    const o = ap(tarjeta(g, -80, -60, 640, 120, RO), w(307), null); tx(o, 0, 14, 'ORDEN: MATAR A LOS NIÑOS', 38, RO);
    ap(tx(g, 0, -280, 'DOS PARTERAS HEBREAS', 66, CR), w(284), null); }
  // 11 · no obedecen
  { const g = G(11, 480); suelo(g, 250, '#A8906A');
    use(g, 'persona', -520, 250, 1.6); corona(g, -520, 102, 0.9);
    const pa = mk('g', {}, g); use(pa, 'mujer', 160, 250, 1.5); use(pa, 'mujer', 380, 250, 1.5); halo(pa, 270, 120, 200);
    ap(tx(g, 270, 60, '✗ NO OBEDECEN', 54, VE), w(319), null);
    const ex = ap(tarjeta(g, -80, -110, 860, 130, MOR), w(335), null); tx(ex, 0, -6, '«LAS HEBREAS SON FUERTES:', 36, CR); tx(ex, 0, 40, 'DAN A LUZ ANTES DE QUE LLEGUEMOS»', 36, CR);
    ap(tx(g, 0, -280, 'UNA EXCUSA CASI IRÓNICA', 62, AC), w(329), null); }
  // 12 · el faraón sin nombre
  { const g = G(12);
    const a = ap(tarjeta(g, -330, 0, 480, 300, GR), w(358), null); tx(a, 0, -60, 'EL FARAÓN', 46, GR); tx(a, 0, 20, '¿NOMBRE?', 40, GR); tx(a, 0, 100, '✗', 70, RO);
    const b = ap(tarjeta(g, 330, 0, 480, 300, AC), w(363), null); tx(b, 0, -60, 'LAS PARTERAS', 46, AC); tx(b, 0, 20, 'SIFRÁ Y FUÁ', 40, CR); tx(b, 0, 100, '✓', 70, VE);
    ap(tx(g, 0, -280, 'FÍJATE EN UN DETALLE', 66, CR), w(351), w(368)); ap(tx(g, 0, -280, 'RECUERDA A QUIENES DIJERON NO', 56, AC), w(368), null); }
  // 13 · la orden: al río
  { const g = G(13, 480); mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#1A0A0A', opacity: 0.35 }, g); rio(g, 130, 260); juncos(g, -900, -600, 140);
    const o = ap(tarjeta(g, 0, -70, 1000, 150, RO), w(379), null); tx(o, 0, -10, '«TODO NIÑO QUE NAZCA,', 44, CR); tx(o, 0, 44, 'ECHADLO AL RÍO»', 44, RO);
    ap(tx(g, 0, -280, 'LA ORDEN MÁS DURA', 70, RO), w(376), null); }
  // 14 · casa hebrea: Amram y Jocabed
  { const g = G(14, 480); suelo(g, 250, '#8A7A54');
    const ca = mk('g', { transform: 'translate(-480 250)' }, g); mk('rect', { x: -170, y: -200, width: 340, height: 200, fill: '#B89A6A', stroke: '#6A5A3A', 'stroke-width': 4 }, ca); mk('rect', { x: -40, y: -110, width: 80, height: 110, fill: '#3A2A1A' }, ca); mk('rect', { x: -190, y: -220, width: 380, height: 24, fill: '#8A7A54' }, ca);
    tx(g, -480, 300, 'CASA HEBREA · DELTA', 26, CR, { f: 'Mono' });
    const pd = ap(mk('g', {}, g), w(412), null); use(pd, 'persona', 120, 250, 1.4); use(pd, 'mujer', 300, 250, 1.4);
    ap(tx(g, 120, 300, 'AMRAM', 32, AC), w(432), null); ap(tx(g, 300, 300, 'JOCABED', 32, AC), w(434), null);
    const tr = ap(tarjeta(g, 210, -80, 380, 110, MOR), w(419), null); tx(tr, 0, 14, 'TRIBU DE LEVÍ', 40, MOR);
    ap(tx(g, 0, -280, 'PRIMERA PARADA', 70, AC), w(401), null); }
  // 15 · tres meses escondido
  { const g = G(15, 480); mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A18', opacity: 0.4 }, g); suelo(g, 250, '#6A5A44');
    const ma = mk('g', {}, g); use(ma, 'mujer', -120, 250, 1.6); use(ma, 'bebe', -70, 120, 0.9);
    const cal = ap(mk('g', { transform: 'translate(360 -20)' }, g), w(446), null); for (let i = 0; i < 3; i++) { const c = mk('g', { transform: `translate(${(i - 1) * 150} 0)` }, cal); mk('rect', { x: -60, y: -70, width: 120, height: 140, rx: 10, fill: '#F3EEE6' }, c); mk('rect', { x: -60, y: -70, width: 120, height: 36, rx: 10, fill: RO }, c); tx(c, 0, 40, String(i + 1), 60, '#2A2A2A'); }
    ap(tx(g, 360, 140, '3 MESES ESCONDIDO', 40, AC), w(447), null);
    ap(tx(g, 0, -280, 'NO SE PUEDE ESCONDER SIEMPRE', 56, CR), w(449), null); }
  // 16 · el papiro
  { const g = G(16, 480); rio(g, 190, 240); juncos(g, -1000, -500, 200);
    const us = [['CUERDAS', w(486)], ['SANDALIAS', w(487)], ['BARCAS', w(488)], ['PAPEL', w(492)]];
    us.forEach(([s, a], i) => { const c = ap(tarjeta(g, -60 + i * 240, -40, 210, 150, AC), a, null); tx(c, 0, 14, s, 30, CR); });
    ap(tx(g, 0, -280, 'UNA CESTA DE PAPIRO', 68, AC), w(460), w(467)); ap(tx(g, 0, -280, 'EL PAPIRO SERVÍA PARA TODO', 58, CR), w(467), null); }
  // 17 · betún y brea; entre los juncos
  { const g = G(17, 480); rio(g, 150, 260); juncos(g, -900, -300, 160); juncos(g, 300, 900, 160);
    const ce = mk('g', {}, g); use(ce, 'cesta', 0, 0, 2.2); const bb = ap(use(ce, 'bebe', 0, -16, 1.2), w(509), null);
    const be = ap(mk('ellipse', { cx: 0, cy: 50, rx: 150, ry: 26, fill: '#1A1410', opacity: 0.7 }, ce), w(505), null);
    frame.push((t) => { const k = C.inOut(S(t, w(513), w(518))); ce.setAttribute('transform', `translate(0 ${(-120 + 290 * k + 6 * Math.sin(t * 2)).toFixed(1)})`); });
    ap(tx(g, -420, -60, 'BETÚN Y BREA', 44, AC), w(505), null); ap(tx(g, 420, -60, 'ENTRE LOS JUNCOS', 44, VE), w(516), null);
    ap(tx(g, 0, -280, 'LA MADRE TRENZA LA CESTA', 62, CR), w(497), null); }
  // 18 · tevá = arca
  { const g = G(18);
    const t1 = ap(tx(g, 0, -20, 'TEVÁ', 130, AC), w(538), null); ap(tx(g, 0, 50, 'תֵּבָה', 56, MOR), w(538), null);
    const a = ap(mk('g', {}, g), w(549), null); use(a, 'arca', -400, 170, 0.9); tx(a, -400, 270, 'ARCA DE NOÉ', 34, CR, { f: 'Mono' });
    const b = ap(mk('g', {}, g), w(559), null); use(b, 'cesta', 400, 170, 1.2); use(b, 'bebe', 400, 156, 0.7); tx(b, 400, 270, 'CESTA DE MOISÉS', 34, CR, { f: 'Mono' });
    ap(tx(g, 0, 200, '=', 90, AC), w(540), null);
    ap(tx(g, 0, -280, 'UNA JOYA DEL TEXTO HEBREO', 60, CR), w(524), null); }
  // 19 · Miriam mira; baja la hija del faraón
  { const g = G(19, 480); rio(g, 170, 240); juncos(g, -300, 100, 180);
    use(g, 'cesta', -100, 200, 1.4);
    const mi = mk('g', {}, g); use(mi, 'mujer', -680, 170, 1.1); tx(g, -680, 220, 'MIRIAM', 30, AC, { f: 'Mono' });
    const pr = ap(mk('g', {}, g), w(595), null); use(pr, 'mujer', 460, 170, 1.5); corona(pr, 460, -14, 0.6); use(pr, 'mujer', 600, 170, 1.2); use(pr, 'mujer', 700, 170, 1.2); tx(pr, 460, 220, 'HIJA DEL FARAÓN', 28, ORO, { f: 'Mono' });
    ap(tx(g, 0, -280, 'SU HERMANA MIRA DESDE LEJOS', 58, CR), w(577), w(595)); ap(tx(g, 0, -280, 'BAJA A BAÑARSE AL RÍO', 62, AC), w(595), null); }
  // 20 · abre la cesta: el niño llora
  { const g = G(20, 480); rio(g, 190, 220);
    const pr = mk('g', {}, g); use(pr, 'mujer', 220, 250, 1.7); corona(pr, 220, 40, 0.7);
    const ce = mk('g', {}, g); use(ce, 'cesta', -120, 200, 1.8); use(ce, 'bebe', -120, 182, 1.0);
    const la = ap(mk('g', {}, g), w(615), null); [0, 1].forEach((i) => mk('path', { d: `M${-170 + i * 26} 110 q-6 16 0 26 q6 -10 0 -26 Z`, fill: AZ }, la));
    ap(tx(g, 0, -40, '«ES UNO DE LOS NIÑOS HEBREOS»', 46, CR), w(620), null);
    ap(tx(g, 0, -280, 'EL NIÑO LLORA', 72, AC), w(611), null); }
  // 21 · la jugada: la nodriza es su madre
  { const g = G(21, 480); suelo(g, 250, '#B8A070');
    use(g, 'mujer', -480, 250, 1.6); corona(g, -480, 64, 0.7); tx(g, -480, 300, 'PRINCESA', 28, ORO, { f: 'Mono' });
    use(g, 'mujer', -200, 250, 1.1); tx(g, -200, 300, 'MIRIAM', 28, AC, { f: 'Mono' });
    const ma = ap(mk('g', {}, g), w(666), null); use(ma, 'mujer', 200, 250, 1.5); use(ma, 'bebe', 250, 130, 0.9); halo(ma, 200, 120, 140); tx(ma, 200, 300, 'SU PROPIA MADRE', 28, VE, { f: 'Mono' });
    const mo = ap(mk('g', { transform: 'translate(500 40)' }, g), w(680), null); for (let i = 0; i < 6; i++) mk('circle', { cx: (i % 3) * 36 - 36, cy: -Math.floor(i / 3) * 16, r: 16, fill: ORO, stroke: '#8A6A20', 'stroke-width': 2 }, mo); tx(mo, 0, 60, 'SUELDO DEL PALACIO', 26, ORO, { f: 'Mono' });
    ap(tx(g, 0, -280, 'LA JUGADA MÁS INTELIGENTE', 62, AC), w(629), w(645)); ap(tx(g, 0, -280, '¿UNA NODRIZA HEBREA?', 66, CR), w(645), w(666)); ap(tx(g, 0, -280, '¡ES SU MADRE!', 72, VE), w(666), null); }
  // 22 · adopción y nombre
  { const g = G(22, 480); palacio(g, 0, 250, 1.3);
    use(g, 'mujer', -500, 250, 1.6); corona(g, -500, 64, 0.7); const ni = ap(mk('g', {}, g), w(690), null); use(ni, 'persona', -330, 250, 0.9);
    const n = ap(tarjeta(g, 300, -60, 560, 160, MOR), w(707), null); tx(n, 0, -6, 'MOISÉS', 66, AC); tx(n, 0, 50, '«DE LAS AGUAS LO SAQUÉ»', 32, CR);
    ap(tx(g, 0, -280, 'LA PRINCESA LO ADOPTA', 66, CR), w(693), null); }
  // 23 · el nombre: hebreo y egipcio
  { const g = G(23);
    const a = ap(tarjeta(g, -330, 0, 520, 320, MOR), w(715), null); tx(a, 0, -80, 'HEBREO', 34, MOR, { f: 'Mono' }); tx(a, 0, -10, 'MOSHÉ', 60, CR); tx(a, 0, 60, '≈ MASHÁ', 44, AC); tx(a, 0, 115, '«SACAR»', 32, GR);
    const b = ap(tarjeta(g, 330, 0, 520, 320, AC), w(728), null); tx(b, 0, -80, 'EGIPCIO', 34, AC, { f: 'Mono' }); tx(b, 0, -10, 'MOSE', 60, CR); tx(b, 0, 60, '«HIJO, NACIDO»', 36, AC); tx(b, 0, 115, 'TUTMOSIS · RAMSÉS', 28, GR);
    ap(tx(g, 0, 230, 'JUEGO DE PALABRAS', 46, VE), w(758), null);
    ap(tx(g, 0, -280, '¿DE DÓNDE VIENE EL NOMBRE?', 60, CR), w(715), null); }
  // 24 · el palacio: príncipe egipcio
  { const g = G(24, 480); mapa(G(24, 540)).setAttribute('opacity', 0); palacio(g, 0, 250, 1.6);
    const pr = ap(mk('g', {}, g), w(771), null); use(pr, 'persona', 520, 250, 1.6); corona(pr, 520, 82, 0.8); tx(pr, 520, 300, 'PRÍNCIPE', 30, ORO, { f: 'Mono' });
    const sil = ap(tarjeta(g, -560, -60, 380, 120, GR), w(779), null); tx(sil, 0, 14, 'AÑOS EN SILENCIO', 34, GR);
    ap(tx(g, 0, -280, 'SEGUNDA PARADA: EL PALACIO', 60, AC), w(765), null); }
  // 25 · mata al egipcio
  { const g = G(25, 480); suelo(g, 250, '#D0B070');
    for (let i = 0; i < 8; i++) ladrillo(g, -760 + i * 70, 230 - (i % 2) * 20, 0.6);
    const eg = mk('g', {}, g); use(eg, 'persona', 60, 250, 1.4); mk('path', { d: 'M90 130 L140 60', stroke: '#5A3A1A', 'stroke-width': 10, 'stroke-linecap': 'round' }, eg); tx(g, 60, 300, 'EGIPCIO', 28, RO, { f: 'Mono' });
    use(g, 'persona', 260, 250, 1.1, 'rotate(20)'); tx(g, 260, 300, 'HEBREO', 28, CR, { f: 'Mono' });
    const mo = mk('g', {}, g); use(mo, 'persona', -300, 250, 1.5); tx(g, -300, 300, 'MOISÉS', 30, AC, { f: 'Mono' });
    const oj = ap(mk('g', {}, g), w(816), w(828)); tx(oj, -300, 40, '← →', 50, CR);
    frame.push((t) => { const k = C.in(S(t, w(828), w(831))); eg.setAttribute('opacity', (1 - 0.9 * k).toFixed(2)); });
    ap(tx(g, 0, -280, 'VE SUS TRABAJOS FORZADOS', 62, CR), w(792), w(828)); ap(tx(g, 0, -280, 'LO ESCONDE EN LA ARENA', 64, RO), w(828), null); }
  // 26 · el secreto se sabe; huye
  { const g = G(26, 480); suelo(g, 250, '#D0B070');
    const q = ap(tarjeta(g, -200, -60, 860, 130, RO), w(852), null); tx(q, 0, -4, '«¿VAS A MATARME', 40, CR); tx(q, 0, 44, 'COMO MATASTE AL EGIPCIO?»', 40, CR);
    const mo = mk('g', {}, g); use(mo, 'persona', 0, 0, 1.4);
    frame.push((t) => { const k = C.inOut(S(t, w(876), w(879))); mo.setAttribute('transform', `translate(${(-200 + 900 * k).toFixed(0)} 250)`); });
    ap(tx(g, 0, -280, 'EL SECRETO YA SE SABE', 64, CR), w(867), w(876)); ap(tx(g, 0, -280, 'MOISÉS HUYE', 76, AC), w(876), null); }
  // 27 · tercera parada: Madián en el mapa
  { const g = G(27); mapa(g); marca(g, P_PAL, 'EGIPTO', ORO);
    traza(mk('path', { d: `M${P_PAL} Q0 -140 ${P_POZ}`, stroke: AC, 'stroke-width': 8, fill: 'none' }, g), w(883), w(904));
    ap(marca(g, P_POZ, 'MADIÁN', VE), w(892), null);
    const km = ap(tarjeta(g, 0, 210, 480, 90, AC), w(906), null); tx(km, 0, 14, 'CIENTOS DE KM A PIE', 34, AC);
    ap(tx(g, 0, -290, 'TERCERA PARADA: EL DESIERTO', 58, AC), w(879), null); }
  // 28 · el pozo y las siete hermanas
  { const g = G(28, 480); suelo(g, 250, '#D8B878'); pozo(g, 0, 250, 1.3);
    use(g, 'persona', -180, 250, 1.3); tx(g, -180, 300, 'MOISÉS', 28, AC, { f: 'Mono' });
    const he = ap(mk('g', {}, g), w(925), null); for (let i = 0; i < 7; i++) use(he, 'mujer', 240 + i * 80, 250, 1.0);
    const ov = ap(mk('g', {}, g), w(934), null); for (let i = 0; i < 3; i++) use(ov, 'oveja', -720 + i * 120, 250, 0.7);
    const pa = ap(mk('g', {}, g), w(942), w(951)); use(pa, 'persona', -460, 250, 1.2); use(pa, 'persona', -380, 250, 1.2); tx(pa, -420, 300, 'PASTORES', 26, RO, { f: 'Mono' });
    ap(tx(g, 0, -280, 'SIETE HERMANAS EN EL POZO', 62, CR), w(925), w(947)); ap(tx(g, 0, -280, 'MOISÉS LAS DEFIENDE', 66, VE), w(947), null); }
  // 29 · el patrón del pozo
  { const g = G(29);
    const cs = [['REBECA', 'ESPOSA DE ISAAC', w(974)], ['RAQUEL', 'ESPOSA DE JACOB', w(981)], ['SÉFORA', 'ESPOSA DE MOISÉS', w(985)]];
    cs.forEach(([n, d, a], i) => { const c = ap(tarjeta(g, -440 + i * 440, 0, 400, 300, i === 2 ? AC : MOR), a, null); pozo(c, 0, 40, 0.6); tx(c, 0, 90, n, 44, CR); tx(c, 0, 130, d, 22, GR, { f: 'Mono' }); });
    ap(tx(g, 0, -280, 'UNA BODA JUNTO A UN POZO', 62, CR), w(956), w(985)); ap(tx(g, 0, -280, 'UN PATRÓN CONOCIDO', 66, AC), w(985), null); }
  // 30 · Séfora, Guersón; pastor
  { const g = G(30, 480); suelo(g, 250, '#C8A870'); use(g, 'tienda', -560, 250, 1.6);
    use(g, 'persona', -200, 250, 1.4); tx(g, -200, 300, 'MOISÉS', 28, AC, { f: 'Mono' });
    const se = ap(mk('g', {}, g), w(1008), null); use(se, 'mujer', 0, 250, 1.3); tx(se, 0, 300, 'SÉFORA', 28, VE, { f: 'Mono' });
    const gu = ap(mk('g', {}, g), w(1021), null); use(gu, 'bebe', 160, 210, 0.8); tx(gu, 160, 300, 'GUERSÓN', 28, AZ, { f: 'Mono' });
    const ov = ap(mk('g', {}, g), w(1030), null); for (let i = 0; i < 4; i++) use(ov, 'oveja', 380 + i * 110, 250, 0.75);
    const g2 = ap(tarjeta(g, 260, -80, 640, 110, MOR), w(1025), null); tx(g2, 0, 14, '«SOY FORASTERO EN TIERRA EXTRANJERA»', 28, CR);
    ap(tx(g, 0, -280, 'DE PRÍNCIPE A PASTOR', 70, AC), w(1030), null); }
  // 31 · Sargón de Acad (hipótesis)
  { const g = G(31);
    const a = ap(tarjeta(g, -340, 10, 520, 380, MOR), w(1048), null); use(a, 'cesta', 0, -20, 1.3); use(a, 'bebe', 0, -34, 0.7); tx(a, 0, 90, 'MOISÉS', 44, CR); tx(a, 0, 140, 'ÉXODO 2', 28, MOR, { f: 'Mono' });
    const b = ap(tarjeta(g, 340, 10, 520, 380, VE), w(1059), null); use(b, 'tablilla', 0, -40, 0.7); tx(b, 0, 90, 'SARGÓN DE ACAD', 40, CR); tx(b, 0, 140, 'COPIA ≈ SIGLO VII a. C.', 26, VE, { f: 'Mono' });
    ap(tx(g, 0, -100, '≈', 80, AC), w(1110), null);
    ap(tx(g, 0, -280, 'SEPAREMOS RELATO E HISTORIA', 58, CR), w(1041), w(1122)); ap(tx(g, 0, -280, 'ES UNA HIPÓTESIS', 70, VE), w(1122), null); }
  // 32 · Pi-Ramsés y Pitón
  { const g = G(32); mapa(g);
    const pr = ap(mk('g', {}, g), w(1135), null); marca(pr, [-300, -110], 'PI-RAMSÉS', AZ); tx(pr, -300, -40, 'QANTIR', 22, GR, { f: 'Mono', keep: 1 });
    const pi = ap(mk('g', {}, g), w(1170), null); marca(pi, [-250, -30], 'PITÓN ?', GR); marca(pi, [-180, 10], '?', GR);
    const n = ap(tarjeta(g, 300, 200, 560, 110, AC), w(1161), null); tx(n, 0, 14, 'NO FECHA EL ÉXODO', 38, AC);
    ap(tx(g, 0, -290, 'LAS CIUDADES', 66, CR), w(1128), null); }
  // 33 · tumba de Rejmira
  { const g = G(33);
    mk('rect', { x: -760, y: -180, width: 1520, height: 470, rx: 20, fill: '#9A6E44', stroke: '#5A3A1A', 'stroke-width': 6 }, g);
    for (let i = 0; i < 5; i++) { const f = mk('g', { transform: `translate(${-560 + i * 280} 160) scale(1.1)` }, g); use(f, 'persona', 0, 0, 1.0); }
    const ld = ap(mk('g', {}, g), w(1209), null); for (let i = 0; i < 10; i++) ladrillo(ld, -620 + i * 130, 240, 0.8);
    const pt = ap(mk('g', {}, g), w(1196), null); mk('rect', { x: -420, y: -168, width: 840, height: 64, rx: 14, fill: 'rgba(16,12,8,.85)' }, pt); tx(pt, 0, -124, 'PINTURA · TEBAS · HACE ≈ 3400 AÑOS', 32, AC, { keep: 1 });
    ap(tx(g, 0, -280, 'TUMBA DE REJMIRA', 72, AC), w(1186), w(1213)); ap(tx(g, 0, -280, 'NO SON LOS HEBREOS', 64, CR), w(1213), null); }
  // 34 · estela de Merneptah
  { const g = G(34);
    const es = mk('g', { transform: 'translate(-300 40)' }, g); mk('path', { d: 'M-160 260 V-160 Q0 -300 160 -160 V260 Z', fill: '#4A4A54', stroke: '#2A2A30', 'stroke-width': 6 }, es); for (let i = 0; i < 11; i++) mk('path', { d: `M-120 ${-120 + i * 34} H120`, stroke: '#8A8A9A', 'stroke-width': 4, 'stroke-dasharray': '14 8' }, es);
    const hl = ap(mk('rect', { x: -130, y: 130, width: 260, height: 40, fill: 'none', stroke: AC, 'stroke-width': 6 }, es), w(1233), null);
    const n = ap(tarjeta(g, 330, -40, 560, 220, AC), w(1233), null); tx(n, 0, -20, '«ISRAEL»', 70, AC); tx(n, 0, 50, '≈ 1208 a. C.', 40, CR);
    const c = ap(tarjeta(g, 330, 190, 560, 110, RO), w(1266), null); tx(c, 0, 14, 'SALIDA DE EGIPTO: SIN PRUEBA DIRECTA', 26, CR);
    ap(tx(g, 0, -280, 'PRIMERA VEZ FUERA DE LA BIBLIA', 56, CR), w(1225), null); }
  // 35 · el mapa completo
  { const g = G(35); mapa(g);
    ap(marca(g, P_RIO, 'NILO', AZ), w(1288), null); ap(marca(g, P_PAL, 'PALACIO', ORO), w(1290), null); ap(marca(g, P_POZ, 'MADIÁN', VE), w(1296), null);
    traza(mk('path', { d: `M${P_RIO} L${P_PAL}`, stroke: AC, 'stroke-width': 8, fill: 'none' }, g), w(1287), w(1290));
    traza(mk('path', { d: `M${P_PAL} Q0 -140 ${P_POZ}`, stroke: AC, 'stroke-width': 8, fill: 'none' }, g), w(1291), w(1296));
    const r = ap(tarjeta(g, 0, 230, 900, 90, AC), w(1300), null); tx(r, 0, 14, 'BEBÉ → PRÍNCIPE → FUGITIVO', 40, AC);
    ap(tx(g, 0, -290, 'VOLVAMOS AL MAPA', 66, CR), w(1284), null); }
  // 36 · Dios oyó
  { const g = G(36, 480); mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A18', opacity: 0.45 }, g); suelo(g, 250, '#8A7A54');
    for (let i = 0; i < 6; i++) use(g, 'persona', -560 + i * 110, 250, 1.0);
    const lu = ap(mk('g', {}, g), w(1330), null); halo(lu, 300, -120, 260); mk('path', { d: 'M300 -120 L-300 200', stroke: 'rgba(255,230,160,.25)', 'stroke-width': 120 }, lu);
    const v = ap(tarjeta(g, 300, 60, 600, 130, MOR), w(1330), null); tx(v, 0, -4, '«DIOS OYÓ SU GEMIDO', 36, CR); tx(v, 0, 44, 'Y SE ACORDÓ DE SU PACTO»', 36, CR);
    ap(tx(g, 0, -280, 'EL REY MUERE', 70, CR), w(1315), w(1323)); ap(tx(g, 0, -280, 'EL ÚLTIMO VERSÍCULO', 64, AC), w(1323), null); }
  // 37 · próximo: la zarza; comentarios; suscríbete
  { const g = G(37);
    const za = ap(mk('g', { transform: 'translate(-330 150)' }, g), w(1353), null); for (let i = 0; i < 9; i++) mk('path', { d: `M0 0 Q${-60 + i * 15} -80 ${-80 + i * 20} -160`, stroke: '#4A3A20', 'stroke-width': 8, fill: 'none' }, za);
    const fu = mk('g', {}, za); const ll = []; for (let i = 0; i < 7; i++) ll.push(mk('path', { fill: i % 2 ? '#FFC23B' : '#FF6A3A', opacity: 0.85 }, fu));
    frame.push((t) => ll.forEach((p, i) => { const x = -80 + i * 26, h = 90 + 30 * Math.sin(t * 6 + i * 1.7); p.setAttribute('d', `M${x - 22} -120 Q${x} ${-120 - h} ${x + 22} -120 Z`); }));
    tx(za, 0, 70, 'LA ZARZA ARDIENTE', 40, AC);
    ap(tx(g, -330, -200, 'PRÓXIMO EPISODIO', 40, MOR, { f: 'Mono', keep: 1 }), w(1340), null);
    const co = ap(tarjeta(g, 330, -60, 560, 150, AZ), w(1360), null); tx(co, 0, -6, '¿QUÉ HISTORIA DE MOISÉS', 32, CR); tx(co, 0, 40, 'QUIERES VER? 💬', 32, AZ);
    const sus = ap(mk('g', { transform: 'translate(330 140)' }, g), w(1383) - 0.6, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(1383), w(1383) + 0.4)); sus.setAttribute('transform', `translate(330 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(1383) + 0.1, 'click', 0.6); X.sonido(w(1340), 'notificacion', 0.4); }

  // ===== cámara =====
  const ini = SC.map((s, i) => i ? w(s) - 0.5 : 0);
  const fin = ini.slice(1).concat([X.dur]);
  const cam = [{ t: 0, x: CX(0), y: 560, z: 0.98, r: -0.3, rx: 2, ry: -3 }];
  ini.forEach((a, i) => {
    if (i) cam.push({ t: a, x: CX(i), y: 540, z: 1.0, r: i % 2 ? 0.25 : -0.25, rx: 2, ry: i % 2 ? 3 : -3, dur: 1.1 });
    if (fin[i] - a > 6) cam.push({ t: a + 3.6, x: CX(i) + (i % 2 ? 30 : -30), y: 535, z: 1.04, r: 0, rx: 1, ry: 0, dur: 3.2, q: 1 });
  });
  cam.sort((a, b) => a.t - b.t);
  SC.forEach((s, i) => { if (i) X.sonido(w(s) - 0.4, i % 2 ? 'whoosh' : 'swoosh', 0.35); });

  const BOLT = [{ a: w(24), b: w(35) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' }]; const EXS = ['contento', 'picaro', 'piensa', 'sorpresa', 'duda'], POS = ['explica', 'senala', 'explica', 'piensa'];
  { const fin0 = w(1340); for (let i = 2, k = 0; i < SC.length; i += 2, k++) { const a = w(SC[i]); if (a >= fin0 - 1.5) break; const j = i + 2; let b = j < SC.length ? w(SC[j]) - 0.3 : fin0 - 0.3; b = Math.min(b, fin0 - 0.3); BOLT.push({ a, b, x: 1770, s: 0.62, ex: EXS[k % 5], pose: POS[k % 4] }); } }
  BOLT.push({ a: w(1340), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'celebra', adios: w(1383) });
  const base = K.base({ cam, color: '#FFC23B', semilla: 2001,
    claves: ['cesta,', 'Moisés.', 'Éxodo.', 'mapa:', 'Gosén,', 'setenta', 'José.', 'esclavos.', 'Pitón', 'Ramsés.', 'adobe', 'paja', 'multiplican.', 'Sifrá', 'Fuá.', 'obedecen.', 'río.', 'Amram', 'Jocabed.', 'tres', 'papiro.', 'betún', 'tevá.', 'Noé,', 'Miriam.', 'llora.', 'nodriza', 'madre.', 'sueldo', 'adopta.', 'Moshé', 'mose', 'príncipe', 'arena.', 'huye.', 'Madián,', 'pozo.', 'Séfora,', 'Guersón,', 'Sargón', 'hipótesis,', 'Qantir.', 'Rejmira,', 'Merneptah,', 'pacto.', 'zarza', 'suscríbete.'],
    titular: [0, w(24) - 0.4],
    callouts: [['cBib', w(122), w(401) - 0.3], ['cBib2', w(401), w(1041) - 0.3], ['cHip', w(1051), w(1128) - 0.3], ['cArq', w(1128), w(1181) - 0.3], ['cHis', w(1181), w(1223) - 0.3], ['cHis2', w(1223), w(1284) - 0.3], ['cBib3', w(1310), w(1340) - 0.3]],
    bolt: BOLT });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
