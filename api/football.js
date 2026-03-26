export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const API_KEY = process.env.FOOTBALL_DATA_KEY;
  if (!API_KEY) {
    res.status(500).json({ error: 'FOOTBALL_DATA_KEY manquante dans Vercel' });
    return;
  }

  const path = req.url.replace('/api/football', '');
  const targetUrl = `https://api.football-data.org/v4${path}`;

  try {
    const response = await fetch(targetUrl, {
      headers: { 'X-Auth-Token': API_KEY, 'Accept': 'application/json' }
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
