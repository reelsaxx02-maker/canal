/* Base común de las escenas con Bolt: cámara, subtítulos, Bolt, titular y callouts */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const K = {};
  K.$ = (id) => document.getElementById(id);
  K.mk = (tag, at, padre) => { const e = document.createElementNS(NS, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); if (padre) padre.appendChild(e); return e; };
  K.mezcla = (a, b, k) => { k = Math.max(0, Math.min(1, k)); const p = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)); const A1 = p(a), B1 = p(b); return '#' + A1.map((v, i) => Math.round(v + (B1[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  K.vis = (id, t, a, b) => { const S = X.seg, C = X.C; const v = C.suave(S(t, a - 0.2, a + 0.2)) * (b == null ? 1 : 1 - S(t, b - 0.3, b)); const el = typeof id === 'string' ? K.$(id) : id; el.setAttribute('opacity', v.toFixed(3)); return v; };
  K.motas = (g, n, seed, x0 = -1400, w = 12500) => { const az = X.azar(seed); for (let i = 0; i < n; i++) K.mk('circle', { cx: (x0 + az() * w).toFixed(0), cy: (-1400 + az() * 3600).toFixed(0), r: (1 + az() * 2.4).toFixed(1), fill: '#FFF', opacity: (0.1 + az() * 0.3).toFixed(2) }, g); };
  K.trazo = (id, k) => { const el = typeof id === 'string' ? K.$(id) : id; el.setAttribute('pathLength', 100); el.setAttribute('stroke-dasharray', `${(100 * k).toFixed(2)} 100`); el.setAttribute('opacity', k > 0.01 ? 1 : 0); };
  K.k = (t, a, d = 0.6) => X.C.suave(X.seg(t, a, a + d));
  K.cuenta = (id, t, a, b, v0, v1, fmt) => { const k = X.C.suave(X.seg(t, a, b)); const v = v0 + (v1 - v0) * k; K.$(id).textContent = fmt ? fmt(v) : Math.round(v).toLocaleString('es-ES'); };
  K.olas = (g, n, w, y, color, op) => Array.from({ length: n }, (_, i) => K.mk('path', { fill: 'none', stroke: color, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: op }, g));
  K.olasDibuja = (arr, t, x0, w, y, amp) => arr.forEach((p, i) => { let d = ''; for (let x = 0; x <= w; x += 30) { const yy = y + i * 34 + amp * Math.sin(x / 70 + t * 2 + i * 1.3); d += (x ? 'L' : 'M') + (x0 + x) + ' ' + yy.toFixed(1); } p.setAttribute('d', d); });
  // o = { cam, claves, color, semilla, callouts:[[id,a,b]], bolt:{ sale, mid:[a,b,ex,pose], fin, adios } }
  K.base = (o) => {
    const $ = K.$, S = X.seg, C = X.C;
    const svg = $('mundo-svg'); X.defs(svg); X.materiales(svg);
    X.sonido(0, 'whoosh', 0.7);
    o.cam.slice(2).forEach((c) => X.sonido(c.t - (c.dur ?? 1.1) * 0.6, 'whoosh', 0.45));
    const subs = X.subtitulos($('subs'), { max: 3, y: 1470, claves: o.claves });
    const grano = X.grano($('lienzo'), 0.06);
    const pp = X.primerPlano($('lienzo'), { n: 6, tipo: 'bokeh', color: o.color || '#FFB13B', semilla: o.semilla || 7, prof: [1.7, 2.5], blur: [24, 40], op: [0.04, 0.08] });
    const bolt = Bolt.capa($('lienzo'));
    const b = o.bolt;
    // ritmo: golpes de zoom (o.golpes + cada rótulo), destello y barrido en cada cambio de plano
    const golpes = [...(o.golpes || []), ...(o.callouts || []).map((c) => c[1])].sort((p, q) => p - q);
    golpes.forEach((g) => X.sonido(g, 'pop', 0.35));
    const cortes = o.cam.slice(2).map((c) => c.t - (c.dur ?? 1.1) * 0.5);
    const flash = document.createElement('div');
    flash.style.cssText = 'position:absolute;inset:0;background:#FFF;pointer-events:none;opacity:0;z-index:5';
    $('lienzo').appendChild(flash);
    const mundo = $('mundo-svg');
    const POSES = [['contento', 'explica'], ['picaro', 'senala'], ['sorpresa', 'quieto'], ['piensa', 'piensa'], ['contento', 'lupa']];
    const gest = []; if (b.mid) { let i = 0; for (let tg = b.mid[0] + 3.5; tg < b.mid[1] - 1.2; tg += 3.8) gest.push([tg, ...POSES[i++ % POSES.length]]); }
    return (t) => {
      X.camara($('cam'), t, o.cam);
      let z = 1, sx = 0, sy = 0, bl = 0, fl = 0;
      golpes.forEach((g) => { const u = t - g; if (u > -0.05 && u < 0.5) { const k = Math.sin(Math.PI * Math.min(1, Math.max(0, u / 0.5))); z += 0.06 * k; sx += 9 * k * Math.sin(u * 60); sy += 7 * k * Math.cos(u * 47); } });
      cortes.forEach((c) => { const u = Math.abs(t - c); if (u < 0.3) { const k = 1 - u / 0.3; bl = Math.max(bl, 10 * k); fl = Math.max(fl, 0.25 * k * k); } });
      mundo.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${z.toFixed(4)})`;
      mundo.style.filter = bl > 0.2 ? `blur(${bl.toFixed(1)}px)` : '';
      flash.style.opacity = fl.toFixed(3);
      let gEx = b.mid ? b.mid[2] : 'piensa', gPose = b.mid ? b.mid[3] : 'piensa', salto = 0;
      gest.forEach(([tg, e2, p2]) => { if (t >= tg) { gEx = e2; gPose = p2; const u = t - tg; if (u < 0.4) salto = Math.sin(Math.PI * u / 0.4); } });
      $('barraP').style.width = (100 * t / X.dur).toFixed(2) + '%';
      pp(t); grano(t);
      (o.callouts || []).forEach(([id, a, z]) => X.anima($(id), t, { entra: a, dur: 0.6, sale: z, desde: { x: -60, y: 0, blur: 14, s: 0.9 }, curva: 'blando' }));
      const bIn = C.out(S(t, 0.1, 0.7)), bOut = C.in(S(t, b.sale - 0.4, b.sale));
      const bM = b.mid ? C.out(S(t, b.mid[0] - 0.2, b.mid[0] + 0.3)) * (1 - C.in(S(t, b.mid[1] - 0.4, b.mid[1]))) : 0;
      const bF = C.out(S(t, b.fin, b.fin + 0.6));
      if (t < b.sale) bolt.dibuja(t, { x: 900 + 340 * (1 - bIn) + 340 * bOut, y: 1450, s: 1.25, ex: 'picaro', pose: 'senala', inclina: -4, op: bIn * (1 - bOut), blur: 10 * (1 - bIn) });
      else if (t < b.fin) bolt.dibuja(t, { x: 140 - 320 * (1 - bM), y: 1450 - 24 * salto, s: 0.95, ex: gEx, pose: gPose, op: bM, mudo: true });
      else bolt.dibuja(t, { x: 900 + 340 * (1 - bF), y: 1450, s: 1.2, ex: t > b.adios - 0.3 ? 'guino' : 'contento', pose: t > b.adios - 0.4 ? 'saluda' : 'explica', op: bF, blur: 10 * (1 - bF) });
      X.anima($('titular'), t, { entra: 0, sale: b.sale - 0.5, desde: { y: -40, blur: 18, s: 0.94 }, curva: 'firme' });
      subs.dibuja(t);
    };
  };
  window.K = K;
})();
