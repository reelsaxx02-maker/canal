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
  const SC = [0, 13, 26, 44, 68, 85, 97, 118, 135, 153, 166, 185, 205, 223, 240, 251, 277, 287, 323, 348, 363, 382, 401, 413, 436, 450];
  const suelo = (g, y = 250, f = '#8A7A44') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const halo = (g, x, y, r = 70) => mk('circle', { cx: x, cy: y, r, fill: 'url(#g-halo)' }, g);
  const corazon = (g, x, y, col = RO, sc = 1) => mk('path', { d: 'M0 18 C-30 -6 -22 -30 0 -16 C22 -30 30 -6 0 18 Z', fill: col, transform: `translate(${x} ${y}) scale(${sc})` }, g);
  const olla = (g, x, y, sc = 1) => { const o = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); mk('path', { d: 'M-90 -40 H90 L76 50 Q0 80 -76 50 Z', fill: '#5A4030', stroke: '#2A1A10', 'stroke-width': 4 }, o); mk('ellipse', { cx: 0, cy: -40, rx: 90, ry: 20, fill: '#B8402A' }, o); for (let i = 0; i < 6; i++) mk('circle', { cx: -60 + i * 24, cy: -42 + (i % 2) * 6, r: 6, fill: '#E06A3A' }, o); return o; };
  const vapor = (g, x, y) => { const v = mk('g', { transform: `translate(${x} ${y})` }, g); const ps = [0, 1, 2].map((i) => mk('path', { d: `M${-30 + i * 30} 0 q-14 -30 0 -60 q14 -30 0 -60`, stroke: 'rgba(255,255,255,.45)', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, v)); frame.push((t) => ps.forEach((p, i) => p.setAttribute('transform', `translate(0 ${(-((t * 30 + i * 20) % 40)).toFixed(1)})`))); return v; };
  const fuego = (g, x, y, sc = 1) => { const f = mk('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g); const fl = mk('path', { d: 'M-40 0 Q-50 -50 -10 -80 Q-14 -40 10 -50 Q30 -70 20 -100 Q60 -60 40 0 Z', fill: '#FF8A2A' }, f); frame.push((t) => fl.setAttribute('transform', `scale(1 ${(1 + 0.08 * Math.sin(t * 11)).toFixed(3)})`)); return f; };
  const arco = (g, x, y) => mk('path', { d: `M${x} ${y - 70} Q${x + 40} ${y} ${x} ${y + 70} M${x} ${y - 70} L${x} ${y + 70}`, stroke: '#8A5A30', 'stroke-width': 6, fill: 'none' }, g);
  const pareja = (g, x, y, txt, col) => { const p = mk('g', {}, g); use(p, 'persona', x, y, 1.2); tx(p, x, y + 50, txt, 30, col, { f: 'Mono' }); return p; };

  // ===== 0 · gancho: dos hermanos empujándose =====
  { const g = G(0, 480); suelo(g, 250, '#4A3A2A');
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#2A1420', opacity: 0.35 }, g);
    const a = mk('g', {}, g); use(a, 'persona', 0, 0, 1.4); const b = mk('g', {}, g); use(b, 'persona', 0, 0, 1.4, 'scale(-1 1)');
    const ray = mk('path', { d: 'M-30 -40 L0 -80 L20 -30 L50 -70', stroke: RO, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, g);
    ap(tx(g, 0, -40, '20 AÑOS', 90, AC), w(10), null);
    frame.push((t) => { const d = 8 * Math.sin(t * 7); a.setAttribute('transform', `translate(${(-90 + d).toFixed(1)} 250)`); b.setAttribute('transform', `translate(${(90 + d).toFixed(1)} 250)`); ray.setAttribute('transform', `translate(${d.toFixed(1)} ${(70 + 4 * Math.sin(t * 13)).toFixed(1)})`); });
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(14), null);
    ap(tx(g, 0, -100, 'EPISODIO 9', 44, MOR, { f: 'Mono' }), w(21), null);
    ap(tx(g, 0, 30, 'JACOB Y ESAÚ', 110, CR), w(23), null);
    ap(tx(g, 0, 110, 'GEMELOS ENFRENTADOS', 46, AC), w(24), null);
    const fila = ap(mk('g', { transform: 'translate(0 230)' }, g), w(21), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 8 ? AC : 'rgba(255,255,255,.18)', stroke: i === 8 ? AC : 'none', 'stroke-width': 5 }, fila));
    frame.push((t) => dots[8].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · Rebeca, Isaac reza, gemelos =====
  { const g = G(2, 480); suelo(g, 250);
    use(g, 'tienda', -620, 250, 1.3);
    use(g, 'mujer', -220, 250, 1.4); tx(g, -220, 300, 'REBECA', 30, CR, { f: 'Mono' });
    const is = mk('g', {}, g); use(is, 'persona', 220, 250, 1.4); tx(g, 220, 300, 'ISAAC', 30, CR, { f: 'Mono' });
    const luz = ap(mk('path', { d: 'M140 -560 L300 -560 L360 160 L80 160 Z', fill: 'url(#g-halo)' }, g), w(36), null);
    const ge = ap(mk('g', { transform: 'translate(-220 90)' }, g), w(43), null); halo(ge, 0, 0, 110); use(ge, 'bebe', -40, 10, 1.1); use(ge, 'bebe', 40, 10, 1.1);
    ap(tx(g, 0, -280, 'NO PODÍA TENER HIJOS', 66, CR), w(31), w(41));
    ap(tx(g, 0, -280, 'GEMELOS', 90, AC), w(43), null);
  }
  // ===== 3 · el oráculo =====
  { const g = G(3);
    const vi = mk('g', { transform: 'translate(-420 40)' }, g); mk('ellipse', { cx: 0, cy: 0, rx: 190, ry: 230, fill: 'rgba(255,190,150,.12)', stroke: '#E8A888', 'stroke-width': 5 }, vi);
    const b1 = mk('g', {}, vi); use(b1, 'bebe', 0, 0, 1.2); const b2 = mk('g', {}, vi); use(b2, 'bebe', 0, 0, 1.2, 'scale(-1 1)');
    ap(tx(g, 0, -280, 'SE EMPUJAN DENTRO DE ELLA', 62, RO), w(48), w(56));
    const c = ap(tarjeta(g, 300, 30, 640, 360, MOR), w(56), null);
    tx(c, 0, -90, '«DOS NACIONES', 52, CR); tx(c, 0, -30, 'EN TU VIENTRE»', 52, CR);
    const m = ap(mk('g', {}, c), w(63), null); tx(m, 0, 70, 'EL MAYOR SERVIRÁ', 46, AC); tx(m, 0, 125, 'AL MENOR', 46, AC);
    frame.push((t) => { const d = 22 * Math.sin(t * 5); b1.setAttribute('transform', `translate(${(-50 + d).toFixed(1)} -40)`); b2.setAttribute('transform', `translate(${(50 - d).toFixed(1)} 60)`); });
  }
  // ===== 4 · nacimiento =====
  { const g = G(4, 480); suelo(g, 250);
    const es = ap(mk('g', { transform: 'translate(-200 160)' }, g), w(69), null); mk('circle', { cx: 0, cy: -40, r: 46, fill: '#C8603A' }, es); mk('ellipse', { cx: 0, cy: 30, rx: 56, ry: 66, fill: '#C8603A' }, es); for (let i = 0; i < 18; i++) mk('line', { x1: -50 + (i % 6) * 20, y1: -10 + Math.floor(i / 6) * 28, x2: -44 + (i % 6) * 20, y2: 2 + Math.floor(i / 6) * 28, stroke: '#7A3018', 'stroke-width': 4 }, es);
    ap(tx(g, -200, -90, 'ESAÚ', 60, RO), w(69), null); ap(tx(g, -200, 300, 'ROJIZO Y LLENO DE PELO', 30, CR, { f: 'Mono' }), w(70), null);
    const ja = ap(mk('g', { transform: 'translate(200 160)' }, g), w(77), null); mk('circle', { cx: 0, cy: -40, r: 44, fill: '#E2B88A' }, ja); mk('ellipse', { cx: 0, cy: 30, rx: 54, ry: 64, fill: '#E2B88A' }, ja);
    const mano = ap(mk('path', { d: 'M150 170 Q60 210 -150 225', stroke: AC, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, g), w(78), null); traza(mano, w(78), w(80));
    ap(tx(g, 200, -90, 'JACOB', 60, AZ), w(77), null); ap(tx(g, 200, 300, 'AGARRADO AL TALÓN', 30, AC, { f: 'Mono' }), w(80), null);
    ap(tx(g, 0, -280, 'PRIMERO, ESAÚ', 70, CR), w(68), w(76));
    ap(tx(g, 0, -280, 'DETRÁS, JACOB', 70, CR), w(76), null);
  }
  // ===== 5 · el nombre =====
  { const g = G(5);
    const a = ap(tarjeta(g, -330, 20, 520, 340, GR), w(85), null); tx(a, 0, -60, 'עָקֵב', 110, CR, { f: HEB }); tx(a, 0, 60, 'AQEV', 46, GR, { f: 'Mono' }); tx(a, 0, 120, '«TALÓN»', 40, CR);
    const fl = ap(mk('g', {}, g), w(89), null); traza(mk('path', { d: 'M-50 20 H50 M20 -10 L50 20 L20 50', stroke: AC, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, fl), w(89), w(90));
    const b = ap(tarjeta(g, 330, 20, 520, 340, AC), w(89), null); tx(b, 0, -60, 'יַעֲקֹב', 110, CR, { f: HEB }); tx(b, 0, 60, 'YAAQOV', 46, AC, { f: 'Mono' }); tx(b, 0, 120, 'JACOB', 40, CR);
    ap(tx(g, 0, -280, 'EN HEBREO, SUENA A «TALÓN»', 60, CR), w(90), null);
  }
  // ===== 6 · crecen distintos =====
  { const g = G(6, 480); suelo(g, 250, '#6A7A44');
    use(g, 'arbol', -620, 250, 1.4); use(g, 'tienda', 560, 250, 1.4);
    const es = mk('g', {}, g); use(es, 'persona', -320, 250, 1.4); arco(es, -250, 160); tx(g, -320, 300, 'ESAÚ · CAZADOR', 30, RO, { f: 'Mono' });
    const ja = mk('g', {}, g); use(ja, 'persona', 300, 250, 1.4); tx(g, 300, 300, 'JACOB · TIENDA', 30, AZ, { f: 'Mono' });
    const h1 = ap(mk('g', {}, g), w(111), null); corazon(h1, -320, -20, RO, 1.6); tx(h1, -320, -70, 'ISAAC', 34, CR);
    const h2 = ap(mk('g', {}, g), w(115), null); corazon(h2, 300, -20, RO, 1.6); tx(h2, 300, -70, 'REBECA', 34, CR);
    ap(tx(g, 0, -280, 'CRECEN MUY DISTINTOS', 66, CR), w(97), w(110));
    ap(tx(g, 0, -280, 'CADA PADRE, SU FAVORITO', 62, AC), w(110), null);
  }
  // ===== 7 · el guiso rojo =====
  { const g = G(7, 480); suelo(g, 250);
    fuego(g, 0, 250, 1.2); olla(g, 0, 150, 1.4); vapor(g, 0, 90);
    use(g, 'persona', 260, 250, 1.4); tx(g, 260, 300, 'JACOB', 30, AZ, { f: 'Mono' });
    const es = mk('g', {}, g); use(es, 'persona', 0, 0, 1.4); arco(es, 70, -90);
    ap(tx(g, 0, -280, 'MUERTO DE HAMBRE', 66, CR), w(123), w(128));
    ap(tx(g, 0, -280, 'UN GUISO ROJO DE LENTEJAS', 62, RO), w(130), null);
    frame.push((t) => { const k = C.inOut(S(t, w(119), w(126))); es.setAttribute('transform', `translate(${(-900 + 560 * k).toFixed(0)} 250)`); });
  }
  // ===== 8 · el precio =====
  { const g = G(8);
    const pl = ap(mk('g', { transform: 'translate(-330 40)' }, g), w(138), null); mk('ellipse', { cx: 0, cy: 30, rx: 150, ry: 46, fill: '#D8C8A0' }, pl); mk('ellipse', { cx: 0, cy: 20, rx: 110, ry: 30, fill: '#B8402A' }, pl); tx(pl, 0, 130, 'UN PLATO', 40, CR);
    const eq = ap(tx(g, 0, 60, '⇄', 110, AC), w(144), null);
    const c = ap(tarjeta(g, 330, 40, 520, 300, AC), w(146), null); tx(c, 0, -40, 'LOS DERECHOS', 48, CR); tx(c, 0, 20, 'DE HIJO MAYOR', 48, CR); tx(c, 0, 90, 'LA PRIMOGENITURA', 32, AC, { f: 'Mono' });
    const ok = ap(tx(g, 0, 240, '«ACEPTO»', 60, RO), w(151), null);
    ap(tx(g, 0, -280, 'JACOB PONE UN PRECIO', 66, CR), w(141), null);
  }
  // ===== 9 · Edom = rojo =====
  { const g = G(9);
    const c = ap(tarjeta(g, 0, 20, 760, 380, RO), w(153), null);
    tx(c, 0, -70, 'אֱדוֹם', 120, CR, { f: HEB }); const ed = ap(mk('g', {}, c), w(163), null); tx(ed, 0, 60, 'EDOM', 80, RO); const ro = ap(mk('g', {}, c), w(164), null); tx(ro, 0, 135, '«ROJO»', 46, CR);
    ap(tx(g, 0, -280, 'EL APODO DE ESAÚ', 66, CR), w(160), null);
  }
  // ===== 10 · Isaac viejo; el plan =====
  { const g = G(10, 480); suelo(g, 250);
    use(g, 'tienda', 380, 250, 1.6);
    const is = mk('g', {}, g); use(is, 'persona', -120, 250, 1.3); mk('rect', { x: -170, y: 60, width: 100, height: 18, rx: 9, fill: '#2A1A10', opacity: 0.85 }, g);
    tx(g, -120, 300, 'ISAAC · CASI CIEGO', 30, CR, { f: 'Mono' });
    const re = ap(mk('g', {}, g), w(180), null); use(re, 'mujer', -460, 250, 1.3); tx(re, -460, 300, 'REBECA', 30, CR, { f: 'Mono' });
    ap(tx(g, 0, -280, 'ISAAC ESTÁ VIEJO', 66, CR), w(166), w(180));
    ap(tx(g, 0, -280, 'REBECA PREPARA UN PLAN', 66, AC), w(181), null);
  }
  // ===== 11 · el disfraz =====
  { const g = G(11, 480); suelo(g, 250);
    const ja = mk('g', {}, g); use(ja, 'persona', 0, 250, 1.8);
    const ropa = ap(mk('path', { d: 'M-70 140 H70 L90 250 H-90 Z', fill: '#B8402A', opacity: 0.9 }, g), w(189), null);
    const pi = ap(mk('g', {}, g), w(201), null); [[-80, 150], [80, 150], [0, 40]].forEach(([x, y]) => { const p = mk('g', { transform: `translate(${x} ${y})` }, pi); for (let i = 0; i < 7; i++) mk('circle', { cx: -18 + (i % 4) * 12, cy: -8 + Math.floor(i / 4) * 14, r: 10, fill: '#E8DCC8', stroke: '#8A7A64', 'stroke-width': 2 }, p); });
    ap(tx(g, -330, 60, 'ROPA DE ESAÚ', 36, RO), w(189), null); ap(tx(g, 360, 60, 'PIELES DE CABRITO', 36, CR), w(201), null);
    use(g, 'mujer', -640, 250, 1.2);
    ap(tx(g, 0, -280, 'EL DISFRAZ', 80, AC), w(184), null);
  }
  // ===== 12 · la voz y las manos =====
  { const g = G(12);
    const a = ap(tarjeta(g, -320, 20, 520, 300, AZ), w(209), null); tx(a, 0, -60, 'LA VOZ', 44, GR); tx(a, 0, 30, 'JACOB', 76, AZ);
    const b = ap(tarjeta(g, 320, 20, 520, 300, RO), w(215), null); tx(b, 0, -60, 'LAS MANOS', 44, GR); tx(b, 0, 30, 'ESAÚ', 76, RO);
    ap(tx(g, 0, -280, 'ISAAC LO TOCA… Y DUDA', 64, CR), w(205), null);
    X.sonido(w(215), 'pop', 0.4);
  }
  // ===== 13 · la bendición y la ira =====
  { const g = G(13, 480); suelo(g, 250);
    use(g, 'persona', -300, 250, 1.3); const ja = mk('g', {}, g); use(ja, 'persona', -120, 250, 1.3);
    const luz = ap(halo(g, -120, 80, 160), w(226), w(234));
    const es = ap(mk('g', {}, g), w(228), null); use(es, 'persona', 0, 0, 1.4); arco(es, 70, -90);
    const ray = ap(mk('path', { d: 'M260 -20 L300 -60 L320 -10 L360 -50', stroke: RO, 'stroke-width': 9, fill: 'none' }, g), w(234), null);
    ap(tx(g, 0, -280, 'LA BENDICIÓN', 76, AC), w(223), w(228));
    ap(tx(g, 0, -280, 'YA ES TARDE', 76, CR), w(231), w(234));
    ap(tx(g, 0, -280, 'JURA MATARLO', 76, RO), w(234), null);
    frame.push((t) => { const k = C.out(S(t, w(228), w(230))); es.setAttribute('transform', `translate(${(700 - 400 * k).toFixed(0)} 250)`); });
  }
  // ===== 14 · huida a Harán (mapa) =====
  { const g = G(14);
    mk('rect', { x: -620, y: -230, width: 1240, height: 520, rx: 30, fill: '#D8C8A0', opacity: 0.18, stroke: 'rgba(255,255,255,.2)', 'stroke-width': 3 }, g);
    const mar = mk('path', { d: 'M-620 -230 H-420 Q-460 0 -400 290 H-620 Z', fill: '#2A5A88', opacity: 0.7 }, g); tx(g, -540, 40, 'MAR', 26, AZ, { f: 'Mono' });
    mk('circle', { cx: -300, cy: 220, r: 14, fill: CR }, g); tx(g, -300, 270, 'BEERSEBA', 28, CR, { f: 'Mono' });
    mk('circle', { cx: 420, cy: -170, r: 14, fill: AC }, g); tx(g, 420, -200, 'HARÁN', 34, AC, { f: 'Mono', keep: 1 });
    const ru = traza(mk('path', { d: 'M-300 220 Q-260 40 -120 -20 Q120 -110 420 -170', stroke: AC, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '1 1' }, g), w(241), w(244));
    ap(tx(g, 0, -280, 'JACOB HUYE', 76, CR), w(240), null);
    ap(tx(g, 140, 120, 'CASA DE SU TÍO LABÁN', 32, CR, { f: 'Mono' }), w(246), null);
  }
  // ===== 15 · la escalera =====
  { const g = G(15, 480);
    mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A20', opacity: 0.55 }, g);
    for (let i = 0; i < 40; i++) mk('circle', { cx: ((i * 263) % 2000) - 1000, cy: -560 + ((i * 131) % 600), r: 2 + (i % 3), fill: '#fff', opacity: 0.6 }, g);
    suelo(g, 250, '#3A3424');
    const pi = mk('g', {}, g); mk('ellipse', { cx: -380, cy: 238, rx: 50, ry: 20, fill: '#8A8070' }, pi); mk('rect', { x: -330, y: 222, width: 150, height: 26, rx: 13, fill: '#6A5A44' }, pi); ap(tx(g, -380, 300, 'UNA PIEDRA DE ALMOHADA', 28, CR, { f: 'Mono' }), w(259), null);
    const es = ap(mk('g', {}, g), w(266), null); const rail = mk('g', {}, es);
    mk('path', { d: 'M-40 240 L120 -560 M60 240 L220 -560', stroke: '#E8D8A0', 'stroke-width': 8 }, rail); for (let i = 0; i < 14; i++) { const y = 230 - i * 58; mk('line', { x1: -38 + i * 11.6, y1: y, x2: 62 + i * 11.6, y2: y, stroke: '#E8D8A0', 'stroke-width': 6 }, rail); }
    halo(es, 170, -560, 220);
    const an = ap(mk('g', {}, es), w(272), null); const angs = [0, 1, 2].map(() => { const a = mk('g', {}, an); halo(a, 0, -30, 46); use(a, 'alas', 0, -20, 0.5); return a; });
    frame.push((t) => angs.forEach((a, i) => { const k = ((t * 0.12 + i / 3) % 1); const up = i % 2 === 0; const f = up ? k : 1 - k; a.setAttribute('transform', `translate(${(10 + 160 * f).toFixed(1)} ${(230 - 790 * f).toFixed(1)})`); }));
    ap(tx(g, -420, -280, 'SUEÑA', 70, AC), w(263), null);
  }
  // ===== 16 · Betel =====
  { const g = G(16, 480); suelo(g, 250, '#5A4A34');
    const pi = mk('g', { transform: 'translate(0 250)' }, g); mk('path', { d: 'M-50 0 L-40 -170 Q0 -190 40 -170 L50 0 Z', fill: '#8A8070', stroke: '#4A4030', 'stroke-width': 4 }, pi); halo(pi, 0, -90, 140);
    const c = ap(tarjeta(g, 0, -120, 620, 220, AC), w(283), null); tx(c, 0, -20, 'בֵּית־אֵל', 72, CR, { f: HEB }); tx(c, 0, 60, 'BETEL · «CASA DE DIOS»', 40, AC);
    ap(tx(g, 0, -280, 'AL DESPERTAR', 66, CR), w(277), w(283));
  }
  // ===== 17 · el engañador engañado =====
  { const g = G(17, 480); suelo(g, 250);
    ap(tx(g, 0, -280, 'EL QUE ENGAÑABA, ENGAÑADO', 60, RO), w(287), null);
    const ra = ap(mk('g', {}, g), w(301), null); use(ra, 'mujer', -460, 250, 1.3); tx(ra, -460, 300, 'RAQUEL', 30, AZ, { f: 'Mono' }); corazon(ra, -460, -10, RO, 1.4);
    const le = ap(mk('g', {}, g), w(313), null); use(le, 'mujer', 40, 250, 1.3); tx(le, 40, 300, 'LEA', 30, CR, { f: 'Mono' }); mk('path', { d: 'M-20 70 Q40 -10 100 70', fill: 'rgba(255,255,255,.5)' }, le);
    const c1 = ap(tarjeta(g, -220, -60, 240, 150, AC), w(296), null); tx(c1, 0, 10, '7 AÑOS', 44, AC);
    const c2 = ap(tarjeta(g, 300, -60, 280, 150, RO), w(319), null); tx(c2, 0, 10, '+7 AÑOS', 44, RO);
    ap(tx(g, 40, 120, 'EN LA BODA', 30, CR, { f: 'Mono' }), w(305), null);
  }
  // ===== 18 · veinte años; el Jaboc =====
  { const g = G(18, 480);
    const os = mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A20', opacity: 0 }, g);
    suelo(g, 250, '#4A4A34');
    const rio = mk('path', { d: 'M-1100 200 Q-300 160 0 200 T1100 190 V250 H-1100 Z', fill: '#2A5A88' }, g);
    const fam = ap(mk('g', {}, g), w(333), w(340)); for (let i = 0; i < 6; i++) use(fam, i % 2 ? 'mujer' : 'persona', -500 + i * 110, 160, 0.9); use(fam, 'oveja', 280, 160, 0.9); use(fam, 'oveja', 380, 160, 0.9);
    const so = ap(mk('g', {}, g), w(340), null); use(so, 'persona', 0, 160, 1.3);
    ap(tx(g, 0, -280, '20 AÑOS DESPUÉS', 72, AC), w(323), w(340));
    ap(tx(g, 0, -280, 'SOLO, JUNTO AL RÍO JABOC', 62, CR), w(340), null);
    frame.push((t) => { os.setAttribute('opacity', (0.55 * S(t, w(340), w(343))).toFixed(2)); rio.setAttribute('transform', `translate(${(10 * Math.sin(t * 1.4)).toFixed(1)} 0)`); });
  }
  // ===== 19 · la lucha =====
  { const g = G(19, 480);
    const cielo = mk('rect', { x: -1100, y: -620, width: 2200, height: 1300, fill: '#0A0A20', opacity: 0.6 }, g);
    const sol = mk('circle', { cx: 700, cy: 260, r: 90, fill: 'url(#g-sol)' }, g);
    suelo(g, 250, '#4A4A34');
    const a = mk('g', {}, g); use(a, 'persona', 0, 0, 1.5); const b = mk('g', {}, g); use(b, 'persona', 0, 0, 1.5, 'scale(-1 1)'); halo(b, 0, -120, 90);
    const ca = ap(mk('circle', { cx: -40, cy: 140, r: 26, fill: 'none', stroke: RO, 'stroke-width': 6 }, g), w(362), null);
    ap(tx(g, -40, 300, 'LA CADERA', 30, RO, { f: 'Mono' }), w(362), null);
    ap(tx(g, 0, -280, 'LUCHAN HASTA EL AMANECER', 62, CR), w(351), null);
    frame.push((t) => { const d = 10 * Math.sin(t * 5); a.setAttribute('transform', `translate(${(-60 + d).toFixed(1)} 250)`); b.setAttribute('transform', `translate(${(60 + d).toFixed(1)} 250)`); const k = S(t, w(348), w(363)); sol.setAttribute('cy', (260 - 140 * k).toFixed(0)); cielo.setAttribute('opacity', (0.6 - 0.4 * k).toFixed(2)); });
  }
  // ===== 20 · Israel =====
  { const g = G(20);
    const c = ap(tarjeta(g, 0, 20, 780, 400, AC), w(374), null);
    tx(c, 0, -80, 'יִשְׂרָאֵל', 110, CR, { f: HEB }); const n = ap(mk('g', {}, c), w(376), null); tx(n, 0, 50, 'ISRAEL', 90, AC); const s = ap(mk('g', {}, c), w(379), null); tx(s, 0, 140, '«EL QUE LUCHA CON DIOS»', 40, CR);
    ap(tx(g, 0, -280, 'UN NOMBRE NUEVO', 70, CR), w(363), null);
  }
  // ===== 21 · el reencuentro =====
  { const g = G(21, 480); suelo(g, 250, '#8A7A44');
    const tr = ap(mk('g', {}, g), w(386), null); for (let i = 0; i < 12; i++) use(tr, 'persona', 330 + (i % 6) * 90, 230 - Math.floor(i / 6) * 40, 0.8); ap(tx(g, 600, 300, '400 HOMBRES', 32, RO, { f: 'Mono' }), w(388), null);
    const ja = mk('g', {}, g); use(ja, 'persona', 0, 0, 1.4); const es = mk('g', {}, g); use(es, 'persona', 0, 0, 1.4, 'scale(-1 1)');
    const co = ap(mk('g', {}, g), w(396), null); corazon(co, 0, -10, RO, 1.8);
    ap(tx(g, 0, -280, 'LLEGA ESAÚ', 76, CR), w(382), w(395));
    ap(tx(g, 0, -280, 'SE ABRAZAN… Y LLORAN', 70, AC), w(395), null);
    frame.push((t) => { const k = C.inOut(S(t, w(390), w(395))); ja.setAttribute('transform', `translate(${(-200 + 140 * k).toFixed(0)} 250)`); es.setAttribute('transform', `translate(${(260 - 200 * k).toFixed(0)} 250)`); });
  }
  // ===== 22 · doce tribus =====
  { const g = G(22);
    const fila = mk('g', {}, g);
    for (let i = 0; i < 12; i++) { const x = -550 + i * 100; const p = ap(mk('g', {}, fila), w(403) + i * 0.1, null); mk('rect', { x: x - 40, y: -80, width: 80, height: 160, rx: 20, fill: 'rgba(255,255,255,.08)', stroke: AC, 'stroke-width': 3 }, p); tx(p, x, 15, String(i + 1), 46, CR); }
    ap(tx(g, 0, 170, 'LAS 12 TRIBUS DE ISRAEL', 54, AC), w(409), null);
    ap(tx(g, 0, -280, 'LOS 12 HIJOS DE JACOB', 66, CR), w(403), null);
  }
  // ===== 23 · Edom (mapa) =====
  { const g = G(23);
    mk('rect', { x: -520, y: -230, width: 1040, height: 520, rx: 30, fill: '#D8C8A0', opacity: 0.15, stroke: 'rgba(255,255,255,.2)', 'stroke-width': 3 }, g);
    const is = ap(mk('path', { d: 'M-500 -210 H-70 V70 H-500 Z', fill: 'rgba(127,212,255,.18)' }, g), w(433), null); ap(tx(g, -290, -60, 'ISRAEL', 48, AZ), w(433), null);
    const ed = ap(mk('path', { d: 'M20 100 H500 V270 H20 Z', fill: 'rgba(255,106,90,.3)' }, g), w(420), null); ap(tx(g, 260, 200, 'EDOM', 56, RO), w(420), null);
    mk('path', { d: 'M-20 -220 Q-40 -170 -15 -120 Q5 -80 -20 -40', stroke: '#3A8AC8', 'stroke-width': 7, fill: 'none' }, g);
    mk('path', { d: 'M-45 -40 Q-65 0 -45 70 Q-20 100 5 70 Q25 0 5 -40 Q-20 -55 -45 -40 Z', fill: '#2A6AA8' }, g); tx(g, 30, 10, 'MAR MUERTO', 26, AZ, { f: 'Mono', a: 'start' });
    ap(tx(g, 0, -280, 'LOS EDOMITAS: UN PUEBLO REAL', 60, CR), w(419), null);
  }
  // ===== 24 · dos pueblos (hipótesis) =====
  { const g = G(24);
    const a = ap(tarjeta(g, -330, 30, 480, 260, AZ), w(436), null); tx(a, 0, -30, 'JACOB', 56, AZ); tx(a, 0, 40, '→ ISRAEL', 44, CR);
    const b = ap(tarjeta(g, 330, 30, 480, 260, RO), w(436), null); tx(b, 0, -30, 'ESAÚ', 56, RO); tx(b, 0, 40, '→ EDOM', 44, CR);
    const ray = ap(mk('path', { d: 'M-40 10 L0 -30 L20 20 L60 -20', stroke: AC, 'stroke-width': 9, fill: 'none' }, g), w(445), null);
    ap(tx(g, 0, -280, 'DOS HERMANOS, DOS PUEBLOS', 64, AC), w(442), null);
  }
  // ===== 25 · próximo episodio =====
  { const g = G(25);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono', keep: 1 }), w(451), null);
    ap(tx(g, -260, -190, 'JOSÉ', 110, AC), w(454), null);
    const jo = ap(mk('g', {}, g), w(456), null); use(jo, 'persona', -380, 250, 1.4); mk('path', { d: 'M-430 120 H-330 L-320 250 H-440 Z', fill: 'url(#g-fruto)', opacity: 0.9 }, jo); ap(tx(g, -380, 300, 'EL HIJO FAVORITO', 30, CR, { f: 'Mono' }), w(457), null);
    const sus = ap(mk('g', { transform: 'translate(200 140)' }, g), w(462) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 200, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(468), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(462) + 0.2, w(462) + 0.6)); sus.setAttribute('transform', `translate(200 140) scale(${(1 - 0.08 * k).toFixed(3)})`); });
    X.sonido(w(462) + 0.3, 'click', 0.6); X.sonido(w(451), 'notificacion', 0.4);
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

  const BOLT = [{ a: w(13), b: w(26) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' }]; const EXS = ['contento', 'picaro', 'piensa', 'sorpresa', 'duda'], POS = ['explica', 'senala', 'explica', 'piensa'];
  { const fin0 = w(450); for (let i = 2, k = 0; i < SC.length; i += 2, k++) { const a = w(SC[i]); if (a >= fin0 - 1.5) break; const j = i + 2; let b = j < SC.length ? w(SC[j]) - 0.3 : fin0 - 0.3; b = Math.min(b, fin0 - 0.3); BOLT.push({ a, b, x: 1770, s: 0.62, ex: EXS[k % 5], pose: POS[k % 4] }); } }
  BOLT.push({ a: w(450), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(462) });
  const base = K.base({ cam, color: '#FFC23B', semilla: 9909,
    claves: ['nacer.', 'Esaú.', 'gemelos.', 'naciones', 'menor.', 'talón', 'talón.', 'distintos.', 'lentejas.', 'precio:', 'mayor.', 'Edom:', 'rojo.', 'ciego,', 'plan.', 'cabrito.', 'manos', 'bendición.', 'tarde.', 'Harán,', 'escalera', 'ángeles', 'Betel:', 'engañado.', 'Lea.', 'Jaboc.', 'amanecer,', 'cadera.', 'Israel,', 'abraza,', 'tribus', 'edomitas,', 'pueblos.', 'José,', 'Suscríbete'],
    titular: [0, w(13) - 0.4],
    callouts: [['cBib', w(26), w(166) - 0.3], ['cBib2', w(166), w(251) - 0.3], ['cBib3', w(251), w(287) - 0.3], ['cBib4', w(287), w(323) - 0.3], ['cBib5', w(323), w(413) - 0.3], ['cHis', w(413), w(436) - 0.3], ['cHip', w(436), w(450) - 0.3]],
    bolt: BOLT });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
