export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const API_KEY = process.env.TWELVE_DATA_KEY;
  if (!API_KEY) {
    res.status(500).json({ error: 'TWELVE_DATA_KEY manquante dans Vercel' });
    return;
  }

  const fullUrl = new URL(req.url, 'http://localhost');
  const path = fullUrl.pathname.replace('/api/trading', '') || '/time_series';
  const params = fullUrl.searchParams;
  params.set('apikey', API_KEY);

  const targetUrl = `https://api.twelvedata.com${path}?${params.toString()}`;

  try {
    const response = await fetch(targetUrl, {
      headers: { 'Accept': 'application/json' }
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
