# LegalEasy: Netlify + Ollama

El navegador sigue enviando las consultas a `/api/chat`. La función Netlify usa
Ollama antes de las plantillas legales. Sin servidor o ante un error, responde
la guía local. `CHAT_MODE=legacy` reactiva expresamente la ruta anterior de
proveedores comerciales; no se activa por tener claves antiguas.

## Pruebas en un equipo con Ollama

Con Node 20 o superior y Ollama iniciado, en PowerShell:

```powershell
npm ci
ollama pull qwen2.5:1.5b
$env:OLLAMA_MODEL="qwen2.5:1.5b"
$env:OLLAMA_URL="http://127.0.0.1:11434/api/chat"
npm start
```

Abrir http://localhost:3001. El modelo pequeño es para pruebas de conexión.
Para probar todo localmente en Docker existe también `docker compose up -d --build`.

## Servidor independiente para Netlify

1. Usar un servidor dedicado a LegalEasy con Docker Compose, DNS para un
   subdominio (ejemplo: `ia.legaleasy.cl`) y puertos 80/443 disponibles para
   Caddy. No publicar 11434. No se requiere cambiar el DNS del sitio principal.
2. Copiar solo `deploy/Caddyfile` y `deploy/compose.ai.yml` al mismo directorio
   del servidor. Allí ejecutar una vez, sustituyendo el dominio real:

```sh
umask 077
printf 'AI_DOMAIN=ia.legaleasy.cl\nOLLAMA_TOKEN=%s\n' "$(openssl rand -hex 32)" > .env
docker compose -f compose.ai.yml up -d
docker compose -f compose.ai.yml exec ollama ollama pull qwen2.5:7b
```

3. En Netlify, configurar las variables de entorno de Functions y redesplegar:

   - `CHAT_MODE=ollama`
   - `OLLAMA_URL=https://ia.legaleasy.cl/api/chat`
   - `OLLAMA_TOKEN`: mismo valor del `.env` privado del servidor, sin comillas.
   - `OLLAMA_MODEL=qwen2.5:7b`
   - Opcional: `OLLAMA_VISION_MODEL` para imágenes, solo tras instalar un modelo
     visual compatible en Ollama. Qwen 2.5 de texto no lee imágenes por sí solo.

4. `GET /api/chat` indica configuración, no disponibilidad. Probar una conversación
   real con datos ficticios y comprobar `provider: "ollama"` en consultas jurídicas.
   `local-engine` puede responder saludos; `local-guide` significa respaldo.
   Probar con carga y ajustar infraestructura: a los 22 segundos se usa el respaldo.

```sh
curl -s https://legaleasy.cl/api/chat -H 'Content-Type: application/json' \
  -d '{"service":"auto","message":"¿Cómo distingo sueldo base de sueldo líquido?"}'
```

Los turnos incluyen hasta ocho mensajes recientes y texto extraído del archivo
(hasta 12.000 caracteres). Un PDF escaneado sin texto necesita transcripción.
La base jurídica es local, sin comprobación en línea de vigencia normativa.
