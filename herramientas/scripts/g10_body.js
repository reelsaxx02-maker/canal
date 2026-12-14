X.listo(() => {
  const $ = K.$, mk = K.mk, S = X.seg, C = X.C;
  const P = X.TL.palabras, w = (i) => P[i].s;
  const CX = (i) => 960 + 2600 * i;
  const raiz = $('contenido');
  const G = (i, y = 540) => mk('g', { transform: `translate(${CX(i)} ${y})` }, raiz);
  const tx = (g, x, y, s, size, fill, o = {}) => { if (y < -240 && !o.keep) y += 70; const e = mk('text', { x, y, 'text-anchor': o.a || 'middle', class: 'wl', style: `font-size:${size}px;fill:${fill};font-weight:800;${o.f ? 'font-family:' + o.f + ';' : ''}` }, g); e.textContent = s; return e; };
  const use = (g, id, x, y, sc = 1, extra = '') => mk('use', { href: '#' + id, transform: `translate(${x} ${y}) scale(${sc}) ${extra}` }, g);
  const AP = []; const ap = (e, a, b) => { AP.push([e, a, b]); return e; };
  const AC = '#FFC23B', MOR = '#C08BFF', AZ = '#7FD4FF', VE = '#7BD88F', RO = '#FF6A5A', CR = '#F3EEE6', GR = '#B8B0A4', ORO = '#E8C04A';
  const frame = [];
  const SC = [0, 16, 31, 50, 80, 100, 115, 133, 161, 170, 192, 215, 237, 261, 285, 298, 319, 335, 367, 400, 416];
  const suelo = (g, y = 250, f = '#8A7A44') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const halo = (g, x, y, r = 70) => mk('circle', { cx: x, cy: y, r, fill: 'url(#g-halo)' }, g);
  const tunica = (g, x, y, sc = 1) => { const t = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('path', { d: 'M-40 -80 L-90 -50 L-70 -20 L-45 -35 L-50 80 H50 L45 -35 L70 -20 L90 -50 L40 -80 Q0 -60 -40 -80 Z', fill: '#C8402A', stroke: '#5A1A10', 'stroke-width': 3 }, t); [['#E8C04A', -20], ['#3A8AC8', 10], ['#7BD88F', 40]].forEach(([c, yy]) => mk('rect', { x: -48, y: yy, width: 96, height: 12, fill: c }, t)); return t; };
  const camello = (g, x, y, sc) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); const col = '#C89A5A';
    [-55, -25, 25, 55].forEach((lx) => mk('rect', { x: lx - 7, y: -70, width: 14, height: 70, rx: 6, fill: '#A87A40' }, c));
    mk('path', { d: 'M-80 -70 Q-80 -110 -50 -115 Q-30 -170 0 -120 Q25 -165 55 -115 Q80 -110 80 -75 Q80 -60 60 -60 H-60 Q-80 -60 -80 -70 Z', fill: col, stroke: '#6A4A20', 'stroke-width': 3 }, c);
    mk('path', { d: 'M70 -95 Q100 -120 100 -170 Q100 -185 115 -185 H130 Q140 -185 138 -172 Q120 -170 118 -150 Q115 -110 85 -75 Z', fill: col, stroke: '#6A4A20', 'stroke-width': 3 }, c);
    mk('circle', { cx: 124, cy: -178, r: 3, fill: '#2A1A0A' }, c); return c; };
  const vaca = (g, x, y, gorda, sc = 1) => { const v = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); const col = gorda ? '#D8A86A' : '#8A7A64'; const ry = gorda ? 34 : 18;
    [-30, -14, 14, 30].forEach((lx) => mk('rect', { x: lx - 4, y: -30, width: 8, height: 30, fill: col }, v)); mk('ellipse', { cx: 0, cy: -42, rx: 46, ry, fill: col, stroke: '#4A3A2A', 'stroke-width': 2 }, v); mk('ellipse', { cx: 50, cy: -56, rx: 16, ry: 12, fill: col, stroke: '#4A3A2A', 'stroke-width': 2 }, v); mk('path', { d: 'M44 -66 l-6 -10 M56 -66 l6 -10', stroke: '#E8DCC8', 'stroke-width': 3 }, v); return v; };
  const gavilla = (g, x, y, sc = 1, col = '#E8C04A') => { const gv = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); for (let i = -3; i <= 3; i++) mk('path', { d: `M0 0 L${i * 8} -110`, stroke: col, 'stroke-width': 6 }, gv); mk('rect', { x: -22, y: -50, width: 44, height: 12, fill: '#8A5A30' }, gv); return gv; };
  const granero = (g, x, y, sc = 1) => { const gr = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('path', { d: 'M-60 0 V-80 Q-60 -150 0 -150 Q60 -150 60 -80 V0 Z', fill: '#C8B080', stroke: '#6A5A3A', 'stroke-width': 4 }, gr); mk('rect', { x: -14, y: -40, width: 28, height: 40, fill: '#4A3A2A' }, gr); return gr; };
  const corona = (g, x, y, sc = 1) => { const c = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('path', { d: 'M-34 0 L-40 -50 Q0 -70 40 -50 L34 0 Z', fill: '#3A6AA8', stroke: ORO, 'stroke-width': 4 }, c); for (let i = 0; i < 4; i++) mk('rect', { x: -38 + i * 20, y: -46, width: 6, height: 44, fill: ORO }, c); return c; };

  // ===== 0 · gancho: hermanos inclinados ante el gobernador =====
  { const g = G(0, 480); suelo(g, 250, '#C8A86A');
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#2A1420', opacity: 0.3 }, g);
    const go = mk('g', {}, g); use(go, 'persona', 380, 250, 1.6); corona(go, 380, 82, 0.9); halo(go, 380, 120, 120);
    const her = []; for (let i = 0; i < 5; i++) { const h = mk('g', {}, g); use(h, 'persona', 0, 0, 1.2); her.push(h); }
    ap(tx(g, 0, -40, '¿SIN SABER QUIÉN ERA?', 64, AC), w(8), null);
    frame.push((t) => { const k = C.inOut(S(t, w(8), w(10) + 0.3)); her.forEach((h, i) => h.setAttribute('transform', `translate(${-560 + i * 130} 250) rotate(${(40 * k).toFixed(1)}) translate(0 ${(-10 * k).toFixed(1)})`)); });
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(17), null);
    ap(tx(g, 0, -100, 'EPISODIO 10 · EL ÚLTIMO DEL GÉNESIS', 40, MOR, { f: 'Mono' }), w(24), null);
    ap(tx(g, 0, 30, 'JOSÉ', 130, CR), w(30), null);
    const fila = ap(mk('g', { transform: 'translate(0 200)' }, g), w(24), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 9 ? AC : 'rgba(255,255,255,.18)', stroke: i === 9 ? AC : 'none', 'stroke-width': 5 }, fila));
    frame.push((t) => dots[9].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · el favorito y la túnica =====
  { const g = G(2, 480); suelo(g, 250);
    use(g, 'tienda', -680, 250, 1.3);
    use(g, 'persona', -380, 250, 1.4); tx(g, -380, 300, 'JACOB', 30, CR, { f: 'Mono' });
    const jo = mk('g', {}, g); use(jo, 'persona', -100, 250, 1.3); const tu = ap(tunica(jo, -100, 175, 0.85), w(44), null); tx(g, -100, 300, 'JOSÉ', 30, AC, { f: 'Mono' });
    const he = ap(mk('g', {}, g), w(46), null); for (let i = 0; i < 4; i++) use(he, 'persona', 260 + i * 110, 250, 1.15, 'scale(-1 1)');
    const ray = ap(mk('path', { d: 'M180 60 L210 20 L230 70 L260 30', stroke: RO, 'stroke-width': 9, fill: 'none' }, g), w(48), null);
    ap(tx(g, 0, -280, 'EL HIJO FAVORITO', 72, AC), w(31), w(46));
    ap(tx(g, 0, -280, 'SUS HERMANOS LO ODIAN', 66, RO), w(46), null);
  }
  // ===== 3 · los sueños =====
  { const g = G(3, 480);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A20', opacity: 0.45 }, g);
    const g1 = ap(mk('g', {}, g), w(57), null); suelo(g1, 250, '#6A6A34');
    const cen = gavilla(g1, -380, 250, 1.3, '#FFD84A'); halo(g1, -380, 180, 90);
    const otras = []; for (let i = 0; i < 6; i++) otras.push(gavilla(g1, -380 + Math.cos(Math.PI * (0.15 + i * 0.14)) * 280 - 0, 250, 1.0));
    const g2 = ap(mk('g', {}, g), w(68), null);
    mk('circle', { cx: 220, cy: -140, r: 60, fill: 'url(#g-sol)' }, g2); mk('path', { d: 'M420 -190 a54 54 0 1 0 0 100 a40 40 0 1 1 0 -100 Z', fill: '#F3EEE6' }, g2);
    const est = []; for (let i = 0; i < 11; i++) est.push(use(g2, 'estrella', 140 + (i % 6) * 80, -10 + Math.floor(i / 6) * 80, 0.9));
    ap(tx(g, 0, -280, 'JOSÉ CUENTA SUS SUEÑOS', 64, CR), w(51), w(67));
    ap(tx(g, 0, -280, 'SOL, LUNA Y 11 ESTRELLAS', 64, AC), w(67), null);
    frame.push((t) => { const k = C.inOut(S(t, w(62), w(64))); otras.forEach((o, i) => { const x = -380 + (i < 3 ? -1 : 1) * (130 + (i % 3) * 110); o.setAttribute('transform', `translate(${x} 250) rotate(${((i < 3 ? 1 : -1) * 30 * k).toFixed(1)})`); }); });
  }
  // ===== 4 · el pozo =====
  { const g = G(4, 480); suelo(g, 250, '#B8986A');
    const po = mk('g', { transform: 'translate(0 250)' }, g); mk('ellipse', { cx: 0, cy: 0, rx: 170, ry: 40, fill: '#1A1008', stroke: '#8A7A64', 'stroke-width': 14 }, po);
    const tu = ap(tunica(g, -460, 160, 1.0), w(92), null); ap(tx(g, -460, 300, 'LE QUITAN LA TÚNICA', 28, CR, { f: 'Mono' }), w(92), null);
    const jo = mk('g', {}, g); use(jo, 'persona', 0, 0, 1.2);
    const he = mk('g', {}, g); for (let i = 0; i < 4; i++) use(he, 'persona', 260 + i * 110, 250, 1.15, 'scale(-1 1)');
    ap(tx(g, 0, -280, 'LO TIRAN A UN POZO VACÍO', 64, RO), w(95), null);
    ap(tx(g, 0, -280, 'EN EL CAMPO', 64, CR), w(80), w(95));
    frame.push((t) => { const k = C.in(S(t, w(95), w(98))); jo.setAttribute('transform', `translate(0 ${(250 + 160 * k).toFixed(0)}) scale(1 ${(1 - 0.6 * k).toFixed(2)})`); jo.setAttribute('opacity', (1 - k).toFixed(2)); });
  }
  // ===== 5 · vendido; caravana a Egipto =====
  { const g = G(5, 480); suelo(g, 250, '#D0A86A');
    const mon = ap(mk('g', { transform: 'translate(-420 -40)' }, g), w(104), null); for (let i = 0; i < 20; i++) mk('circle', { cx: (i % 5) * 34 - 68, cy: -Math.floor(i / 5) * 14, r: 15, fill: '#D8D8E0', stroke: '#8A8A9A', 'stroke-width': 2 }, mon); tx(mon, 0, 70, '20 MONEDAS DE PLATA', 32, CR, { f: 'Mono' });
    const car = mk('g', {}, g); camello(car, 0, 0, 1.1); camello(car, -260, 0, 1.0); use(car, 'persona', 160, 0, 1.1); use(car, 'persona', -130, 0, 1.0);
    ap(tx(g, 0, -280, 'VENDIDO A UNOS MERCADERES', 62, CR), w(101), w(110));
    ap(tx(g, 0, -280, 'RUMBO A EGIPTO', 72, AC), w(110), null);
    frame.push((t) => { const k = S(t, w(105), w(115)); car.setAttribute('transform', `translate(${(-200 + 700 * k).toFixed(0)} 250)`); });
  }
  // ===== 6 · la túnica manchada =====
  { const g = G(6, 480); suelo(g, 250);
    use(g, 'tienda', 520, 250, 1.4);
    const tu = mk('g', {}, g); tunica(tu, -260, 120, 1.1); const ma = ap(mk('ellipse', { cx: -240, cy: 140, rx: 28, ry: 16, fill: '#7A1A10', opacity: 0.85 }, g), w(119), null);
    const ja = mk('g', {}, g); use(ja, 'persona', 160, 250, 1.4); tx(g, 160, 300, 'JACOB', 30, CR, { f: 'Mono' });
    const la = ap(mk('g', {}, g), w(124), null); [0, 1].forEach((i) => mk('path', { d: `M${150 + i * 22} 70 q-6 16 0 26 q6 -10 0 -26 Z`, fill: '#7FD4FF' }, la));
    ap(tx(g, 0, -280, 'JACOB CREE QUE HA MUERTO', 64, CR), w(123), null);
    ap(tx(g, 0, -280, 'SANGRE DE CABRITO', 64, RO), w(115), w(123));
  }
  // ===== 7 · Potifar y la cárcel =====
  { const g = G(7, 480);
    mk('rect', { x: -700, y: -150, width: 1400, height: 400, fill: '#C8B080', opacity: 0.25 }, g);
    for (let i = 0; i < 6; i++) mk('rect', { x: -620 + i * 250, y: -150, width: 40, height: 400, fill: '#A8987A', opacity: 0.5 }, g);
    suelo(g, 250, '#A8906A');
    const jo = mk('g', {}, g); use(jo, 'persona', 0, 250, 1.3); tx(g, 0, 300, 'JOSÉ', 30, AC, { f: 'Mono' });
    const ac = ap(mk('g', {}, g), w(152), null); use(ac, 'mujer', 360, 250, 1.3); mk('path', { d: 'M300 20 L250 0', stroke: RO, 'stroke-width': 8, 'stroke-linecap': 'round' }, ac); tx(ac, 400, 300, 'ACUSACIÓN FALSA', 28, RO, { f: 'Mono' });
    const re = ap(mk('g', {}, g), w(158), null); for (let i = 0; i < 6; i++) mk('rect', { x: -130 + i * 50, y: -60, width: 12, height: 320, fill: '#4A4A54' }, re); mk('rect', { x: -150, y: -70, width: 300, height: 20, fill: '#4A4A54' }, re);
    ap(tx(g, 0, -280, 'LA CASA DE POTIFAR', 70, CR), w(135), w(152));
    ap(tx(g, 0, -280, 'A LA CÁRCEL', 76, RO), w(158), null);
  }
  // ===== 8 · los sueños de los presos =====
  { const g = G(8, 480);
    for (let i = 0; i < 9; i++) mk('rect', { x: -600 + i * 150, y: -200, width: 16, height: 450, fill: '#4A4A54', opacity: 0.6 }, g);
    suelo(g, 250, '#5A5A54');
    use(g, 'persona', -300, 250, 1.2); use(g, 'persona', 300, 250, 1.2, 'scale(-1 1)'); use(g, 'persona', 0, 250, 1.3);
    const b1 = ap(tarjeta(g, -300, -20, 220, 110, AZ), w(162), null); use(b1, 'uvas', 0, 0, 0.7); const b2 = ap(tarjeta(g, 300, -20, 220, 110, AZ), w(164), null); use(b2, 'trigo', 0, 10, 0.7);
    ap(tx(g, 0, 70, '✓', 90, VE), w(169), null);
    ap(tx(g, 0, -280, 'INTERPRETA SUEÑOS', 70, CR), w(161), null);
  }
  // ===== 9 · el sueño del faraón =====
  { const g = G(9, 480);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A20', opacity: 0.4 }, g);
    mk('path', { d: 'M-1100 200 Q0 170 1100 200 V250 H-1100 Z', fill: '#2A5A88' }, g); suelo(g, 250, '#6A7A44');
    const gor = mk('g', {}, g); for (let i = 0; i < 7; i++) vaca(gor, -560 + i * 90, 250 - (i % 2) * 20, true, 0.95);
    const fla = ap(mk('g', {}, g), w(185), null); for (let i = 0; i < 7; i++) vaca(fla, 40 + i * 85, 250 - (i % 2) * 20, false, 0.95);
    ap(tx(g, -290, 60, '7 VACAS GORDAS', 40, AC), w(181), null); ap(tx(g, 300, 60, '7 VACAS FLACAS', 40, GR), w(185), null);
    ap(tx(g, 0, -280, 'EL SUEÑO DEL FARAÓN', 72, CR), w(170), null);
    frame.push((t) => { const k = S(t, w(188), w(192)); gor.setAttribute('opacity', (C.suave(S(t, w(181) - 0.2, w(181) + 0.2)) * (1 - k)).toFixed(2)); });
  }
  // ===== 10 · 7 + 7 años; guardar el grano =====
  { const g = G(10, 480); suelo(g, 250, '#C8A86A');
    const a = ap(tarjeta(g, -340, -40, 480, 200, VE), w(199), null); tx(a, 0, -10, '7 AÑOS', 60, VE); tx(a, 0, 50, 'DE ABUNDANCIA', 36, CR);
    const b = ap(tarjeta(g, 340, -40, 480, 200, RO), w(205), null); tx(b, 0, -10, '7 AÑOS', 60, RO); tx(b, 0, 50, 'DE HAMBRE', 36, CR);
    const gr = ap(mk('g', {}, g), w(210), null); for (let i = 0; i < 5; i++) granero(gr, -400 + i * 200, 250, 0.9);
    ap(tx(g, 0, -280, 'JOSÉ LO EXPLICA', 70, CR), w(192), w(210));
    ap(tx(g, 0, -280, 'HAY QUE GUARDAR EL GRANO', 64, AC), w(210), null);
  }
  // ===== 11 · gobernador de Egipto =====
  { const g = G(11, 480); suelo(g, 250, '#C8A86A');
    const jo = mk('g', {}, g); use(jo, 'persona', 0, 250, 1.7); halo(jo, 0, 120, 150);
    const an = ap(mk('g', { transform: 'translate(-330 20)' }, g), w(219), null); mk('circle', { cx: 0, cy: 0, r: 46, fill: 'none', stroke: ORO, 'stroke-width': 14 }, an); mk('ellipse', { cx: 0, cy: -48, rx: 26, ry: 16, fill: '#3A6AA8', stroke: ORO, 'stroke-width': 4 }, an); tx(an, 0, 100, 'ANILLO', 30, ORO, { f: 'Mono' });
    const co = ap(mk('path', { d: 'M-60 70 Q0 140 60 70', stroke: ORO, 'stroke-width': 14, fill: 'none' }, g), w(221), null);
    ap(tx(g, 330, 120, 'COLLAR DE ORO', 30, ORO, { f: 'Mono' }), w(221), null);
    const tr = ap(tarjeta(g, 380, -60, 260, 130, AC), w(234), null); tx(tr, 0, 16, '30 AÑOS', 48, AC);
    ap(tx(g, 0, -280, 'AL FRENTE DE TODO EGIPTO', 64, AC), w(226), null);
  }
  // ===== 12 · el sueño se cumple =====
  { const g = G(12, 480); suelo(g, 250, '#C8A86A');
    granero(g, -660, 250, 1.0);
    const go = mk('g', {}, g); use(go, 'persona', 380, 250, 1.6); corona(go, 380, 82, 0.9);
    const her = []; for (let i = 0; i < 5; i++) { const h = mk('g', {}, g); use(h, 'persona', 0, 0, 1.2); her.push(h); }
    ap(tx(g, 0, -280, 'LLEGA EL HAMBRE', 70, RO), w(237), w(249));
    ap(tx(g, 0, -280, 'NO LO RECONOCEN', 70, CR), w(249), w(256));
    ap(tx(g, 0, -280, 'EL SUEÑO SE HA CUMPLIDO', 66, AC), w(256), null);
    const ga = ap(mk('g', {}, g), w(256), null); gavilla(ga, -560, 40, 0.7, '#FFD84A');
    frame.push((t) => { const m = C.inOut(S(t, w(244), w(249))); const k = C.inOut(S(t, w(249), w(250) + 0.4)); her.forEach((h, i) => h.setAttribute('transform', `translate(${(-760 + 560 * m + i * 110).toFixed(0)} 250) rotate(${(40 * k).toFixed(1)})`)); });
  }
  // ===== 13 · la copa en el saco =====
  { const g = G(13, 480); suelo(g, 250, '#C8A86A');
    const sa = mk('g', { transform: 'translate(-80 250)' }, g); mk('path', { d: 'M-90 0 Q-110 -120 -60 -170 L60 -170 Q110 -120 90 0 Z', fill: '#B89A6A', stroke: '#6A5A3A', 'stroke-width': 4 }, sa); mk('path', { d: 'M-60 -170 Q0 -200 60 -170', stroke: '#6A5A3A', 'stroke-width': 6, fill: 'none' }, sa); tx(g, -80, 300, 'EL SACO DE BENJAMÍN', 28, CR, { f: 'Mono' });
    const cp = mk('g', {}, g); mk('path', { d: 'M-34 -60 H34 Q30 -10 6 0 V30 H22 V40 H-22 V30 H-6 V0 Q-30 -10 -34 -60 Z', fill: '#D8D8E0', stroke: '#8A8A9A', 'stroke-width': 3 }, cp);
    use(g, 'persona', 300, 250, 1.0); tx(g, 300, 300, 'BENJAMÍN', 28, AZ, { f: 'Mono' });
    ap(tx(g, 0, -280, 'JOSÉ LOS PONE A PRUEBA', 64, CR), w(261), w(266));
    ap(tx(g, 0, -280, 'UNA COPA DE PLATA', 70, AC), w(266), null);
    frame.push((t) => { const k = C.inOut(S(t, w(266), w(273))); cp.setAttribute('transform', `translate(${(-500 + 420 * k).toFixed(0)} ${(-40 + 230 * k * k).toFixed(0)}) scale(${(1.4 - 0.6 * k).toFixed(2)})`); cp.setAttribute('opacity', (1 - S(t, w(273), w(274))).toFixed(2)); });
  }
  // ===== 14 · Judá se ofrece =====
  { const g = G(14, 480); suelo(g, 250, '#C8A86A');
    use(g, 'persona', 120, 250, 1.0); tx(g, 120, 300, 'BENJAMÍN', 28, AZ, { f: 'Mono' });
    const ju = mk('g', {}, g); use(ju, 'persona', -160, 250, 1.4); halo(ju, -160, 110, 110); tx(g, -160, 300, 'JUDÁ', 30, AC, { f: 'Mono' });
    ap(tx(g, 0, -280, '«QUÉDATE CONMIGO, NO CON ÉL»', 58, AC), w(291), null);
    ap(tx(g, 0, -280, 'JUDÁ, EL QUE PROPUSO VENDERLO', 56, CR), w(285), w(291));
  }
  // ===== 15 · «Yo soy José» =====
  { const g = G(15);
    const a = ap(tx(g, 0, -30, '«YO SOY JOSÉ»', 120, AC), w(305), null);
    const la = ap(mk('g', {}, g), w(301), null); halo(la, 0, -60, 300);
    const c = ap(tarjeta(g, 0, 170, 1100, 150, MOR), w(308), null); tx(c, 0, -14, '«PENSASTEIS HACERME MAL,', 42, CR); tx(c, 0, 42, 'PERO DIOS LO CONVIRTIÓ EN BIEN»', 42, CR);
    ap(tx(g, 0, -280, 'JOSÉ NO PUEDE MÁS', 64, CR), w(298), w(305));
  }
  // ===== 16 · setenta personas en Gosén (mapa) =====
  { const g = G(16);
    mk('rect', { x: -600, y: -220, width: 1200, height: 500, rx: 30, fill: '#D8C8A0', opacity: 0.15, stroke: 'rgba(255,255,255,.2)', 'stroke-width': 3 }, g);
    mk('path', { d: 'M-600 -220 H600 V-150 Q300 -170 0 -150 Q-300 -130 -600 -150 Z', fill: '#2A5A88', opacity: 0.6 }, g); tx(g, -380, -175, 'MAR MEDITERRÁNEO', 24, AZ, { f: 'Mono', keep: 1 });
    const nilo = mk('path', { d: 'M-200 270 Q-220 120 -200 0 Q-260 -80 -320 -140 M-200 0 Q-150 -80 -80 -140', stroke: '#3A8AC8', 'stroke-width': 10, fill: 'none' }, g); tx(g, -250, 230, 'NILO', 26, AZ, { f: 'Mono', a: 'end' });
    const go = ap(mk('ellipse', { cx: -120, cy: -60, rx: 90, ry: 50, fill: 'rgba(123,216,143,.35)', stroke: VE, 'stroke-width': 4 }, g), w(332), null); ap(tx(g, -120, -50, 'GOSÉN', 34, VE), w(332), null);
    mk('circle', { cx: 420, cy: -60, r: 14, fill: CR }, g); tx(g, 420, -90, 'CANAÁN', 30, CR, { f: 'Mono' });
    traza(mk('path', { d: 'M420 -60 Q200 40 -60 -50', stroke: AC, 'stroke-width': 8, fill: 'none' }, g), w(319), w(327));
    const n = ap(tarjeta(g, 300, 150, 380, 140, AC), w(323), null); tx(n, 0, 0, '70 PERSONAS', 48, AC); tx(n, 0, 44, 'LA FAMILIA DE JACOB', 26, CR, { f: 'Mono' });
  }
  // ===== 17 · ¿y la historia? =====
  { const g = G(17);
    const a = ap(tarjeta(g, -420, -20, 360, 240, GR), w(338), null); tx(a, 0, -40, 'NOMBRE DE JOSÉ', 30, GR); tx(a, 0, 20, 'EN EGIPTO', 30, GR); tx(a, 0, 90, '✗', 70, RO);
    const d = ap(mk('g', {}, g), w(353), null);
    const items = [['SUEÑOS DEL FARAÓN', 357, 'estrella'], ['GRANEROS', 361, null], ['ANILLO DEL VISIR', 363, null]];
    items.forEach(([s, i, ic], k) => { const c = ap(tarjeta(g, 250, -120 + k * 120, 480, 96, AC), w(i), null); tx(c, 30, 12, s, 34, CR); tx(c, -200, 14, '✓', 44, VE); });
    ap(tx(g, 0, -280, '¿Y LA HISTORIA?', 72, CR), w(335), w(350));
    ap(tx(g, 0, -280, 'DETALLES EGIPCIOS REALES', 64, AC), w(350), null);
  }
  // ===== 18 · los hicsos (hipótesis) =====
  { const g = G(18);
    const c = ap(tarjeta(g, -300, 10, 520, 320, MOR), w(373), null); use(c, 'rollo', 0, -50, 0.8); tx(c, 0, 80, 'FLAVIO JOSEFO', 40, CR); tx(c, 0, 125, 'SIGLO I', 30, MOR, { f: 'Mono' });
    const fl = ap(mk('g', {}, g), w(376), null); traza(mk('path', { d: 'M-20 20 H60 M30 -10 L60 20 L30 50', stroke: AC, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, fl), w(376), w(377));
    const h = ap(tarjeta(g, 320, 10, 520, 320, AC), w(382), null); tx(h, 0, -60, 'LOS HICSOS', 52, AC); tx(h, 0, 0, 'GOBERNANTES EXTRANJEROS', 28, CR); tx(h, 0, 40, 'DE EGIPTO', 28, CR); const f = ap(mk('g', {}, h), w(390), null); tx(f, 0, 110, '≈ 1650 a. C.', 44, CR);
    ap(tx(g, 0, -280, 'HOY SE SIGUE DISCUTIENDO', 62, CR), w(396), null);
  }
  // ===== 19 · fin del Génesis: el ataúd =====
  { const g = G(19, 480);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0806', opacity: 0.5 }, g); suelo(g, 250, '#8A7A54');
    const at = mk('g', { transform: 'translate(0 250)' }, g); mk('path', { d: 'M-220 0 L-200 -90 Q-190 -110 -150 -110 H170 Q210 -110 220 -80 L230 0 Z', fill: '#B8903A', stroke: '#6A4A1A', 'stroke-width': 5 }, at); mk('circle', { cx: 170, cy: -60, r: 26, fill: '#E8C04A' }, at); for (let i = 0; i < 4; i++) mk('rect', { x: -160 + i * 70, y: -80, width: 40, height: 60, fill: 'none', stroke: '#6A4A1A', 'stroke-width': 3 }, at);
    halo(g, 0, 160, 220);
    ap(tx(g, 0, 60, '110 AÑOS', 70, AC), w(408), null);
    ap(tx(g, 0, -280, 'ASÍ TERMINA EL GÉNESIS', 70, CR), w(400), null);
  }
  // ===== 20 · fin de temporada / próxima: Éxodo =====
  { const g = G(20);
    const fila = ap(mk('g', { transform: 'translate(0 -190)' }, g), w(416), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: AC }, fila));
    ap(tx(g, 0, -100, 'TEMPORADA 1 · GÉNESIS ✓', 44, AC, { f: 'Mono' }), w(416), null);
    ap(tx(g, -260, 20, 'PRÓXIMA TEMPORADA', 40, MOR, { f: 'Mono' }), w(423), null);
    ap(tx(g, -260, 120, 'ÉXODO', 110, CR), w(426), null);
    const mo = ap(mk('g', {}, g), w(428), null); tx(mo, -260, 190, 'MOISÉS', 50, AC);
    const sus = ap(mk('g', { transform: 'translate(260 90)' }, g), w(430) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 260, 200, 'DEL GÉNESIS AL APOCALIPSIS', 36, AC), w(436), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(430) + 0.2, w(430) + 0.6)); sus.setAttribute('transform', `translate(260 90) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(430) + 0.3, 'click', 0.6); X.sonido(w(416), 'notificacion', 0.4);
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

  const BOLT = [{ a: w(16), b: w(31) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' }]; const EXS = ['contento', 'picaro', 'piensa', 'sorpresa', 'duda'], POS = ['explica', 'senala', 'explica', 'piensa'];
  { const fin0 = w(416); for (let i = 2, k = 0; i < SC.length; i += 2, k++) { const a = w(SC[i]); if (a >= fin0 - 1.5) break; const j = i + 2; let b = j < SC.length ? w(SC[j]) - 0.3 : fin0 - 0.3; b = Math.min(b, fin0 - 0.3); BOLT.push({ a, b, x: 1770, s: 0.62, ex: EXS[k % 5], pose: POS[k % 4] }); } }
  BOLT.push({ a: w(416), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'celebra', adios: w(430) });
  const base = K.base({ cam, color: '#FFC23B', semilla: 1010,
    claves: ['esclavo.', 'José.', 'túnica', 'sueños:', 'estrellas', 'pozo', 'plata', 'Egipto.', 'cabrito,', 'Potifar,', 'cárcel.', 'acierta.', 'vacas', 'abundancia,', 'hambre.', 'grano.', 'anillo,', 'treinta', 'reconocerlo.', 'cumplido.', 'copa', 'Judá,', 'Llora,', 'Gosén.', 'egipcio.', 'graneros,', 'hicsos,', 'discutiendo.', 'ataúd', 'Éxodo,', 'Moisés.', 'Suscríbete'],
    titular: [0, w(16) - 0.4],
    callouts: [['cBib', w(31), w(133) - 0.3], ['cBib2', w(133), w(237) - 0.3], ['cBib3', w(237), w(319) - 0.3], ['cBib4', w(319), w(335) - 0.3], ['cHis', w(335), w(367) - 0.3], ['cHip', w(367), w(400) - 0.3], ['cBib5', w(400), w(416) - 0.3]],
    bolt: BOLT });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
