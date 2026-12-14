# Producción diaria (1 largo + 2 cortos de la Biblia)

Todo lo del contenedor es temporal. Si falta algo, restaurar desde aquí:
- `skill/` → `~/.claude/skills/videos-explicativos-claude/`
- `horizontal/` → `/home/user/Videos explicativos/_horizontal/`
- `personaje/` → `/home/user/Videos explicativos/personaje/`
- `scripts/` → `/tmp/claude-0/s/810355616166/scratchpad/` (rutas fijas dentro de los scripts; si cambia la carpeta, `sed` la ruta)
- Comprobar `node`, `ffmpeg`, `python3` (numpy/scipy), Playwright (`require('playwright')`).

## Qué toca hoy
`/home/user/canal/produccion.json`: el primer largo con `hecho:false` y los 2 primeros cortos con `hecho:false`.
Carpetas de proyecto: `/home/user/Videos explicativos/<AAAA-MM-DD> · E<nn> <tema>` (largos) y `... · F<nn> <tema>` (cortos),
para que `prepara_cola.py` (orden alfabético) los meta en orden.

## Largo (horizontal 1920×1080, MÁS DE 8 MIN, ~1300–1500 palabras)
1. Guion en `voz/parte1..N.txt` (≤ ~4000 caracteres por parte) y `voz.txt` unido. Estructura «La Biblia explicada»:
   gancho → «Bienvenido a La Biblia explicada. Episodio X» → relato → historia/arqueología → debate/hipótesis → cierre con pregunta.
   Rótulos SEGÚN LA BIBLIA / HISTORIA / ARQUEOLOGÍA / HIPÓTESIS. Figuras genéricas sin cara, nunca retrato de Jesús, nada gráfico.
2. `fuentes.md` (una URL por dato) y `leyenda.txt` (título, descripción con capítulos, 4 hashtags: #fyp + 3).
3. Voz: ElevenLabs `creative_create_flow` + `creative_generate_speech` (voz `Nh2zY9kknu6z4pZy6FhD`, modelo `eleven_v4`, prompt "[curious] " + texto) por parte;
   descargar, unir (`une_voz.py`), alinear (`tiempos.py`/`hacer_timeline.py` o `alinea_sc.py`).
4. Escena: cuerpo `eNN_body.js` + `eNN_spec.json` como `g10_*` (Bolt en TODAS las escenas), `arma_escena.py plantillas/largo-G10/escena.html ...`.
5. `node ../_horizontal/render-h.mjs . comprobar` (0 anclas perdidas) → `hoja "t1,t2,..."` (mirar) → `video --calidad final --fps 30 --mb 2`.
6. Miniatura: `mini_fondo.mjs` + `mini_compone.py` → `canal/miniaturas/<slug>.jpg`.
## Corto (vertical 1080×1920, 50–60 s)
Como `plantillas/corto-D15` (escena.sh + voz12.sh + skill `render.mjs ... video --calidad final --mb 3`).
## Final
Verificar fotogramas (ffprobe -count_frames), LUFS (−14), MB. `python3 prepara_cola.py` → commit + push del repo canal.
Marcar `hecho:true` en produccion.json. Si quedan < 3 temas de un tipo, añadir los siguientes de la Biblia en orden.
Antes de generar voz: `account_get_usage`; si no llega para todo, hacer lo que quepa (prioridad: largo) y avisar.

## Variedad (para que YouTube no lo vea como contenido en serie)
- Largo: usar el `formato` de produccion.json (rotan: mapa del viaje, texto original, mitos y realidad, cronología, 5 preguntas, maqueta).
- Estilo visual y música según `estilo_por_libro` (Bolt siempre igual).
- Cortos: duración entre 30 y 60 s, alternando el tipo de gancho; nunca la misma estructura dos días seguidos.
- Títulos únicos, SIN «| La Biblia explicada · …» al final (la serie va en la descripción y en la lista de reproducción).
- Primer comentario: lo escribe la tarea de programación (una pregunta corta y distinta para cada vídeo, sobre su tema).

## Vídeos especiales (cada 4.º)
Ver `regla_variedad` en produccion.json. Los cortos marcados `especial` usan la voz de su campo `voz` (id ElevenLabs, eleven_v4, prompt "[curious] " + texto)
y el estilo de su campo `estilo`: fondo, paleta, trazo y texturas completamente distintos (crear el estilo en la escena, no en kit.js),
sin perder a Bolt. Los largos NUNCA cambian: siempre el estilo habitual y la voz de David Martin.
