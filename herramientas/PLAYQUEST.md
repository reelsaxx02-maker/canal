# PLAY QUEST (pedido el 30-dic: «un vídeo largo de play quest de 8 o 9 min, de preguntas… para YouTube, pero también en Instagram, TikTok y Facebook»)
Un concurso de preguntas contado como una aventura. Uno al día, sale a las 6 de la tarde en las 4 redes. Mismo reparto, humor y dibujo que FORMATO.md; Bolt solo el primer segundo.
**Carpeta:** `<AAAA-MM-DD> · QUESTnn <tema>`. Duración 8:00–9:00.
**Dos versiones del mismo contenido:** horizontal 1920×1080 (YouTube, `resultados/video-final.mp4`) y vertical 1080×1920 (Instagram, TikTok, Facebook, `resultados/video-vertical.mp4`). Una sola escena que coloca las piezas según `?v=1`. 30 fps, 1 subfotograma. Menos de 95 MB cada una.
**Estructura:**
1. 0:00–0:25 reto + premio que se ve al final (la «pregunta imposible») + reglas: 3 vidas, 1 punto por acierto.
2. 5 mundos de 4–5 preguntas (≈ 24 en total), cada uno con su color, su personaje y menos segundos: 7, 6, 5, 4, 3. Temas del nicho ganador: cuerpo, animales, casa, comida, «¿verdad o mentira?».
3. Entre mundos: carta de nivel, marcador «¿cuántas llevas?» y una prueba de tocar o de observar de 10 s para romper el ritmo.
4. Jefe final: la pregunta imposible, 10 s, doble puntuación. Respuesta y tabla de rangos (de «despistado» a «leyenda»). «Comenta tu puntuación» y «mándaselo a…».
**Cada pregunta (≈ 17 s):** enunciado leído (≤ 80 letras), 3 opciones en pantalla SIN leer, cuenta atrás con música y tictac, respuesta con golpe y un dato gracioso (≤ 90 letras). Variar: opciones con dibujo, verdad o mentira, foto recortada, ¿qué pesa más?
**Rigor:** una URL por respuesta en fuentes.md; una sola opción correcta posible; no repetir preguntas de QUEST ni de JUEGO anteriores (lista en produccion.json → preguntas_usadas).
**Voz con pocos créditos (≈ 2.500 por episodio):** solo enunciados, datos y giros. Las frases fijas («¡Tiempo!», «¡Siguiente!», «¿Seguro?», «Pierdes una vida») se graban UNA vez en `herramientas/voz_fija/` y se reutilizan.
**cola.json:** `largo:true`, más `url_vertical`, `miniatura_vertical`; ninguna red «omitido». `prepara_cola.py` lo trata aparte por « · QUEST».
**Medir:** a los 3 días mirar la retención en YouTube; si la mayoría se va antes de un mundo, acortar o cambiar ese tramo.
