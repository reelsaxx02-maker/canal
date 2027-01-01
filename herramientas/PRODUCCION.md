> **TEMAS (manda sobre «Nichos prioritarios»; el usuario, 1-ene: «No me des solo curiosidades del cuerpo humano, dame otros temas más interesantes, como los videos que yo te mandé»):** cuerpo humano, como mucho 1 de cada 4 vídeos y nunca dos seguidos. El resto: peligros reales y cómo salir, seguridad y timos, secretos de sitios que usas, cómo funciona por dentro algo que impone, cómo investigan. Contados en lugares dibujados, con un personaje y un «qué hacer». Seguir el orden de `produccion.json → cortos_formato_nuevo`. La revisión de redes puede reordenar dentro de esta regla, pero no volver a llenar la lista de cuerpo humano. En seguridad y timos se explica cómo protegerse, nunca cómo hacerlo. Play quiz y juegos, también de temas variados.
>

> **PLAN SIN CRÉDITOS, DEL 1 AL 15 DE ENERO DE 2027 (manda sobre el ritmo de 3 al día; el usuario, 1-ene: «Si nos estamos quedando sin créditos en elevenlabs, reparte los videos hasta el 15 de enero»):**
> - ElevenLabs a cero: principal 9 créditos, reserva 4. La principal se renueva el 15-ene a las 18:00 (España) y la reserva el 19-ene a las 16:40. Hasta entonces NO se genera voz nueva. Nunca comprar créditos ni usar la voz del sistema.
> - Objetivo: 1 vídeo al día como mucho. Ya fijos en Metricool: 2-ene 12:00 N20; 5-ene 21:00 JUEGO12; 8-ene 18:00 QUEST01; 14-ene 21:00 JUEGO13. NO moverlos ni adelantarlos.
> - Días por llenar, en este orden: 3, 4, 6, 7, 9, 10, 11, 12, 13 y 15 de enero. Cada vídeo nuevo va al primer día libre de esa lista (vídeo 12:00, juego 21:00), nunca dos el mismo día.
> - PRODUCCIÓN: cada noche UN solo vídeo sin voz nueva. Primero N11 (cuervo): la voz está grabada en «2026-12-25 · cuervo recuerda tu cara/voz/», con personajes de elenco.js. Después, juegos «toca» (JUEGO16, JUEGO08, JUEGO04, JUEGO14 y otros sin humor de váter) montados con frases de Enzo YA grabadas en JUEGO11–JUEGO13 y juegos anteriores («Toca la pantalla justo cuando», «Nivel uno: va tranquilo», «¡Ya!», «Nivel dos: más rápido», «¡modo locura!», «¿Tres de tres?», «Comenta cuántos puntos has hecho»), y lo propio de cada juego en texto grande en pantalla, con música y efectos. Cortar solo entre palabras y escuchar los empalmes (volumen igual, sin clics). Si no queda bien, no se entrega y se dice.
> - PLAY QUIZ: ninguno nuevo hasta que haya créditos. QUEST02 pasa al 16-ene o después.
> - DESDE LA NOCHE DEL 16-ene (1:13): comprobar account_get_usage y, si la principal se ha renovado, volver a 3 al día y borrar este bloque.
>

> **NORMAS DEL USUARIO DEL 1-ENE-2027 (mandan sobre todo lo demás):**
> - «no me des siempre los mismos personajes… que parezcan influencers, algunos con cadenas y prendas, otros artistas, que no sean básicos»; «vestidos cortos y joyas». Usar `plantillas/corto-nuevo/elenco.js` con `R.modelo({...ELENCO.LOLA, x, y, s, t, boca, pi, pd})` (cuerpo entero; poses normal, cadera, saluda, movil, senala, tapa). Toni, Luna, la Doctora y Paco ya NO se usan.
> - En cada vídeo, 3–4 personajes distintos de los del vídeo anterior: mirar y apuntar en `produccion.json → elenco_usado`. Crear 1 personaje nuevo cada 2–3 vídeos (otro peinado, otra ropa, otras joyas).
> - «caca» y «pedo» le parecen raras: no usarlas en títulos, portadas, guiones, textos ni nombres. Evitar en general el humor de váter; humor de situaciones, sí.
> - Temas que le gustan (vídeos de referencia): secretos útiles y de seguridad contados con un personaje (cámara escondida en un hotel, cómo funciona una prueba de embarazo, dónde cae una bala perdida).
> - Nada sexualizado: ni toallas, ni escotes exagerados, ni copiar a la chica de los vídeos de referencia. Vestidos cortos con gusto, sí.
> - Ejemplo completo: `plantillas/ejemplo-pies/`. Para hacer de médico: `{...ELENCO.X, chaqueta:'#F4F3FA', manga2:1, gafas:'#FFC93C'}`. Si el peinado es alto (afro, cresta), s ≤ 1.2 para no tapar los subtítulos.
>

