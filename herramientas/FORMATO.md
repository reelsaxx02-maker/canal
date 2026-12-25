# FORMATO NUEVO (desde el 25-dic-2026, manda sobre todo lo demás)
El usuario mandó 4 vídeos de referencia y pidió: «Vamos a cambiar el formato… para comenzar a hacer videos así». Se copia la MANERA de contar, nunca sus personajes, dibujos, logo, textos ni chistes. Nada sexualizado.

Partir de `plantillas/corto-nuevo/` (escena.html, portada.html y `reparto.js` con el reparto propio: Toni, Luna, la Doctora, Paco, el Gas y Bolt). Añadir a reparto.js los personajes y objetos que pida cada tema y guardarlo de vuelta.

**Tema:** algo que le puede pasar al espectador hoy: su cuerpo, su casa, su coche, su mascota, un peligro cotidiano o un truco útil. Un poco tabú o incómodo mejor.
**Guion (45–60 s, 145–180 palabras, 2,9–3,1 palabras/s):**
1. Primera frase = la consecuencia rara: «Si haces X, te pasa Y» / «Antes de X, mira esto».
2. «Suena a broma, pero…» + quién lo dice.
3. Mecanismo en 3 pasos contado como una historia con personaje.
4. Un dato concreto con comparación cotidiana.
5. Tres situaciones rápidas en las que te ves reflejado.
6. Giro o chiste, y cierre «Mándaselo a ese amigo que…». La última escena vuelve al personaje del principio.
Humor adulto sin groserías. Cada dato con su URL en fuentes.md; el gancho tiene que ser verdad.
**Imagen:** contorno grueso, degradados, noche con luces de color, viñeta. Caras muy expresivas (parpadeo, cejas, boca, sudor). Objetos con cara. Metáforas visuales, carteles, sellos, contadores, manómetros.
**Ritmo:** escena nueva cada 2–4 s (mínimo 14 en 50 s), entrada con barrido y desenfoque, zoom que no para, golpe de cámara en la palabra fuerte, 2+ cosas moviéndose siempre.
**Subtítulos:** arriba (y≈205), máx. 4 palabras, la palabra viva en caja rosa. Ningún cartel por encima de y=520.
**Bolt (cambio pedido el 25-dic: «que bolt salga un segundo al principio nada mas»):** solo en el primer segundo, grande y saludando, desde el fotograma 0, y se va por el lado (función `firma` en escena.html). Después NO vuelve a salir en todo el vídeo, ni en cortos ni en largos nuevos.
**Voz:** Enzo `4L2A19qwD3pMcNlt484F`, eleven_v4, etiquetas [mischievously] [excited] [laughs softly] [curious]; `atempo=1.07`.
**Pasos:** voz en `voz/tomas/orig.mp3` → ffmpeg atempo → `fw_words.py voz/tomas/toma1.mp3 voz/fw.json` → `alinea_corto.py .` → `hacer_timeline.py . voz/pal.txt` → escena → `render.mjs . comprobar | hoja 24 | gancho` (mirar y corregir) → `video --calidad final --mb 3`.
**Portada:** `portada.html` con los mismos personajes: UNA cara enorme en el peor momento, fondo oscuro con luz de color, 2–3 líneas que dejan la pregunta abierta. Sin rayos de colores ni borde de pegatina (el usuario los llamó infantiles). `node portadas/foto.js <proyecto>/portada.html miniaturas/nNN-<tema>.jpg` (rutas de motor/ absolutas; ver el sed en este archivo).
`sed 's#"motor/#"/root/.claude/skills/videos-explicativos-claude/motor/#g' portada.html > pa.html`
**Largos:** mismo reparto, mismo humor y mismas reglas, en horizontal, 4–5 min.
**Carpeta:** `<AAAA-MM-DD> · Nnn <tema>` (N01, N02…) para que prepara_cola.py lo trate como corto.
