// Vercel Node.js function: stream the latest APK through the NR HORIZON website domain.
const OWNER = 'nr-nazir-islam';
const REPO = 'NR-HORIZON-launcher';

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const releaseResponse = await fetch(
      `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`,
      { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'NR-HORIZON-Website' } }
    );

    if (!releaseResponse.ok) {
      return res.status(releaseResponse.status === 404 ? 404 : 502)
        .send('No published NR HORIZON APK is available yet.');
    }

    const release = await releaseResponse.json();
    const apk = (release.assets || []).find(asset =>
      typeof asset.name === 'string' && asset.name.toLowerCase().endsWith('.apk')
    );

    if (!apk) return res.status(404).send('The latest release does not contain an APK.');

    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Disposition', 'attachment; filename="NR-HORIZON.apk"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (apk.size) res.setHeader('Content-Length', String(apk.size));

    if (req.method === 'HEAD') return res.status(200).end();

    const fileResponse = await fetch(apk.browser_download_url, {
      headers: { 'User-Agent': 'NR-HORIZON-Website' },
      redirect: 'follow'
    });

    if (!fileResponse.ok || !fileResponse.body) {
      return res.status(502).end('Unable to retrieve the APK file right now.');
    }

    // Stream the APK; do not load the entire file into server memory.
    const { Readable } = require('node:stream');
    Readable.fromWeb(fileResponse.body).on('error', () => {
      if (!res.headersSent) res.status(502);
      res.end();
    }).pipe(res);
  } catch (error) {
    console.error('NR HORIZON APK download error:', error);
    if (!res.headersSent) return res.status(500).send('APK download is temporarily unavailable.');
    res.end();
  }
};