> **CAMBIO DEL 30-DIC (manda; el usuario: «bajémoslo a 3, dos cortos y un largo»):** cada día 3 en las 4 redes: 12:00 vídeo, 18:00 PLAY QUIZ de 8–9 min (ver PLAYQUEST.md) y 21:00 juego. Los demás largos siguen parados.

> **CAMBIO DEL 28-DIC (manda sobre todo lo de abajo; el usuario: «saca solo los videos nuevos»):** no se publica NINGÚN corto antiguo, tampoco los lunes. 2 cortos nuevos al día (12 del mediodía y 9 de la noche). Los antiguos se quedan como borradores en Metricool, sin borrar, hasta que el usuario los pida.

> **CAMBIO DEL 29-DIC (manda; el usuario: «haz más juegos como el del mosquito»):** cada día 1 vídeo (12:00) y 1 juego (21:00). Juegos casi siempre de tipo «toca»; 1 de cada 4 como mucho de preguntas. Sustituye a «1 juego por cada 2 vídeos» en todo este archivo y en FORMATO.md.


> **CAMBIO DEL 27-DIC (manda sobre todo lo de abajo; el usuario: «los antiguos sácalos una vez a la semana, solo quiero que saques los del nuevo estilo»):** se publican solo cortos del estilo nuevo (Nnn y JUEGOnn), 2 al día (12 del mediodía y 9 de la noche), y UN antiguo por semana, el lunes a las 12 del mediodía. Se producen 2 cortos nuevos cada noche. Si falta un nuevo, el hueco se queda vacío: no se rellena con antiguos.

> **CAMBIO DEL 26-DIC (manda sobre todo lo de abajo):** los LARGOS están PARADOS, todos: no se hacen ni se programan ni se borran, hasta que el usuario los pida. Se publican 2 CORTOS al día en las 4 redes: 12 del mediodía y 9 de la noche (hora de España).

> **CAMBIO DEL 25-DIC: FORMATO NUEVO. Leer primero `FORMATO.md`; manda sobre todo lo de este archivo.**

> **CAMBIO DEL 23-DIC, MÁS LLAMATIVO (manda sobre todo lo de abajo; el usuario: «más dinámico, más llamativo al ojo, que no aburran y se queden hasta el final»):**
> - **Largos a color:** partir de `plantillas/largo-color/` + `viva/viva.js` (fondos vivos con rayos que cambian de color en cada escena, personajes de colores con ojos y borde negro). Nada de fondos negros o marrones.
> - **Movimiento:** plano nuevo cada 3 s aprox., rebote en cada entrada, líneas de cómic en los `golpes`, Bolt grande y visible desde el segundo 0. Primer segundo = la acción más fuerte ya en marcha (el protagonista haciendo lo del título). Zoom máximo 1,3 para no cortar carteles. Ningún plano vacío: dibujo grande + rótulo.
> - **Voz alegre:** Enzo `4L2A19qwD3pMcNlt484F`, eleven_v4, con etiquetas ([excited], [surprised], [whispers], [laughs softly]…) y ¡! en las frases fuertes. Vale para largos y cortos nuevos (sustituye a David Martin).
> - **Música animada** en largos: `funk-1`, pop, marimba, upbeat… a -23 dB.
> - **Tiempos de la voz larga:** `fw_words.py <mp3> <fwN.json>` → `alinea_viva.py` → `une_voz.py` → `hacer_timeline.py` (HF_HUB_OFFLINE=1 si el modelo ya está; si no, HF_HUB_DISABLE_XET=1 para bajarlo).
> - **Portadas** de TODOS los vídeos, cortos y largos: `portadas/` (añadir la entrada en portadas.json y `node haz.js <id>`), y en Metricool siempre `videoThumbnailUrl`.
> - Cuidar que no haya cosas que no existían en la época del suceso.

> **CAMBIO DEL 23-DIC (manda sobre lo de abajo):** 1 corto al día (6 de la tarde, 4 redes) y 1 largo al día (12 del mediodía, YouTube, TikTok y Facebook). Antes de elegir tema, mirar ESTADISTICAS.md. Nunca repetir un vídeo en la misma red.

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

