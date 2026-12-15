/* Base común de los episodios horizontales (1920×1080) con Bolt: cámara, subtítulos, Bolt, titular y callouts */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const K = {};
  K.$ = (id) => document.getElementById(id);
  K.mk = (tag, at, padre) => { const e = document.createElementNS(NS, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); if (padre) padre.appendChild(e); return e; };
  K.vis = (id, t, a, b) => { const S = X.seg, C = X.C; const v = C.suave(S(t, a - 0.2, a + 0.2)) * (b == null ? 1 : 1 - S(t, b - 0.3, b)); const el = typeof id === 'string' ? K.$(id) : id; el.setAttribute('opacity', v.toFixed(3)); return v; };
  K.motas = (g, n, seed, x0, w) => { const az = X.azar(seed); for (let i = 0; i < n; i++) K.mk('circle', { cx: (x0 + az() * w).toFixed(0), cy: (-700 + az() * 2400).toFixed(0), r: (1 + az() * 2.4).toFixed(1), fill: '#FFF', opacity: (0.08 + az() * 0.25).toFixed(2) }, g); };
  K.trazo = (id, k) => { const el = typeof id === 'string' ? K.$(id) : id; el.setAttribute('pathLength', 100); el.setAttribute('stroke-dasharray', `${(100 * k).toFixed(2)} 100`); el.setAttribute('opacity', k > 0.01 ? 1 : 0); };
  K.k = (t, a, d = 0.6) => X.C.suave(X.seg(t, a, a + d));
  K.cuenta = (id, t, a, b, v0, v1, fmt) => { const k = X.C.suave(X.seg(t, a, b)); const v = v0 + (v1 - v0) * k; (typeof id === 'string' ? K.$(id) : id).textContent = fmt ? fmt(v) : Math.round(v).toLocaleString('es-ES'); };
  // o = { cam, claves, color, semilla, callouts:[[id,a,b]], bolt:[{a,b,x,s,ex,pose,mudo,adios}], titular:[a,b] }
  // gestos automáticos de Bolt: cambia de cara y brazos cada ~5 s (si el tramo no trae los suyos)
  const POSES = [['contento', 'explica'], ['picaro', 'senala'], ['sorpresa', 'quieto'], ['piensa', 'piensa'], ['contento', 'lupa'], ['picaro', 'explica']];
  const autoG = (seg) => { if (seg._g) return seg._g; const g = []; let i = Math.floor((seg.a * 7) % POSES.length); for (let t = seg.a + 4.5; t < seg.b - 1.5; t += 5.2) { i = (i + 1) % POSES.length; g.push([t, POSES[i][0], POSES[i][1]]); } seg._g = g; return g; };
  K.base = (o) => {
    const $ = K.$, S = X.seg, C = X.C;
    const svg = $('mundo-svg'); X.defs(svg); X.materiales(svg);
    X.sonido(0, 'whoosh', 0.7);
    o.cam.slice(1).forEach((c) => { if (!c.q) X.sonido(c.t - (c.dur ?? 1.1) * 0.6, 'whoosh', 0.4); });
    const subs = X.subtitulos($('subs'), { max: 6, y: 905, claves: o.claves });
    const grano = X.grano($('lienzo'), 0.05);
    const pp = X.primerPlano($('lienzo'), { n: 6, tipo: 'bokeh', color: o.color || '#FFB13B', semilla: o.semilla || 7, prof: [1.7, 2.5], blur: [24, 40], op: [0.03, 0.07] });
    const bolt = Bolt.capa($('lienzo'));
    // ritmo: golpes de zoom (o.golpes + entrada de cada rótulo), destello y barrido en cada cambio de plano
    const golpes = [...(o.golpes || []), ...(o.callouts || []).map((c) => c[1])].sort((a, b) => a - b);
    golpes.forEach((g) => X.sonido(g, 'pop', 0.35));
    const cortes = o.cam.slice(1).filter((c) => !c.q).map((c) => c.t - (c.dur ?? 1.1) * 0.5);
    const flash = document.createElement('div');
    flash.style.cssText = 'position:absolute;inset:0;background:#FFF;pointer-events:none;opacity:0;z-index:5';
    $('lienzo').appendChild(flash);
    const mundo = $('mundo-svg');
    return (t) => {
      X.camara($('cam'), t, o.cam);
      let z = 1, sx = 0, sy = 0, bl = 0, fl = 0;
      golpes.forEach((g) => { const u = t - g; if (u > -0.05 && u < 0.55) { const k = Math.sin(Math.PI * Math.min(1, Math.max(0, u / 0.55))); z += 0.045 * k; sx += 7 * k * Math.sin(u * 60); sy += 5 * k * Math.cos(u * 47); } });
      cortes.forEach((c) => { const u = Math.abs(t - c); if (u < 0.35) { const k = 1 - u / 0.35; bl = Math.max(bl, 9 * k); fl = Math.max(fl, 0.22 * k * k); } });
      mundo.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${z.toFixed(4)})`;
      mundo.style.filter = bl > 0.2 ? `blur(${bl.toFixed(1)}px)` : '';
      flash.style.opacity = fl.toFixed(3);
      $('barraP').style.width = (100 * t / X.dur).toFixed(2) + '%';
      pp(t); grano(t);
      (o.callouts || []).forEach(([id, a, z]) => X.anima($(id), t, { entra: a, dur: 0.6, sale: z, desde: { x: -60, y: 0, blur: 14, s: 0.9 }, curva: 'blando' }));
      const seg = (o.bolt || []).find((b) => t >= b.a - 0.5 && t < b.b + 0.1);
      if (seg) {
        const kIn = C.out(S(t, seg.a - 0.5, seg.a + 0.1)), kOut = C.in(S(t, seg.b - 0.4, seg.b)), izq = seg.x < 960;
        const dx = (izq ? -1 : 1) * 360 * ((1 - kIn) + kOut);
        const adios = seg.adios != null && t > seg.adios - 0.4;
        // gestos: seg.g = [[t, ex, pose], ...] cambia la cara y los brazos dentro del mismo tramo, con un saltito
        let ex = seg.ex, pose = seg.pose, salto = 0;
        const G = seg.g || autoG(seg);
        G.forEach(([tg, e2, p2]) => { if (t >= tg) { ex = e2 || ex; pose = p2 || pose; const u = t - tg; if (u < 0.45) salto = Math.sin(Math.PI * u / 0.45); } });
        bolt.dibuja(t, { x: seg.x + dx, y: 1075 - 26 * salto, s: seg.s ?? 0.9, ex: adios ? 'guino' : ex, pose: adios ? 'saluda' : pose, op: kIn * (1 - kOut), blur: 10 * (1 - kIn), mudo: seg.mudo, inclina: izq ? 3 : -3 });
      } else bolt.dibuja(t, { x: 0, y: 0, op: 0 });
      if (o.titular) X.anima($('titular'), t, { entra: o.titular[0], sale: o.titular[1], desde: { y: -40, blur: 18, s: 0.94 }, curva: 'firme' });
      subs.dibuja(t);
    };
  };
  window.K = K;
})();
