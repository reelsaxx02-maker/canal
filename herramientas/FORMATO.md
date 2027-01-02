> **TEMAS (manda sobre «Nichos prioritarios»; el usuario, 1-ene: «No me des solo curiosidades del cuerpo humano, dame otros temas más interesantes, como los videos que yo te mandé»):** cuerpo humano, como mucho 1 de cada 4 vídeos y nunca dos seguidos. El resto: peligros reales y cómo salir, seguridad y timos, secretos de sitios que usas, cómo funciona por dentro algo que impone, cómo investigan. Contados en lugares dibujados, con un personaje y un «qué hacer». Seguir el orden de `produccion.json → cortos_formato_nuevo`. La revisión de redes puede reordenar dentro de esta regla, pero no volver a llenar la lista de cuerpo humano. En seguridad y timos se explica cómo protegerse, nunca cómo hacerlo. Play quiz y juegos, también de temas variados.
>

# FORMATO NUEVO (desde el 25-dic-2026, manda sobre todo lo demás)
> **NORMAS DEL USUARIO DEL 1-ENE-2027 (mandan sobre todo lo demás):**
> - «no me des siempre los mismos personajes… que parezcan influencers, algunos con cadenas y prendas, otros artistas, que no sean básicos»; «vestidos cortos y joyas». Usar `plantillas/corto-nuevo/elenco.js` con `R.modelo({...ELENCO.LOLA, x, y, s, t, boca, pi, pd})` (cuerpo entero; poses normal, cadera, saluda, movil, senala, tapa). Toni, Luna, la Doctora y Paco ya NO se usan.
> - En cada vídeo, 3–4 personajes distintos de los del vídeo anterior: mirar y apuntar en `produccion.json → elenco_usado`. Crear 1 personaje nuevo cada 2–3 vídeos (otro peinado, otra ropa, otras joyas).
> - «caca» y «pedo» le parecen raras: no usarlas en títulos, portadas, guiones, textos ni nombres. Evitar en general el humor de váter; humor de situaciones, sí.
> - Temas que le gustan (vídeos de referencia): secretos útiles y de seguridad contados con un personaje (cámara escondida en un hotel, cómo funciona una prueba de embarazo, dónde cae una bala perdida).
> - Nada sexualizado: ni toallas, ni escotes exagerados, ni copiar a la chica de los vídeos de referencia. Vestidos cortos con gusto, sí.
> - Ejemplo completo: `plantillas/ejemplo-pies/`. Para hacer de médico: `{...ELENCO.X, chaqueta:'#F4F3FA', manga2:1, gafas:'#FFC93C'}`. Si el peinado es alto (afro, cresta), s ≤ 1.2 para no tapar los subtítulos.
>


> **CAMBIO DEL 30-DIC (manda; el usuario: «bajémoslo a 3, dos cortos y un largo»):** cada día 3 en las 4 redes: 12:00 vídeo, 18:00 PLAY QUIZ de 8–9 min (ver PLAYQUEST.md) y 21:00 juego. Los demás largos siguen parados.

> **29-DIC:** 1 vídeo + 1 juego al día (antes, 1 juego por cada 2 vídeos). Más juegos de tocar la pantalla como el del mosquito.

El usuario mandó 4 vídeos de referencia y pidió: «Vamos a cambiar el formato… para comenzar a hacer videos así». Se copia la MANERA de contar, nunca sus personajes, dibujos, logo, textos ni chistes. Nada sexualizado.

Partir de `plantillas/corto-nuevo/` (escena.html, portada.html y `reparto.js` con el reparto propio: Toni, Luna, la Doctora, Paco, el Gas y Bolt). Añadir a reparto.js los personajes y objetos que pida cada tema y guardarlo de vuelta.

