X.listo(() => {
  const $ = K.$, mk = K.mk, S = X.seg, C = X.C, az = X.azar(3301);
  const P = X.TL.palabras, w = (i) => P[i].s;
  const CX = (i) => 960 + 2600 * i;
  const raiz = $('contenido');
  const G = (i, y = 540) => mk('g', { transform: `translate(${CX(i)} ${y})` }, raiz);
  const tx = (g, x, y, s, size, fill, o = {}) => { const e = mk('text', { x, y, 'text-anchor': o.a || 'middle', class: 'wl', style: `font-size:${size}px;fill:${fill};font-weight:800;${o.f ? 'font-family:' + o.f + ';' : ''}${o.ns ? 'stroke:none;' : ''}` }, g); e.textContent = s; return e; };
  const use = (g, id, x, y, sc = 1, extra = '') => mk('use', { href: '#' + id, transform: `translate(${x} ${y}) scale(${sc}) ${extra}` }, g);
  const AP = []; const ap = (e, a, b) => { AP.push([e, a, b]); return e; };
  const AC = '#FFC23B', MOR = '#C08BFF', AZ = '#7FD4FF', VE = '#7BD88F', RO = '#FF6A5A', CR = '#F3EEE6', GR = '#B8B0A4';
  const HEB = "'DejaVu Sans'";
  const frame = [];
  const SC = [0, 10, 23, 65, 100, 109, 155, 210, 257, 296, 309, 338, 393, 419, 452, 470, 518, 556, 569];
  const suelo = (g, y = 230, f = 'url(#g-tierra)') => mk('path', { d: `M-1100 ${y} Q0 ${y - 30} 1100 ${y} V700 H-1100 Z`, fill: f }, g);
  const tarjeta = (g, x, y, wd, ht, col = 'rgba(255,255,255,.18)') => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('rect', { x: -wd / 2, y: -ht / 2, width: wd, height: ht, rx: 26, fill: 'rgba(16,12,8,.82)', stroke: col, 'stroke-width': 4 }, gg); return gg; };
  const bocadillo = (g, x, y, wd, txt, col, cola) => { const gg = mk('g', { transform: `translate(${x} ${y})` }, g); mk('path', { d: `M${cola * 40} 40 L${cola * 100} 120 L${cola * 110} 40 Z`, fill: '#F3EEE6', stroke: col, 'stroke-width': 6, 'stroke-linejoin': 'round' }, gg); mk('rect', { x: -wd / 2, y: -55, width: wd, height: 110, rx: 30, fill: '#F3EEE6', stroke: col, 'stroke-width': 6 }, gg); mk('path', { d: `M${cola * 46} 52 L${cola * 104} 52`, stroke: '#F3EEE6', 'stroke-width': 8 }, gg); tx(gg, 0, 15, txt, 42, '#2A1E12', { ns: 1 }); return gg; };
  const traza = (p, a, b) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); frame.push((t) => p.setAttribute('stroke-dashoffset', (1 - C.inOut(S(t, a, b))).toFixed(3))); return p; };
  const humo = (g, x, y, recto, a) => { const ps = Array.from({ length: 16 }, () => mk('circle', { r: 10 + az() * 14, fill: '#CFC6B8', opacity: 0 }, g)); frame.push((t) => { const k = S(t, a, a + 0.8); ps.forEach((c, i) => { const u = ((t * 0.3 + i / 16) % 1); const dx = recto ? 10 * Math.sin(u * 8 + i) : 220 * u * u; const dy = recto ? -380 * u : -120 * u + 140 * u * u; c.setAttribute('cx', (x + dx).toFixed(0)); c.setAttribute('cy', (y + dy).toFixed(0)); c.setAttribute('opacity', (0.5 * k * Math.sin(Math.PI * u)).toFixed(2)); }); }); };

  // ===== 0 · gancho: dos ofrendas =====
  { const g = G(0, 560); suelo(g, 240);
    use(g, 'altar', -330, 240, 1.4); use(g, 'altar', 330, 240, 1.4);
    use(g, 'trigo', -360, 120, 0.8); use(g, 'trigo', -300, 125, 0.8); use(g, 'oveja', 330, 150, 0.9);
    humo(g, -330, 120, false, 0); humo(g, 330, 120, true, 0);
    use(g, 'persona', -620, 240, 1.7); use(g, 'persona', 620, 240, 1.7);
  }
  // ===== 1 · la serie =====
  { const g = G(1);
    ap(tx(g, 0, -190, 'LA BIBLIA EXPLICADA', 100, AC), w(11), null);
    ap(tx(g, 0, -100, 'EPISODIO 3', 44, MOR, { f: 'Mono' }), w(18), null);
    ap(tx(g, 0, 40, 'CAÍN Y ABEL', 120, CR), w(20), null);
    const fila = ap(mk('g', { transform: 'translate(0 220)' }, g), w(18), null); const dots = [];
    for (let i = 0; i < 10; i++) dots.push(mk('circle', { cx: -405 + i * 90, cy: 0, r: 20, fill: i < 2 ? AC : 'rgba(255,255,255,.18)', stroke: i === 2 ? AC : 'none', 'stroke-width': 5 }, fila));
    tx(fila, 0, 70, 'TEMPORADA 1 · GÉNESIS', 30, CR, { f: 'Mono' });
    frame.push((t) => dots[2].setAttribute('r', (20 + 6 * Math.abs(Math.sin(t * 3))).toFixed(1)));
  }
  // ===== 2 · Caín / caná =====
  { const g = G(2); suelo(g);
    const ev = ap(mk('g', {}, g), w(23), null); use(ev, 'mujer', -560, 230, 2.1); use(ev, 'bebe', -520, 40, 1.4);
    ap(tx(g, -540, -300, '«HE ADQUIRIDO UN VARÓN»', 46, CR), w(37), null);
    const a = ap(tarjeta(g, 120, -40, 380, 360, AC), w(46), null); tx(a, 0, -110, 'ADQUIRIR', 36, AC, { f: 'Mono' }); tx(a, 0, 30, 'קָנָה', 110, AC, { f: HEB }); tx(a, 0, 130, 'CANÁ', 54, CR);
    ap(tx(g, 390, -60, '≈', 120, CR), w(53), null);
    const b = ap(tarjeta(g, 640, -40, 340, 360, CR), w(55), null); tx(b, 0, -110, 'NOMBRE', 36, CR, { f: 'Mono' }); tx(b, 0, 30, 'קַיִן', 110, CR, { f: HEB }); tx(b, 0, 130, 'CAÍN', 54, AC);
    ap(tx(g, 380, 230, 'OTRO JUEGO DE PALABRAS', 44, AC), w(61), null);
    X.sonido(w(46), 'pop', 0.5); X.sonido(w(55), 'pop', 0.5);
  }
  // ===== 3 · Abel / Hével =====
  { const g = G(3);
    const c = ap(tarjeta(g, -420, -40, 520, 420, AZ), w(67), null); tx(c, 0, -130, 'ABEL', 40, AZ, { f: 'Mono' }); tx(c, 0, 30, 'הֶבֶל', 130, AZ, { f: HEB }); tx(c, 0, 150, 'HÉVEL', 56, CR);
    ap(tx(g, 330, -250, 'SOPLO', 84, CR), w(73), null); ap(tx(g, 330, -150, 'VAPOR', 84, CR), w(75), null);
    const vap = Array.from({ length: 22 }, () => mk('circle', { r: 14 + az() * 22, fill: '#DDE6F0', opacity: 0 }, g));
    frame.push((t) => { const k = S(t, w(73), w(75) + 0.5); vap.forEach((cc, i) => { const u = ((t * 0.18 + i / 22) % 1); cc.setAttribute('cx', (150 + 360 * (i % 5) / 4 + 30 * Math.sin(u * 6 + i)).toFixed(0)); cc.setAttribute('cy', (120 - 300 * u).toFixed(0)); cc.setAttribute('opacity', (0.32 * k * Math.sin(Math.PI * u)).toFixed(2)); }); });
    ap(tx(g, 330, 60, '«VANIDAD DE VANIDADES»', 50, AC), w(88), null); ap(tx(g, 330, 110, 'ECLESIASTÉS 1:2', 30, AC, { f: 'Mono' }), w(88), null);
    ap(tx(g, 0, 270, 'UN NOMBRE QUE ANUNCIA UNA VIDA CORTA', 50, CR), w(95), null);
  }
  // ===== 4 · los oficios =====
  { const g = G(4); suelo(g);
    const ca = ap(mk('g', {}, g), w(100) - 0.3, null); use(ca, 'persona', -520, 230, 2.0); for (let i = 0; i < 6; i++) use(ca, 'trigo', -820 + i * 60, 200, 0.9); tx(ca, -520, -280, 'CAÍN · AGRICULTOR', 50, AC);
    const ab = ap(mk('g', {}, g), w(104) - 0.3, null); use(ab, 'persona', 460, 230, 2.0); [[640, 230], [760, 210], [700, 270]].forEach(([x, y]) => use(ab, 'oveja', x, y, 1.0)); tx(ab, 520, -280, 'ABEL · PASTOR', 50, AZ);
    mk('path', { d: 'M0 -200 V200', stroke: 'rgba(255,255,255,.15)', 'stroke-width': 4, 'stroke-dasharray': '12 12' }, g);
  }
  // ===== 5 · las ofrendas =====
  { const g = G(5); suelo(g, 250);
    ap(tx(g, 0, -340, 'DOS OFRENDAS', 72, CR), w(113), null);
    const iz = ap(mk('g', {}, g), w(118), null); use(iz, 'altar', -380, 250, 1.6); use(iz, 'trigo', -420, 120, 0.9); use(iz, 'trigo', -340, 125, 0.9); tx(iz, -380, -210, 'FRUTOS DE LA TIERRA', 40, AC);
    const de = ap(mk('g', {}, g), w(124), null); use(de, 'altar', 380, 250, 1.6); use(de, 'oveja', 380, 140, 1.0); tx(de, 380, -210, 'LO MEJOR DEL REBAÑO', 40, AZ);
    const luz = ap(mk('path', { d: 'M300 -560 L460 -560 L520 160 L240 160 Z', fill: '#FFE9A0', opacity: 0.18 }, g), w(143), null);
    ap(tx(g, 380, -150, 'CON AGRADO', 44, AC), w(145), null);
    humo(g, -380, 120, false, w(150)); humo(g, 380, 120, true, w(143));
    X.sonido(w(143), 'notificacion', 0.35);
  }
  // ===== 6 · ¿por qué? =====
  { const g = G(6);
    ap(tx(g, 0, -320, '¿POR QUÉ?', 110, AC), w(155), null);
    ap(tx(g, 0, -230, 'EL TEXTO NO LO EXPLICA', 40, CR, { f: 'Mono' }), w(159), null);
    [['LO MEJOR', 'O SOLO ALGO', -520, 171, CR], ['CON FE', 'HEBREOS 11:4', 0, 188, MOR], ['PASTORES', 'Y AGRICULTORES', 520, 201, VE]].forEach(([a, b, x, i, col]) => { const c = ap(tarjeta(g, x, 20, 420, 260, col), w(i) - 0.3, null); tx(c, 0, -10, a, 62, col); tx(c, 0, 60, b, 34, CR, { f: 'Mono' }); X.sonido(w(i) - 0.3, 'pop', 0.45); });
    ap(tx(g, 0, 260, 'EL GÉNESIS GUARDA SILENCIO', 56, AC), w(206), null);
  }
  // ===== 7 · el pecado a la puerta =====
  { const g = G(7); suelo(g);
    const aura = mk('circle', { cx: -500, cy: 80, r: 200, fill: '#FF3A2A', opacity: 0 }, g);
    use(g, 'persona', -500, 230, 2.1);
    const puerta = ap(mk('g', { transform: 'translate(320 230)' }, g), w(231), null);
    mk('path', { d: 'M-170 0 V-400 H170 V0', fill: 'none', stroke: '#8A6A40', 'stroke-width': 24 }, puerta); mk('rect', { x: -150, y: -390, width: 300, height: 390, fill: '#0A0806' }, puerta);
    const fi = use(puerta, 'fiera', 0, 0, 1.4);
    ap(tx(g, 320, -260, 'EL PECADO, A LA PUERTA', 52, RO), w(232), w(239));
    const h = ap(tarjeta(g, 320, -250, 460, 220, RO), w(240), null); tx(h, -90, 30, 'רֹבֵץ', 90, RO, { f: HEB }); tx(h, 110, -5, 'ROBETS', 44, CR); tx(h, 110, 40, 'AGAZAPADO', 30, CR, { f: 'Mono' });
    ap(tx(g, -500, -280, 'TÚ DEBES DOMINARLO', 52, AC), w(253), null);
    frame.push((t) => { aura.setAttribute('opacity', (0.22 * S(t, w(211), w(213)) * (0.8 + 0.2 * Math.sin(t * 5))).toFixed(2)); fi.setAttribute('transform', `translate(0 ${(-6 * Math.sin(t * 2.4)).toFixed(1)}) scale(1.4)`); });
  }
  // ===== 8 · el hueco del versículo 8 =====
  { const g = G(8);
    ap(tx(g, 0, -330, 'GÉNESIS 4:8', 50, MOR, { f: 'Mono' }), w(262), null);
    const v = ap(tarjeta(g, 0, -120, 1200, 200, 'rgba(255,255,255,.25)'), w(266), null);
    tx(v, -170, 18, 'CAÍN HABLÓ CON SU HERMANO ABEL:', 46, CR);
    const hueco = mk('rect', { x: 260, y: -36, width: 300, height: 70, rx: 12, fill: 'none', stroke: AC, 'stroke-width': 5, 'stroke-dasharray': '14 10' }, v);
    const relleno = ap(tx(v, 410, 16, '«VAMOS AL CAMPO»', 34, AC), w(293) - 0.2, null);
    ap(tx(g, 0, 50, 'EN EL HEBREO, FALTAN LAS PALABRAS', 46, RO), w(282), w(290));
    const gr = ap(mk('g', { transform: 'translate(0 120)' }, g), w(289), null); use(gr, 'rollo', -260, 40, 0.75); tx(gr, 40, 30, 'TRADUCCIÓN GRIEGA', 46, AC, { a: 'start' }); tx(gr, 40, 80, 'SEPTUAGINTA', 32, CR, { f: 'Mono', a: 'start' });
    frame.push((t) => hueco.setAttribute('opacity', (0.5 + 0.5 * Math.abs(Math.sin(t * 3))).toFixed(2)));
    X.sonido(w(293), 'click', 0.5);
  }
  // ===== 9 · en el campo (sin violencia: Abel se desvanece como un soplo) =====
  { const g = G(9);
    const cielo = mk('rect', { x: -1100, y: -600, width: 2200, height: 900, fill: '#3A1E14', opacity: 0 }, g);
    suelo(g, 240);
    use(g, 'persona', -160, 240, 2.1);
    const abel = mk('g', {}, g); use(abel, 'persona', 200, 240, 2.1);
    const vap = Array.from({ length: 30 }, () => mk('circle', { r: 8 + az() * 16, fill: '#DDE6F0', opacity: 0 }, g));
    ap(tx(g, 0, -320, 'EN EL CAMPO', 64, CR), w(297), null);
    frame.push((t) => { const k = C.inOut(S(t, w(302), w(308) + 0.4)); abel.setAttribute('opacity', (1 - k).toFixed(2)); cielo.setAttribute('opacity', (0.85 * k).toFixed(2));
      vap.forEach((c, i) => { const u = Math.max(0, Math.min(1, k * 1.4 - (i % 10) * 0.04)); c.setAttribute('cx', (200 + 60 * Math.sin(i * 1.7) + 40 * u * Math.sin(i)).toFixed(0)); c.setAttribute('cy', (120 - (i % 6) * 40 - 300 * u).toFixed(0)); c.setAttribute('opacity', (0.5 * Math.sin(Math.PI * u)).toFixed(2)); }); });
    X.sonido(w(305), 'whoosh', 0.35);
  }
  // ===== 10 · ¿dónde está tu hermano? =====
  { const g = G(10); suelo(g, 240, '#3A2A1A');
    ap(tx(g, 0, -320, '¿DÓNDE ESTÁ TU HERMANO?', 86, AC), w(311) - 0.1, null);
    use(g, 'persona', -300, 240, 2.1);
    ap(bocadillo(g, 140, -120, 880, '¿SOY YO EL GUARDIÁN DE MI HERMANO?', RO, -1), w(330), null);
    ap(tx(g, 140, -140, '«NO LO SÉ»', 64, CR), w(327), w(330));
    X.sonido(w(330), 'pop', 0.45);
  }
  // ===== 11 · sangres =====
  { const g = G(11);
    ap(tx(g, 0, -330, 'LA VOZ DE LA SANGRE CLAMA DESDE LA TIERRA', 52, CR), w(341), w(371));
    const a = ap(tarjeta(g, -330, -60, 420, 320, CR), w(355), null); tx(a, 0, -90, 'SANGRE', 34, CR, { f: 'Mono' }); tx(a, 0, 40, 'דָּם', 110, CR, { f: HEB }); tx(a, 0, 120, 'DAM', 44, CR);
    ap(tx(g, 0, -80, '→', 110, AC), w(359), null);
    const b = ap(tarjeta(g, 330, -60, 420, 320, RO), w(360), null); tx(b, 0, -90, 'SANGRES', 34, RO, { f: 'Mono' }); tx(b, 0, 40, 'דְּמֵי', 110, RO, { f: HEB }); tx(b, 0, 120, 'DEMÉ · PLURAL', 40, CR);
    const arbol = ap(mk('g', { transform: 'translate(0 240)' }, g), w(371), null);
    const ramas = []; const rama = (x, y, ang, len, n) => { if (n === 0) return; const x2 = x + len * Math.sin(ang), y2 = y - len * Math.cos(ang); ramas.push([mk('path', { d: `M${x} ${y} L${x2.toFixed(0)} ${y2.toFixed(0)}`, stroke: AC, 'stroke-width': 2 + n, fill: 'none', 'stroke-linecap': 'round', opacity: 0.7 }, arbol), 4 - n]); mk('circle', { cx: x2, cy: y2, r: 4 + n, fill: AC }, arbol); rama(x2, y2, ang - 0.5, len * 0.75, n - 1); rama(x2, y2, ang + 0.5, len * 0.75, n - 1); };
    rama(0, 40, -1.2, 120, 4); rama(0, 40, 1.2, 120, 4); rama(0, 40, 0, 110, 4);
    frame.push((t) => ramas.forEach(([p, d]) => p.setAttribute('opacity', (0.7 * S(t, w(371) + d * 0.35, w(371) + d * 0.35 + 0.4)).toFixed(2))));
    ap(tx(g, 0, -330, 'QUIEN DESTRUYE UNA VIDA, DESTRUYE UN MUNDO ENTERO', 46, AC), w(385), null);
    X.sonido(w(360), 'pop', 0.5);
  }
  // ===== 12 · el castigo =====
  { const g = G(12); suelo(g, 230, '#5A4630');
    for (let i = 0; i < 14; i++) mk('path', { d: `M${-900 + i * 140} ${260 + (i % 3) * 30} l40 30 l-20 40 l50 20`, stroke: '#2A1E12', 'stroke-width': 5, fill: 'none' }, g);
    const per = mk('g', {}, g); use(per, 'persona', 0, 230, 2.0);
    ap(tx(g, -420, -300, 'LA TIERRA NO DARÁ FRUTO', 50, CR), w(396), null);
    ap(tx(g, 420, -300, 'ERRANTE', 70, AC), w(404), null);
    ap(bocadillo(g, 330, -120, 760, '¡MI CASTIGO ES DEMASIADO GRANDE!', RO, -1), w(407), null);
    frame.push((t) => per.setAttribute('transform', `translate(${(-500 + 160 * S(t, w(400), w(420))).toFixed(0)} 0)`));
  }
  // ===== 13 · la marca de Caín =====
  { const g = G(13); suelo(g);
    use(g, 'persona', -420, 230, 2.2);
    const marca = ap(mk('g', { transform: 'translate(-420 -55)' }, g), w(424), null); const halo = mk('circle', { r: 60, fill: 'url(#g-halo)' }, marca); mk('circle', { r: 16, fill: '#FFF4C0' }, marca);
    ap(tx(g, 300, -300, 'LA MARCA DE CAÍN', 72, AC), w(434), null);
    ap(tx(g, 300, -220, '¿CÓMO ERA? EL TEXTO NO LO DICE', 38, CR, { f: 'Mono' }), w(437), null);
    const m = ap(tarjeta(g, 120, 30, 340, 140, RO), w(445), null); tx(m, 0, 16, 'MALDICIÓN', 48, RO); const tach = ap(mk('path', { d: 'M-150 0 H150', stroke: RO, 'stroke-width': 10 }, m), w(447), null);
    const p = ap(tarjeta(g, 500, 30, 360, 140, VE), w(449), null); tx(p, 0, 16, 'PROTECCIÓN ✓', 46, VE);
    frame.push((t) => halo.setAttribute('r', (55 + 12 * Math.sin(t * 4)).toFixed(1)));
    X.sonido(w(449), 'pop', 0.5);
  }
  // ===== 14 · Nod =====
  { const g = G(14);
    mk('rect', { x: -860, y: -300, width: 1720, height: 560, rx: 30, fill: '#C9B184', opacity: 0.14 }, g);
    const ed = ap(mk('g', { transform: 'translate(-520 40)' }, g), w(452), null); mk('circle', { r: 90, fill: '#3F8A44', opacity: 0.6 }, ed); use(ed, 'arbol', 0, 60, 0.8); tx(ed, 0, 150, 'EDÉN', 44, VE);
    ap(traza(mk('path', { d: 'M-380 40 C-150 -60 150 -60 380 40', stroke: AC, 'stroke-width': 10, fill: 'none', 'stroke-dasharray': '1 1' }, g), w(454), w(459)), w(454), null);
    ap(tx(g, 0, -90, 'AL ORIENTE →', 40, AC, { f: 'Mono' }), w(460), null);
    const nod = ap(mk('g', { transform: 'translate(520 40)' }, g), w(459), null); mk('circle', { r: 90, fill: '#8A6A3A', opacity: 0.5 }, nod); tx(nod, 0, 20, 'NOD', 64, CR);
    const hb = ap(mk('g', { transform: 'translate(0 220)' }, g), w(464), null); tx(hb, -200, 0, 'נוֹד', 80, CR, { f: HEB }); tx(hb, 0, -10, '≈', 70, AC); tx(hb, 200, 0, 'נָד', 80, AC, { f: HEB }); tx(hb, 200, 50, 'ERRANTE', 30, AC, { f: 'Mono' }); tx(hb, -200, 50, 'NOD', 30, CR, { f: 'Mono' });
  }
  // ===== 15 · ¿con quién se casó Caín? =====
  { const g = G(15);
    ap(tx(g, 0, -320, '¿CON QUIÉN SE CASÓ CAÍN?', 80, AC), w(470), null);
    ap(tx(g, 0, -235, 'EL GÉNESIS NO LO DICE', 40, CR, { f: 'Mono' }), w(482), null);
    const a = ap(tarjeta(g, -420, 30, 520, 300, MOR), w(486), null); tx(a, 0, -70, 'GÉNESIS 5:4', 34, MOR, { f: 'Mono' }); tx(a, 0, 20, 'ADÁN TUVO', 52, CR); tx(a, 0, 85, 'HIJOS E HIJAS', 52, CR);
    const b = ap(tarjeta(g, 420, 30, 520, 300, GR), w(495), null); use(b, 'rollo', -170, 0, 0.6); tx(b, 60, -60, 'JUBILEOS', 44, GR); tx(b, 60, -15, 'NO ESTÁ EN LA BIBLIA', 24, CR, { f: 'Mono' });
    ap(tx(b, 60, 80, 'AWÁN', 70, AC), w(511), null);
  }
  // ===== 16 · la ciudad de Enoc y los oficios =====
  { const g = G(16);
    const ci = ap(mk('g', { transform: 'translate(0 -150) scale(0.8)' }, g), w(519), null);
    mk('path', { d: 'M-300 120 V-60 H-260 V-90 H-220 V-60 H-160 V-90 H-120 V-60 H120 V-90 H160 V-60 H220 V-90 H260 V-60 H300 V120 Z', fill: '#9A8466' }, ci); mk('path', { d: 'M-50 120 V30 Q0 -20 50 30 V120 Z', fill: '#3A2A1A' }, ci);
    tx(ci, 0, -130, 'LA PRIMERA CIUDAD', 44, CR, { f: 'Mono' });
    ap(tx(g, 0, -10, 'ENOC', 76, AC), w(530), null);
    [['tienda', 'PASTORES', -560, 541], ['lira', 'MÚSICOS', 0, 546], ['yunque', 'HERREROS', 560, 550]].forEach(([id, n, x, i]) => { const c = ap(mk('g', { transform: `translate(${x} 150)` }, g), w(i) - 0.2, null); use(c, id, 0, 0, 1.2); tx(c, 0, 120, n, 44, CR); X.sonido(w(i) - 0.2, 'pop', 0.4); });
  }
  // ===== 17 · Set =====
  { const g = G(17); suelo(g);
    use(g, 'mujer', -300, 230, 2.1); ap(use(g, 'bebe', -260, 40, 1.4), w(563), null);
    ap(tx(g, 300, -120, 'SET', 140, AC), w(564), null);
    ap(tx(g, 300, -20, 'EN LUGAR DE ABEL', 46, CR), w(565), null);
  }
  // ===== 18 · próximo episodio =====
  { const g = G(18);
    ap(tx(g, -260, -300, 'PRÓXIMO EPISODIO', 44, MOR, { f: 'Mono' }), w(570), null);
    ap(tx(g, -260, -205, 'EL DILUVIO Y', 84, CR), w(573), null); ap(tx(g, -260, -120, 'EL ARCA DE NOÉ', 84, AC), w(577), null);
    const ar = ap(mk('g', { transform: 'translate(-420 160)' }, g), w(577), null); use(ar, 'arca', 0, 0, 1.1); mk('path', { d: 'M-300 90 Q-200 60 -100 90 T100 90 T300 90', stroke: '#3A8AC8', 'stroke-width': 14, fill: 'none' }, ar);
    const sus = ap(mk('g', { transform: 'translate(260 140)' }, g), w(580) - 0.2, null); mk('rect', { x: -230, y: -60, width: 460, height: 120, rx: 60, fill: '#E5252A' }, sus); tx(sus, 0, 20, 'SUSCRÍBETE', 60, '#fff');
    ap(tx(g, 260, 270, 'DEL GÉNESIS AL APOCALIPSIS', 40, AC), w(587), null);
    frame.push((t) => { const k = Math.sin(Math.PI * S(t, w(580) + 0.2, w(580) + 0.6)); sus.setAttribute('transform', `translate(260 140) scale(${(1 - 0.08 * k).toFixed(3)})`); ar.setAttribute('transform', `translate(-420 ${(160 + 6 * Math.sin(t * 1.5)).toFixed(1)}) rotate(${(1.5 * Math.sin(t * 1.1)).toFixed(2)})`); });
    X.sonido(w(580) + 0.3, 'click', 0.6); X.sonido(w(571), 'notificacion', 0.4);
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

  const base = K.base({ cam, color: '#FFC23B', semilla: 3303,
    claves: ['asesinato', 'ofrenda.', 'caná,', 'Caín.', 'Hével,', 'soplo,', 'vapor.', 'vanidades.', 'agrado', '¿Por', 'qué?', 'mejor,', 'fe.', 'silencio.', 'pecado', 'puerta,', 'fiera', 'dominarlo.', 'hueco.', 'campo.', '¿dónde', 'guardián', 'sangre', 'sangres.', 'mundo', 'errante.', 'señal,', 'marca', 'protección.', 'Nod,', 'Awán,', 'Enoc,', 'músicos,', 'herreros', 'Set,', 'diluvio', 'Noé.', 'Suscríbete'],
    titular: [0, 6.2],
    callouts: [['cBib', w(23), w(155) - 0.3], ['cHip', w(165), w(210) - 0.3], ['cBib2', w(210), w(257) - 0.3], ['cHis', w(285), w(296) - 0.3], ['cHis2', w(362), w(393) - 0.3], ['cBib3', w(393), w(470) - 0.3], ['cHis3', w(495), w(518) - 0.3]],
    bolt: [
      { a: 6.4, b: w(23) - 0.3, x: 1720, s: 0.9, ex: 'picaro', pose: 'senala' },
      { a: w(257), b: w(285) - 0.2, x: 1770, s: 0.62, ex: 'sorpresa', pose: 'explica', mudo: true },
      { a: w(452), b: w(470) - 0.4, x: 1770, s: 0.62, ex: 'contento', pose: 'explica', mudo: true },
      { a: w(470), b: w(495) - 0.3, x: 1770, s: 0.62, ex: 'duda', pose: 'piensa', mudo: true },
      { a: w(569), b: X.dur, x: 1720, s: 0.95, ex: 'contento', pose: 'explica', adios: w(580) }] });
  return (t) => { base(t); AP.forEach(([e, a, b]) => K.vis(e, t, a, b)); frame.forEach((f) => f(t)); };
});
