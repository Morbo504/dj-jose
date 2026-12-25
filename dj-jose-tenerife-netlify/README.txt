DJ JOSE TENERIFE - PROYECTO NETLIFY

ESTRUCTURA
- index.html: reproductor preparado para consultar /api/radio
- netlify/functions/radio.js: consulta el XML SHOUTcast desde Netlify
- netlify.toml: configura la función y la ruta /api/radio

IMPORTANTE
Para que funcione la función radio.js, despliega el proyecto mediante un repositorio Git conectado a Netlify (recomendado) o mediante Netlify CLI. Una publicación estática simple del HTML no basta para desplegar funciones.

PRUEBA TRAS PUBLICAR
Abre https://TU-SITIO.netlify.app/api/radio
Debe aparecer JSON con CURRENTLISTENERS, SONGTITLE y STREAMSTATUS.
Después abre https://TU-SITIO.netlify.app/

SERVIDOR DE RADIO CONSERVADO
https://stream.mundoxat.org:8036/stream
ESTADISTICAS
https://stream.mundoxat.org:8036/stats?sid=1