**Reparto añadido el 26-dic:** `R.gato` (Don Croqueta: ex fijo|pillo|tierno|triste|feliz|harto, ab, pup, cuerpo:false, lagrima) y `R.bol`. Ejemplo completo en `plantillas/ejemplo-gato/`. Sonido nuevo: `ronroneo`.
**Reparto añadido el 27-dic:** `R.perro` (Choped, de frente: ex normal|feliz|pillo|miedo|serio, gafas, olfatea, lengua, sudor, colores con pelo/mancha/claro/collar) y `R.perroLado` (de perfil: rabo 1…-1, anda, cy/cab para bajar la cabeza). Amigos: Nata (blanca) y el gris tímido. Ejemplo en `plantillas/ejemplo-perro/`.
**Añadido el 28-dic:** `plantillas/juego-preguntas/` (JUEGO02: tarjetas A/B/C, cuenta atrás, `Q` con las 3 preguntas; huecos `4,3,2`) y `plantillas/ejemplo-nariz/` (nariz, pinzas, tijeras, pelo «portero», bacteria, cerebro). `scripts/arma_n.py <proyecto> <cuerpo.js> "título" 0|1` monta escena.html a partir de un cuerpo de escenas (1 = juego con huecos). Las opciones de una pregunta salen también en la respuesta: usar el 2.º argumento de `e()`.
**Añadido el 29-dic:** `plantillas/ejemplo-pis/` (grifo con cara, vejiga con nivel, cerebro, váter, llave, chorro, 25 escenas) y `plantillas/juego-mosquito/` (mosquito macho/hembra, mira que se pone verde o roja, matamoscas; `vuelo()` y `J1/J2/J3`). Sonido nuevo `zumbido`: copiarlo de `skill/musica/sfx/zumbido` a la skill si falta. En los juegos, el rótulo del nivel entra a `Y+0,62 s` para que no choque con el subtítulo «¡Ya!».
**Añadido el 30-dic:** `plantillas/ejemplo-tripas/` (piezas.js: estómago con cara y gorra, escoba, tubo con onda, gota, hamburguesa, reloj, medidor de ruido, GRRR) y `plantillas/juego-estornudo/` (pañuelo y corbata en una cuerda, `picor()` = cara a punto de estornudar, `chis()`). Sonidos nuevos `tripas` y `estornudo`: copiarlos de `herramientas/skill/musica/sfx/` a la skill si faltan. Los dibujos propios de cada vídeo van en piezas.js para usarlos también en portada.html.
**Añadido el 2-ene:** `plantillas/ejemplo-cuervo/` (piezas.js: `cuervo` posado o volando con pico, mirada, enfado y anillo; `cria`, `mascara` de goma, `sombrero`, `parque` de día/atardecer/noche, `calle` + `farola`, `nido`, `cartel`, `calend`). Sonido nuevo `graznido`: copiarlo de `herramientas/skill/musica/sfx/` a la skill si falta. Las máscaras o villanos, de color claramente inventado (verde/naranja), nunca con piel de persona real. Carteles de abajo en y≈1630: más abajo se cortan con el zoom.
**Bolt tapa** lo que haya en x 650–1080 durante el primer segundo: colocar lo importante a la izquierda.
**Cuidado:** si una palabra ancla se repite, `X.en` coge la primera; `comprobar` lo avisa (usar el 2.º argumento). Textos de `pildora` de más de 16 letras: tamaño 60 como máximo.

**Tema:** algo que le puede pasar al espectador hoy: su cuerpo, su casa, su coche, su mascota, un peligro cotidiano o un truco útil. Un poco tabú o incómodo mejor.
**Estructura de los guiones que le gustan al usuario (sus 4 vídeos de referencia, transcritos; 1-ene). Copiar la ESTRUCTURA, nunca las frases ni los dibujos:**
1. Aviso directo que te afecta, en la 1.ª frase («X te puede decir que no aunque sí»; «antes de apagar la luz, revisa esto»). Verdadero.
2. «Mira lo que pasa dentro»: el mecanismo en 2–4 frases cortas.
3. Un dato fuerte con número, lugar o estudio (con URL), y su comparación fácil («es como…»).
4. Qué hacer: 2–4 pasos concretos, en orden, que se puedan guardar. Con su «ojo» (límite o excepción).
5. Remate con humor + «Mándaselo a ese amigo que…» con una situación reconocible.
Temas que eligió: cuerpo y sueño, salud útil, peligros reales, trucos de seguridad. 150–180 palabras en 50–64 s, de tú a tú.