## Largo (horizontal 1920×1080, ENTRE 4 Y 5 MIN, ~650–800 palabras)
1. Guion en `voz/parte1..N.txt` (≤ ~4000 caracteres por parte) y `voz.txt` unido. Estructura «La Biblia explicada»:
   gancho → «Bienvenido a La Biblia explicada. Episodio X» → relato → historia/arqueología → debate/hipótesis → cierre con pregunta.
   Rótulos SEGÚN LA BIBLIA / HISTORIA / ARQUEOLOGÍA / HIPÓTESIS. Figuras genéricas sin cara, nunca retrato de Jesús, nada gráfico.
2. `fuentes.md` (una URL por dato) y `leyenda.txt` (título, descripción con capítulos, 5 hashtags: #fyp + 4 del tema, ver «Hashtags»).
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

## Ritmo y dinamismo (pedido por el usuario el 15-dic: «más dinámicos, más movimiento, más entretenidos»)
Los kits (`kit.js` cortos, `kit-h.js` largos) ya hacen solos: golpe de zoom con temblor + «pop» en cada rótulo y en `o.golpes`,
destello y barrido en cada cambio de plano, y Bolt cambia de cara y brazos con un saltito cada ~4-5 s (o con `seg.g=[[t,ex,pose]]`).
Además, en cada guion y escena:
- Cortos: un cambio visual cada 1,5-2 s; claves de cámara cada 3-4 s (zoom, giro `r`, inclinación `rx/ry`); `golpes` en 4-6 palabras fuertes;
  gancho en el primer segundo con movimiento; texto que entra con rebote; contadores, flechas y partículas siempre en marcha.
- Largos: plano nuevo cada 6-8 s como máximo (≈ 40-50 escenas en 4-5 min), nunca una escena estática: en cada plano al menos 2 cosas
  moviéndose (personajes que caminan, agua, polvo, rutas que se trazan, cámara que viaja); `golpes` en los datos sorprendentes;
  cada 45-60 s una «interrupción»: pregunta al público, «¿lo sabías?», mini-reto, comparación antes/ahora o un mapa que vuela;
  guion con frases cortas, preguntas y giros («pero aquí viene lo curioso…»); la voz con etiquetas [excited]/[whispers] en los giros.
- Antes del render final, vista previa de un tramo con `node ../_horizontal/clip.mjs "$PWD" <desde> <hasta> salida.mp4 [v]` y revisarla.

## Cómo contar la historia en los largos (pedido por el usuario el 15-dic: «que las historias sean más entretenidas, que los espectadores se queden a ver la historia»)
El largo es una HISTORIA contada como una serie, no una clase. Estructura obligatoria del guion:
1. **Arranque en caliente (0:00-0:30):** empezar en el momento más dramático del episodio, en presente y con detalles que se ven y se oyen
   («Un pastor de 80 años ve un arbusto en llamas… y el fuego no lo quema»). Nada de «Bienvenido» antes del gancho: primero la escena,
   luego una frase de presentación de 5 s («Esto es La Biblia explicada, episodio…»).
2. **Promesa / bucle abierto:** en los primeros 30 s, plantear 1-2 preguntas que solo se responden al final
   («…y al final verás por qué ese nombre todavía se discute hoy»). Pagarlas siempre al final.
3. **Personajes con deseo y obstáculo:** quién quiere qué, qué se lo impide, qué arriesga. Emociones (miedo, duda, rabia, alivio),
   frases citadas del texto bíblico como diálogo, lugares que se describen con los sentidos (calor, polvo, ruido del Nilo).
4. **Actos de 60-90 s que terminan en mini-suspense:** «Pero entonces el faraón hizo algo que nadie esperaba…», «Y aquí la historia da un giro».
5. **Pausas de detective cortas (máx. 30-40 s):** Bolt corta la historia para el dato de historia/arqueología/hipótesis
   («Espera, ¿esto pasó de verdad? Mira lo que han encontrado…») y se vuelve enseguida al relato.
6. **Bolt como compañero del espectador:** hace las preguntas que el público se hace, reacciona (sorpresa, duda) y anticipa.
7. **Clímax y cierre:** el momento más fuerte cerca del final, se paga la promesa del principio y se termina con un
   «en el próximo episodio…» que deje ganas (avance concreto del siguiente), más la pregunta para comentarios.
Ritmo de escritura: frases de 6-14 palabras, preguntas retóricas, presente narrativo en las escenas, contrastes («era príncipe… y acabó pastor»).
Respeto siempre: el relato se cuenta como lo cuenta el texto («según el Éxodo…»), sin burlas ni sensacionalismo; los datos con fuente.

## Largos de temas interesantes (desde el 16-dic)

Lo pidió el usuario: «que los vídeos largos sean más dinámicos y ricos a la vista, interesantes, que inciten a quedarse hasta el final; que expliquen cosas, hechos históricos». Los largos de la Biblia están en pausa (no se borran, no se publican).

- **Temas**: hechos históricos, misterios reales, grandes obras e inventos, «cómo funciona por dentro». Lista en produccion.json → largos_temas_interesantes. Uno cada 3 días.
- **Gancho (0-30 s)**: empieza en el momento más fuerte (la explosión, el robo, el instante del desastre) y lanza la pregunta que se responde al final («¿Por qué nadie huyó a tiempo? Lo descubrirás al final»).
- **Bucles abiertos**: siempre hay una pregunta pendiente; al cerrar una, abre otra («pero lo más raro aún no ha pasado…»).
- **Riqueza visual**: cada 6-8 s algo nuevo; usa mapas animados, líneas de tiempo, reconstrucciones en sección, comparaciones de tamaño (contra un campo de fútbol, un edificio, una persona), contadores que suben, antes/ahora, primeros planos de objetos y documentos, cuenta atrás. Mínimo 2 cosas en movimiento por plano, cámara siempre viva, profundidad.
- **Bolt** acompaña en todas las escenas: pregunta lo que pensaría el público, reacciona y señala.
- **Ritmo**: actos de 60-90 s con mini-suspense al final; cada 45-60 s una interrupción (dato «¿lo sabías?», reto, pregunta al público).
- **Final**: clímax, la respuesta prometida, una frase que se recuerde y la invitación a comentar y suscribirse.
- **Rigor**: una fuente con URL por dato. Sucesos con víctimas: rótulo «recreación», figuras genéricas sin cara, sin morbo.

## Nichos prioritarios (según estadísticas · ver herramientas/ESTADISTICAS.md)
Orden desde el 28-dic (confirmado el 1-ene; ahora 3 al día: vídeo, play quiz y juego): **1) cuerpo humano con humor** (el único que funciona en las 4 redes), **2) juegos** (1 de cada 3; mejor arranque en Instagram y Facebook), **3) animales** (muy fuerte en Facebook, sobre todo gatos), 4) física sencilla y coche. Flojos: tecnología (QR) y casa/cocina fuera de TikTok. Gancho en segunda persona con algo que da un poco de vergüenza o sorprende de tu cuerpo. **Horario a prueba:** vídeo de cuerpo o animales a las 12:00 y juego a las 21:00, porque en YouTube el segundo corto del día casi no se reparte. Nunca subir dos veces el mismo vídeo a una red. Se revisa cada 3 días.

