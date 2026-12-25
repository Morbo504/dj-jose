// Netlify Function: lee las estadísticas XML de SHOUTcast en el servidor,
// evitando que el navegador tenga que hacer una petición cross-origin.

const STATS_URL = 'https://stream.mundoxat.org:8036/stats?sid=1';

function xmlValue(xml, tag) {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = xml.match(new RegExp(`<${escaped}>([\\s\\S]*?)</${escaped}>`, 'i'));
  if (!match) return '';
  return match[1]
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'").trim();
}

exports.handler = async function () {
  try {
    const upstream = await fetch(STATS_URL, {
      headers: { 'User-Agent': 'DJ-Jose-Tenerife-Netlify/1.0' }
    });
    if (!upstream.ok) {
      return { statusCode: 502, headers: corsHeaders(), body: JSON.stringify({ error: `SHOUTcast respondió HTTP ${upstream.status}` }) };
    }

    const xml = await upstream.text();
    if (!xml.includes('<SHOUTCASTSERVER')) {
      return { statusCode: 502, headers: corsHeaders(), body: JSON.stringify({ error: 'La respuesta no contiene estadísticas SHOUTcast' }) };
    }

    const data = {
      CURRENTLISTENERS: xmlValue(xml, 'CURRENTLISTENERS'),
      PEAKLISTENERS: xmlValue(xml, 'PEAKLISTENERS'),
      SONGTITLE: xmlValue(xml, 'SONGTITLE'),
      SERVERTITLE: xmlValue(xml, 'SERVERTITLE'),
      STREAMSTATUS: xmlValue(xml, 'STREAMSTATUS'),
      BITRATE: xmlValue(xml, 'BITRATE'),
      STREAMPATH: xmlValue(xml, 'STREAMPATH')
    };

    return {
      statusCode: 200,
      headers: { ...corsHeaders(), 'Cache-Control': 'no-store, max-age=0' },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return { statusCode: 502, headers: corsHeaders(), body: JSON.stringify({ error: 'No se pudo conectar con el servidor de radio', detail: String(error.message || error) }) };
  }
};

function corsHeaders() {
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS'
  };
}