**Imagen de esas referencias (analizadas plano a plano el 1-ene; el usuario insiste en ellas). Aplicar desde el siguiente vídeo:**
- Cada escena pasa en un LUGAR dibujado (habitación de hotel, calle, tienda, ciudad desde arriba, laboratorio), con suelo, pared, muebles y profundidad. El fondo liso con rayos, como mucho en 1 de cada 6 planos.
- Luz de ambiente: una fuente visible (linterna, neón, tele, luna), sombras y zonas oscuras.
- Un solo objeto protagonista, grande, por idea + un cartel corto con el dato («casi 2 km»).
- El personaje abre y cierra; en medio, el mecanismo por dentro (corte, zoom, recorrido de cámara).
- El dato se mueve: velocímetro, barras, calendario, mapa, contador.
- Plano nuevo cada 2–3 s. Nunca copiar sus personajes, logo ni frases; nada de toalla ni escote exagerado.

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
**Portada (29-dic: nunca realista ni con fotos):** `portada.html` con los mismos personajes: UNA cara enorme en el peor momento, fondo oscuro con luz de color, 2–3 líneas que dejan la pregunta abierta. Sin rayos de colores ni borde de pegatina (el usuario los llamó infantiles). `node portadas/foto.js <proyecto>/portada.html miniaturas/nNN-<tema>.jpg` (rutas de motor/ absolutas; ver el sed en este archivo).
`sed 's#"motor/#"/root/.claude/skills/videos-explicativos-claude/motor/#g' portada.html > pa.html`
**Largos:** mismo reparto, mismo humor y mismas reglas, en horizontal, 4–5 min.
**Carpeta:** `<AAAA-MM-DD> · Nnn <tema>` (N01, N02…) para que prepara_cola.py lo trate como corto.

# JUEGOS (pedido el 25-dic: «haz juegos que interactúen con la audiencia, por cada dos vídeos un juego… tres niveles de velocidad»)
Orden de cortos: vídeo, vídeo, JUEGO. Si en cola.json hay 2 o más cortos Nnn hechos después del último JUEGOnn, toca juego. Cuenta como el corto del día.
Carpeta `<AAAA-MM-DD> · JUEGOnn <tema>` (no usar «Jnn»: prepara_cola lo trataría como largo). Mismo reparto, humor, subtítulos y Bolt solo el primer segundo.
**Siempre 3 niveles**, cada uno más rápido o difícil, con carta de nivel, velocímetro, barra de tiempo, cambio de color (morado → naranja → rojo) y música `chiptune-1`. 40–50 s. Primera frase = reto («¿A que no puedes…?»). Antes del nivel 1, un ejemplo de cómo se juega. Final: puntuación 0/3–3/3, «comenta cuántos» y «mándaselo a…».
**Tipos, ir alternando:**
1. TOCA EN EL MOMENTO JUSTO (`plantillas/juego-toca`): al tocar, el vídeo se para y se ve si acertaste. En la leyenda: «En Instagram, mantén el dedo pulsado».
2. PREGUNTAS con cuenta atrás: 3 preguntas de 3 opciones; 4, 3 y 2 segundos; respuesta con explicación corta. Temas del nicho y datos con URL en fuentes.md.
3. ¿VERDAD O MENTIRA?: igual, con dos lados de la pantalla.
4. ¿DÓNDE ESTÁ?: seguir al personaje escondido entre tarros que se mezclan (la solución tiene que ser cierta fotograma a fotograma).
5. ENCUENTRA AL DIFERENTE: 9, 16 y 25 caras, una distinta.
**Voz con huecos:** una toma con «¡Ya!» delante de cada partida → ffmpeg atempo a `voz/tomas/orig.wav` → fw_words.py → alinea_corto.py → mover pal.txt a pal0.txt → `huecos_juego.py . 7,5.8,6.1` → hacer_timeline.py. En la escena, `HUECOS` da el inicio y el fin de cada partida.
Durante la partida: cámara quieta, sin subtítulos, nada delante de la zona de juego.