## Redes de los cortos (18-dic)
- TODOS los cortos, también los de la Biblia, se publican en las 4 redes: Instagram, YouTube, TikTok y Facebook. Nunca marcar un corto como «solo YouTube y Facebook».
- Solo los vídeos largos se saltan Instagram.

## Duración de los largos (18-dic, lo pidió el usuario)
- Los vídeos largos duran ENTRE 4 Y 5 MINUTOS (~650–800 palabras, 2-3 partes de voz). Nunca más de 5 min.
- Motivo: en TikTok la gente no aguanta vídeos de 8 min. Ritmo más rápido: gancho fuerte en los primeros 5 s, un giro o dato sorprendente cada 30-40 s, sin relleno ni repeticiones, y cierre con pregunta.

## Hashtags (pedido del usuario el 20-dic)
Cada vídeo lleva **5 hashtags** en la última línea de la leyenda (nunca más): `#fyp` + 1 general del nicho
(#ciencia, #cuerpohumano, #cocina, #tecnologia, #coches, #hogar, #biblia, #historia…) + 3 concretos de lo que
explica el vídeo (el objeto, el personaje o el lugar: #codigoqr, #davidygoliat, #piramides…). Mezcla uno muy usado
con otros específicos; añade #sabiasque o #comofunciona cuando encaje. Antes de elegirlos, busca en la web qué
hashtags en español usa ese tema en TikTok/Instagram/YouTube.
