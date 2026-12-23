/* VIVA · «modo color» para los vídeos largos (1920×1080): fondos de rayos saturados que giran, pared de color,
   personajes de colores con ojos y contorno que se mueven, y entradas con rebote. Se carga después de kit.js.
   const V = VIVA(raiz, CX); V.frame(t, activa) en el bucle; V.fondo(g,i,tipo); V.persona(g,x,y,sc,tipo); V.pop(e,a,b). */
window.VIVA = function () {
  const mk = K.mk, C = X.C, S = X.seg;
  const PAL = [['#FF9F1C', '#F4511E'], ['#1FA2FF', '#1247D8'], ['#FF4F8B', '#B5179E'], ['#22C55E', '#0B7A4B'], ['#A855F7', '#5B21B6'], ['#FFC21A', '#F07C00'], ['#14C8C8', '#0B5FA5'], ['#FF5A4F', '#C2185B']];
  const NOCHE = [['#5B4BFF', '#1E1470'], ['#7C3AED', '#2E1065'], ['#2563EB', '#141B6B']];
  const ROPA = ['#FF4D4D', '#1FA2FF', '#FFC21A', '#22C55E', '#A855F7', '#FF7AB6', '#FF8A1A', '#14C8C8'], PIEL = ['#F6C99A', '#E3A574', '#B9764A', '#FAD7B0', '#8A5534'], PELO = ['#3A2414', '#1E1A1A', '#A8541E', '#E8B84A', '#5A2E1A'];
  const NEG = '#16181D', svg = K.$('mundo-svg'), defs = svg.querySelector('defs');
  let uid = 0; const giro = [], vida = [], pops = [];
  const grad = ([a, b]) => { const id = 'vg' + (uid++); const r = mk('radialGradient', { id, gradientUnits: 'userSpaceOnUse', cx: 0, cy: -40, r: 1150 }, defs); mk('stop', { offset: 0, 'stop-color': a }, r); mk('stop', { offset: 1, 'stop-color': b }, r); return `url(#${id})`; };
  const pt = mk('pattern', { id: 'v-puntos', width: 46, height: 46, patternUnits: 'userSpaceOnUse' }, defs); mk('circle', { cx: 12, cy: 12, r: 8, fill: '#000' }, pt); mk('circle', { cx: 35, cy: 35, r: 8, fill: '#000' }, pt);
  const rayos = () => { let d = ''; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7, b = a + Math.PI / 14; d += `M0 0 L${(1900 * Math.cos(a)).toFixed(0)} ${(1900 * Math.sin(a)).toFixed(0)} L${(1900 * Math.cos(b)).toFixed(0)} ${(1900 * Math.sin(b)).toFixed(0)} Z`; } return d; };
  let clip = 0;
  const fondo = (g, i, tipo = 'dia') => {
    if (g._viva) return; g._viva = true;
    const p = tipo === 'noche' ? NOCHE[i % 3] : PAL[(i * 3 + (i / 8 | 0)) % 8], id = 'vc' + (clip++);
    const cp = mk('clipPath', { id }, defs); mk('rect', { x: -1300, y: -800, width: 2600, height: 1600 }, cp);
    const f = mk('g', { 'clip-path': `url(#${id})` }); g.insertBefore(f, g.firstChild);
    mk('rect', { x: -1300, y: -800, width: 2600, height: 1600, fill: grad(p) }, f);
    const r = mk('path', { d: rayos(), fill: '#fff', opacity: tipo === 'noche' ? 0.07 : 0.15 }, f); giro.push([i, r]);
    mk('rect', { x: -1300, y: 60, width: 2600, height: 740, fill: 'url(#v-puntos)', opacity: 0.07 }, f);
  };
  const pared = (g, i) => {
    fondo(g, i); mk('rect', { x: -1300, y: 300, width: 2600, height: 500, fill: '#C46A2B' }, g);
    for (let x = -1300; x < 1300; x += 170) mk('path', { d: `M${x} 300 L${x * 1.5} 800`, stroke: '#8E4517', 'stroke-width': 5 }, g);
    mk('rect', { x: -1300, y: 276, width: 2600, height: 30, fill: '#FFF3D6', stroke: NEG, 'stroke-width': 5 }, g);
  };
  let n = 0;
  const persona = (g, x, y, sc, tipo = 'persona', extra = '', i = 0) => {
    const e = mk('g', { transform: `translate(${x} ${y}) scale(${sc}) ${extra}` }, g), b = mk('g', {}, e), k = n++;
    const ro = ROPA[(k * 5) % 8], pi = PIEL[(k * 3) % 5], pe = PELO[(k * 7) % 5], L = { stroke: NEG, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
    const b1 = mk('path', { d: 'M-30 -76 L-48 -34', stroke: NEG, 'stroke-width': 21, 'stroke-linecap': 'round' }, b), b2 = mk('path', { d: 'M30 -76 L48 -34', stroke: NEG, 'stroke-width': 21, 'stroke-linecap': 'round' }, b);
    const c1 = mk('path', { d: 'M-30 -76 L-48 -34', stroke: ro, 'stroke-width': 12, 'stroke-linecap': 'round' }, b), c2 = mk('path', { d: 'M30 -76 L48 -34', stroke: ro, 'stroke-width': 12, 'stroke-linecap': 'round' }, b);
    if (tipo === 'mujer') mk('path', { d: 'M-30 -122 Q0 -168 30 -122 L36 -76 H-36 Z', fill: pe, ...L }, b);
    mk('path', { d: tipo === 'mujer' ? 'M-26 -90 Q0 -98 26 -90 L48 0 H-48 Z' : 'M-30 -88 Q0 -98 30 -88 L36 0 H-36 Z', fill: ro, ...L }, b);
    mk('circle', { cx: 0, cy: -118, r: 26, fill: pi, ...L }, b);
    mk('path', { d: 'M-27 -122 Q-24 -150 0 -148 Q24 -150 27 -122 Q8 -136 -27 -122 Z', fill: pe, ...L, 'stroke-width': 4 }, b);
    const o = mk('g', {}, b); [-9, 9].forEach((q) => { mk('ellipse', { cx: q, cy: -116, rx: 6.5, ry: 7.5, fill: '#fff' }, o); mk('circle', { cx: q + 1, cy: -115, r: 3.6, fill: NEG }, o); });
    mk('path', { d: 'M-7 -103 Q0 -97 7 -103', stroke: NEG, 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, b);
    vida.push([i, b, k * 1.7]); return e;
  };
  // entrada con rebote: envuelve el elemento sin tocar su transform
  const pop = (e, a, b) => { const w = mk('g', { style: 'transform-box:fill-box;transform-origin:center' }); e.parentNode.insertBefore(w, e); w.appendChild(e); pops.push([w, a, b]); return e; };
  // líneas de cómic en los bordes, 0,4 s en cada golpe
  const cap = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); cap.setAttribute('viewBox', '0 0 1920 1080'); cap.style.cssText = 'position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none;z-index:4'; K.$('lienzo').appendChild(cap);
  const az = X.azar(77), LI = []; for (let i = 0; i < 44; i++) { const a = i / 44 * 2 * Math.PI + az() * 0.08, r = 700 + az() * 170, g = 0.010 + az() * 0.016; LI.push([a, r, g]); }
  const lp = mk('path', { fill: '#fff', d: '' }, cap);
  const lineas = (t, L) => { const g = L.find((q) => t >= q && t < q + 0.4); if (g == null) { cap.style.display = 'none'; return; } cap.style.display = ''; const u = (t - g) / 0.4, fr = Math.floor(u * 6);
    lp.setAttribute('opacity', (0.85 * (1 - u)).toFixed(2)); lp.setAttribute('d', LI.map(([a, r, w], i) => { const rr = r + ((i * 37 + fr * 53) % 90) + u * 160, P = (q, R) => `${(960 + R * 1.25 * Math.cos(q)).toFixed(0)} ${(540 + R * 0.8 * Math.sin(q)).toFixed(0)}`; return `M${P(a, rr)} L${P(a - w, 1500)} L${P(a + w, 1500)} Z`; }).join('')); };
  const NS = { lineas, NEG, ROPA, PAL, fondo, pared, persona, pop,
    frame: (t, cerca) => {
      giro.forEach(([i, r]) => { if (cerca(i)) r.setAttribute('transform', `translate(0 -40) rotate(${(t * 5).toFixed(2)})`); });
      vida.forEach(([i, b, f]) => { if (cerca(i)) b.setAttribute('transform', `translate(0 ${(-7 * Math.abs(Math.sin(t * 4 + f))).toFixed(1)}) rotate(${(3 * Math.sin(t * 4 + f)).toFixed(2)})`); });
      pops.forEach(([w, a, b]) => { const u = t - a + 0.12; let s = 0; if (u > 0) { const k = Math.min(1, u / 0.42); s = 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2); } if (b != null) s *= 1 - S(t, b - 0.2, b); w.style.display = s <= 0.01 ? 'none' : ''; w.style.transform = s === 1 ? '' : `scale(${Math.max(0.01, s).toFixed(3)})`; });
    } };
  return NS;
};
