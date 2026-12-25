> Los vídeos del FORMATO NUEVO (carpetas Nnn) NO usan foto: llevan `portada.html` con sus propios personajes (ver ../FORMATO.md). Lo de abajo es para los cortos y largos antiguos.

# Portadas (estilo en vigor desde el 25-dic-2026: «cine»)

El usuario dijo que las portadas de dibujo eran «demasiado infantiles». Prohibido: fondos de rayos, borde de pegatina, colores chillones, dibujos y corazones.

1. Imagen realista con `mcp__Elevenlabs_MCP__creative_generate_image`, modelo `gpt-image-2.5-sunburst`, `model_parameters {"aspect_ratio":"9:16"}` (cortos) o `"16:9"` (largos). Unos 95 créditos cada una. Prompt en inglés: «Cinematic photorealistic… black background, dramatic rim light, documentary poster look, upper third dark and empty (largos: left half empty and dark, subject on the right half), no text, no logos». Un solo objeto, muy cerca, en el momento de más tensión. Personas siempre anónimas; sucesos con víctimas, sin personas.
2. Descargar la vista previa (`media[].url`, webp) en `fotos/<id>.webp`.
3. Entrada en `cine.json`: `id`, `t` (2-3 líneas cortas, máx. 6 palabras), `f` (línea en amarillo) y `"fmt":"h"` en los largos. El titular tiene que ser verdad según el vídeo.
4. `node cine.js <id>` → `miniaturas/v3-<id>.jpg`. Mirarla antes de usarla y apuntarla en `miniatura` de cola.json.
5. Créditos: máximo 10 portadas al día y siempre después de asegurar la voz del largo del día (≈ 2.200).

Los cortos con `miniatura` v2-* o sin ella están pendientes de pasar a v3, por orden de fecha.
