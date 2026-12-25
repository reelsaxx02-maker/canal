/* Bolt · el robot bandido del canal
   Uso:  Bolt.defs()  → <defs> (una vez por SVG)
         Bolt.svg({ ex, pose, habla, inclina, luz, borde })  → dibujo en una caja 300×440 (pies en y≈414)
   ex:    picaro · contento · sorpresa · guino · piensa · enfadado · triste · duda
   pose:  quieto · saluda · senala · piensa · celebra · explica · lupa
   habla: 0…1 (volumen de la voz en ese instante: el visor late y el ojo se aplasta)
   inclina: grados de giro de la cabeza · borde: true = luz de contorno para fondos oscuros */
(function () {
  const METAL = '#9AA3AE', METAL2 = '#6B737E', NEGRO = '#1B1B20', NEGRO2 = '#26262D', BORDE = '#3A3A44', PANT = '#06090C';
  const LUZ = '#FF6FD8';
  function defs(luz = LUZ) {
    return `<defs>
      <filter id="bolt-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="bolt-borde" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feGaussianBlur in="d" stdDeviation="3" result="g"/><feFlood flood-color="${luz}" flood-opacity=".55"/><feComposite in2="g" operator="in" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <pattern id="bolt-punto" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${NEGRO}"/><path d="M1 0 V6" stroke="${NEGRO2}" stroke-width="2"/></pattern>
    </defs>`;
  }
  // ---------- manos ----------
  function mano(x, y, tipo, ang = 0) {
    let s = `<g transform="translate(${x} ${y}) rotate(${ang})">`;
    if (tipo === 'abierta') [-9, 0, 9].forEach((d, i) => s += `<rect x="${d - 3.5}" y="${-26 + (i === 1 ? -3 : 0)}" width="7" height="18" rx="3.5" fill="${METAL}" stroke="${METAL2}" stroke-width="1.5"/>`);
    if (tipo === 'senala') s += `<rect x="-3.5" y="-32" width="7" height="22" rx="3.5" fill="${METAL}" stroke="${METAL2}" stroke-width="1.5"/>`;
    s += `<circle r="13" fill="${METAL}" stroke="${METAL2}" stroke-width="2"/><circle r="4" fill="${METAL2}"/></g>`;
    return s;
  }
  function brazo(d, x, y, tipo, ang) {
    return `<path d="${d}" stroke="${BORDE}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${NEGRO}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + mano(x, y, tipo, ang);
  }
  const ABAJO_I = () => brazo('M98 162 Q76 214 92 262', 94, 270, 'puno', 0);
  const ABAJO_D = () => brazo('M202 162 Q224 214 208 262', 206, 270, 'puno', 0);
  function brazos(pose) {
    switch (pose) {
      case 'saluda': return brazo('M98 162 Q70 128 70 90', 70, 80, 'abierta', -8) + ABAJO_D();
      case 'senala': return ABAJO_I() + brazo('M202 162 Q236 160 262 140', 270, 136, 'senala', 62);
      case 'piensa': return ABAJO_I() + brazo('M202 162 Q236 214 196 212 Q176 196 170 150', 168, 146, 'puno', 0);
      case 'celebra': return brazo('M98 162 Q66 120 58 74', 56, 66, 'abierta', -18) + brazo('M202 162 Q234 120 242 74', 244, 66, 'abierta', 18);
      case 'explica': return brazo('M98 162 Q70 206 52 224', 46, 226, 'abierta', -70) + brazo('M202 162 Q230 206 248 224', 254, 226, 'abierta', 70);
      case 'lupa': return ABAJO_I() + brazo('M202 162 Q238 196 226 232', 224, 236, 'puno', 0)
        + `<line x1="224" y1="236" x2="250" y2="196" stroke="#101013" stroke-width="9" stroke-linecap="round"/><circle cx="262" cy="176" r="26" fill="#BFE9FF" fill-opacity=".22" stroke="${METAL}" stroke-width="7"/><path d="M248 166 Q254 158 264 158" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
      default: return ABAJO_I() + ABAJO_D();
    }
  }
  // ---------- ojo ----------
  function ojo(ex, luz) {
    const x = 150, y = 92, r = 13;
    switch (ex) {
      case 'contento': return `<path d="M136 98 A14 14 0 0 1 164 98 Q150 90 136 98 Z" fill="${luz}"/>`;
      case 'sorpresa': return `<circle cx="150" cy="92" r="15" fill="${luz}"/><circle cx="155" cy="87" r="3.5" fill="#fff"/>`;
      case 'guino': return `<path d="M136 92 L164 92" stroke="${luz}" stroke-width="6" stroke-linecap="round"/><path d="M160 86 L166 80" stroke="${luz}" stroke-width="4" stroke-linecap="round"/>`;
      case 'piensa': return `<rect x="146" y="78" width="16" height="10" rx="5" fill="${luz}"/>`;
      case 'enfadado': return `<path d="M137 84 L163 92 L163 98 Q150 108 137 98 Z" fill="${luz}"/>`;
      case 'triste': return `<path d="M137 92 L163 84 L163 96 Q150 108 137 96 Z" fill="${luz}"/><circle cx="141" cy="112" r="2.6" fill="${luz}" opacity=".8"/>`;
      case 'duda': return `<circle cx="150" cy="94" r="8" fill="${luz}"/>`;
      default: return `<path d="M${x - r} ${y - 5} L${x + r} ${y - 2} L${x + r} ${y + 3} Q${x} ${y + r + 3} ${x - r} ${y + 3} Z" fill="${luz}"/><circle cx="${x + 3}" cy="${y}" r="2.2" fill="#fff"/>`;
    }
  }
  // ---------- figura ----------
  function svg(o = {}) {
    const ex = o.ex || 'picaro', pose = o.pose || 'quieto', luz = o.luz || LUZ, h = Math.max(0, Math.min(1, o.habla || 0)), inc = o.inclina || 0;
    let s = `<ellipse cx="150" cy="418" rx="86" ry="10" fill="#000" opacity=".3"/>`;
    s += `<g${o.borde ? ' filter="url(#bolt-borde)"' : ''}>`;
    // piernas
    s += `<path d="M120 282 L116 396 L142 396 L148 288 Z" fill="${NEGRO}" stroke="${BORDE}" stroke-width="2"/><path d="M180 282 L184 396 L158 396 L152 288 Z" fill="${NEGRO}" stroke="${BORDE}" stroke-width="2"/>`
      + `<path d="M106 394 L146 394 L148 414 L98 414 Q98 398 106 394 Z" fill="#101013"/><path d="M154 394 L194 394 Q202 398 202 414 L152 414 Z" fill="#101013"/>`
      + `<rect x="98" y="410" width="50" height="5" rx="2" fill="${METAL2}"/><rect x="152" y="410" width="50" height="5" rx="2" fill="${METAL2}"/>`;
    // cazadora
    s += `<path d="M98 150 Q150 136 202 150 L210 294 L90 294 Z" fill="${NEGRO}" stroke="${BORDE}" stroke-width="2"/>`
      + `<path d="M126 148 L150 172 L174 148" stroke="${NEGRO2}" stroke-width="10" fill="none"/><path d="M150 172 L150 292" stroke="#55555F" stroke-width="3"/><rect x="92" y="280" width="116" height="14" rx="4" fill="${NEGRO2}"/>`
      + `<circle cx="182" cy="190" r="${7 + h * 2}" fill="${luz}" opacity="${0.75 + h * 0.25}" filter="url(#bolt-glow)"/>`;
    s += brazos(pose);
    // cabeza
    s += `<g transform="rotate(${inc} 150 140)">`;
    s += `<rect x="136" y="126" width="28" height="26" fill="${METAL2}"/><path d="M136 134 H164 M136 142 H164" stroke="${METAL}" stroke-width="3"/>`;
    s += `<circle cx="98" cy="90" r="10" fill="${METAL}" stroke="${METAL2}" stroke-width="2"/><circle cx="202" cy="90" r="10" fill="${METAL}" stroke="${METAL2}" stroke-width="2"/>`;
    s += `<rect x="102" y="40" width="96" height="94" rx="38" fill="url(#bolt-punto)" stroke="${BORDE}" stroke-width="2"/>`;
    s += `<path d="M104 62 Q104 26 150 24 Q196 26 196 62 Z" fill="#141417" stroke="${BORDE}" stroke-width="2"/><path d="M150 58 Q196 56 222 66 Q200 70 150 66 Z" fill="#101013" stroke="${BORDE}" stroke-width="2"/><circle cx="150" cy="25" r="4" fill="${BORDE}"/>`;
    s += `<circle cx="150" cy="92" r="${24 + h * 1.5}" fill="${PANT}" stroke="${h > 0.05 ? luz : METAL2}" stroke-opacity="${h > 0.05 ? 0.5 + h * 0.5 : 1}" stroke-width="4"/>`;
    s += `<g filter="url(#bolt-glow)" transform="translate(150 92) scale(1 ${1 - h * 0.25}) translate(-150 -92)">${ojo(ex, luz)}</g>`;
    if (ex === 'duda') s += `<text x="186" y="44" font-size="34" font-weight="800" fill="${luz}" font-family="Bricolage, sans-serif" filter="url(#bolt-glow)">?</text>`;
    s += `<path d="M138 122 Q150 128 162 122" stroke="${NEGRO2}" stroke-width="4" fill="none"/>`;
    s += `</g></g>`;
    return s;
  }

  // ---------- capa para escenas (fuera de la cámara) ----------
  // const b = Bolt.capa(lienzo);  b.dibuja(t, { x, y, s, ex, pose, inclina, op, blur })   (x,y = pies en px de pantalla)
  function hablaEn(t) {
    const P = (window.TIMELINE && window.TIMELINE.palabras) || [];
    for (const p of P) { if (t >= p.s && t <= p.e + 0.04) return 0.55 + 0.45 * Math.abs(Math.sin((t - p.s) * 17)); if (p.s > t) break; }
    return 0;
  }
  function capa(padre, o = {}) {
    const d = document.createElement('div');
    d.style.cssText = 'position:absolute;left:0;top:0;width:300px;height:440px;transform-origin:0 0;pointer-events:none;z-index:6;will-change:transform';
    d.innerHTML = `<svg viewBox="0 -20 300 460" width="300" height="460" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">${defs(o.luz)}<g></g></svg>`;
    padre.appendChild(d);
    const g = d.querySelector('g:last-of-type');
    let ultimo = '';
    return {
      dibuja(t, e = {}) {
        const op = e.op ?? 1;
        d.style.opacity = op.toFixed(3);
        if (op <= 0.001) { d.style.display = 'none'; return; }
        d.style.display = 'block';
        const s = e.s ?? 1, bob = 4 * Math.sin(t * 2.2);
        d.style.transform = `translate(${(e.x - 150 * s).toFixed(1)}px, ${(e.y - 434 * s + bob).toFixed(1)}px) scale(${s.toFixed(3)})`;
        d.style.filter = e.blur ? `blur(${e.blur.toFixed(1)}px)` : '';
        const html = svg({ ex: e.ex, pose: e.pose, inclina: (e.inclina || 0) + 2 * Math.sin(t * 1.3), habla: e.mudo ? 0 : hablaEn(t), luz: o.luz, borde: o.borde !== false });
        if (html !== ultimo) { g.innerHTML = html; ultimo = html; }
      },
    };
  }
  window.Bolt = { defs, svg, capa, hablaEn, LUZ };
})();
