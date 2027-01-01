# PLAY QUIZ (el usuario lo llama «play quiz»; en carpetas, QUEST) (pedido el 30-dic: «un vídeo largo de play quest de 8 o 9 min, de preguntas… para YouTube, pero también en Instagram, TikTok y Facebook»)
> **NORMAS DEL USUARIO DEL 1-ENE-2027 (mandan sobre todo lo demás):**
> - «no me des siempre los mismos personajes… que parezcan influencers, algunos con cadenas y prendas, otros artistas, que no sean básicos»; «vestidos cortos y joyas». Usar `plantillas/corto-nuevo/elenco.js` con `R.modelo({...ELENCO.LOLA, x, y, s, t, boca, pi, pd})` (cuerpo entero; poses normal, cadera, saluda, movil, senala, tapa). Toni, Luna, la Doctora y Paco ya NO se usan.
> - En cada vídeo, 3–4 personajes distintos de los del vídeo anterior: mirar y apuntar en `produccion.json → elenco_usado`. Crear 1 personaje nuevo cada 2–3 vídeos (otro peinado, otra ropa, otras joyas).
> - «caca» y «pedo» le parecen raras: no usarlas en títulos, portadas, guiones, textos ni nombres. Evitar en general el humor de váter; humor de situaciones, sí.
> - Temas que le gustan (vídeos de referencia): secretos útiles y de seguridad contados con un personaje (cámara escondida en un hotel, cómo funciona una prueba de embarazo, dónde cae una bala perdida).
> - Nada sexualizado: ni toallas, ni escotes exagerados, ni copiar a la chica de los vídeos de referencia. Vestidos cortos con gusto, sí.
> - Ejemplo completo: `plantillas/ejemplo-pies/`. Para hacer de médico: `{...ELENCO.X, chaqueta:'#F4F3FA', manga2:1, gafas:'#FFC93C'}`. Si el peinado es alto (afro, cresta), s ≤ 1.2 para no tapar los subtítulos.
>

Un concurso de preguntas contado como una aventura. Uno al día, sale a las 6 de la tarde en las 4 redes. Mismo reparto, humor y dibujo que FORMATO.md; Bolt solo el primer segundo.
**Carpeta:** `<AAAA-MM-DD> · QUESTnn <tema>`. Duración 8:00–9:00.
**Dos versiones del mismo contenido:** horizontal 1920×1080 (YouTube, `resultados/video-final.mp4`) y vertical 1080×1920 (Instagram, TikTok, Facebook, `resultados/video-vertical.mp4`). Una sola escena que coloca las piezas según `?v=1`. 30 fps, 1 subfotograma. Menos de 95 MB cada una.
**Estructura:**
1. 0:00–0:25 reto + premio que se ve al final (la «pregunta imposible») + reglas: 3 vidas, 1 punto por acierto.
2. 5 mundos de 4–5 preguntas (≈ 24 en total), cada uno con su color, su personaje y menos segundos: 7, 6, 5, 4, 3. Temas del nicho ganador: cuerpo, animales, casa, comida, «¿verdad o mentira?».
3. Entre mundos: carta de nivel, marcador «¿cuántas llevas?» y una prueba de tocar o de observar de 10 s para romper el ritmo.
4. Jefe final: la pregunta imposible, 10 s, doble puntuación. Respuesta y tabla de rangos (de «despistado» a «leyenda»). «Comenta tu puntuación» y «mándaselo a…».
**Cada pregunta (≈ 17 s):** enunciado leído (≈ 45 letras), 3 opciones en pantalla SIN leer, cuenta atrás con música y tictac, respuesta con golpe y un dato gracioso escrito (≤ 70 letras). Variar: opciones con dibujo, verdad o mentira, foto recortada, ¿qué pesa más?
**Rigor:** una URL por respuesta en fuentes.md; una sola opción correcta posible; no repetir preguntas de QUEST ni de JUEGO anteriores (lista en produccion.json → preguntas_usadas).
**Voz con pocos créditos (≈ 1.300 por episodio, máximo 1.500):** se leen los enunciados (cortos, ≤ 45 letras de media), el arranque, la pregunta imposible y el cierre. Los datos graciosos van ESCRITOS en pantalla, con dibujo y sonido; solo 3 o 4 se leen. Las frases fijas («¡Tiempo!», «¡Siguiente!», «¿Seguro?», «Pierdes una vida», cartas de nivel) se graban UNA vez en `herramientas/voz_fija/` y se reutilizan. Que no haya más de 6 s sin voz ni golpe de sonido.
**cola.json:** `largo:true`, más `url_vertical`, `miniatura_vertical`; ninguna red «omitido». `prepara_cola.py` lo trata aparte por « · QUEST».
**Medir:** a los 3 días mirar la retención en YouTube; si la mayoría se va antes de un mundo, acortar o cambiar ese tramo.

**CÓMO HACER EL SIGUIENTE (1-ene-2027, QUEST01 ya funciona):** copiar `plantillas/playquest/` a la carpeta nueva; cambiar las preguntas en guion.py y los dibujos `DIB[mundo][pregunta]` en piezas.js; grabar la voz; linea.py hace la línea de tiempo. Render: `scripts/render-quest.mjs . video --calidad final --hilos 3` y otra vez con `--vertical` (unos 30 min los dos). Comprimir a `-b:v 1290k -maxrate 2600k -bufsize 6000k` (con crf se pasa de 95 MB). Se programa en DOS publicaciones: YouTube (horizontal, tipo video) y las otras tres (vertical).
**AHORRAR VOZ:** `voz_fija/quiz/` (indice.json con texto y tiempos) trae ya grabado: tres vidas, ¿listo?, mundos 1–5, encuentra el diferente, ¡Verdad!, ¡Mentira!, pregunta imposible, mira tu rango. NO volver a pagarlo: el quiz nuevo solo graba título, preguntas, respuestas muy cortas y cierre (≤ 1.300 letras). Hay que adaptar linea.py para mezclar esas pistas con las nuevas.
