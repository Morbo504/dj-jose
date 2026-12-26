// Netlify Function: lee las estadísticas XML de SHOUTcast en el servidor,
// evitando que el navegador tenga que hacer una petición cross-origin.

const STATS_URL = 'https://sonic2.sistemahost.es:8038/stats?sid=1&json=1';

exports.handler = async function () {
  try {
    const upstream = await fetch(STATS_URL, {
      headers: {
        'User-Agent': 'DJ-Jose-Tenerife-Netlify/1.0',
        'Cache-Control': 'no-cache'
      }
    });

    if (!upstream.ok) {
      return response(502, {
        error: `El servidor de radio respondió HTTP ${upstream.status}`
      });
    }

    const data = await upstream.json();

    return response(200, {
      CURRENTLISTENERS: data.currentlisteners ?? 0,
      PEAKLISTENERS: data.peaklisteners ?? 0,
      SONGTITLE: data.songtitle || 'Sin información de canción',
      SERVERTITLE: data.servertitle || 'DJ JOSE TENERIFE',
      STREAMSTATUS: data.streamstatus ?? 0,
      BITRATE: data.bitrate || '128',
      STREAMPATH: data.streampath || '/stream'
    });

  } catch (error) {
    return response(502, {
      error: 'No se pudieron leer las estadísticas',
      detail: String(error.message || error)
    });
  }
};

function response(statusCode, data) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'Access-Control-Allow-Origin': '*'
    },
    body: JSON.stringify(data)
  };
}
