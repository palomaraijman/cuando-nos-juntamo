import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    const { week } = req.query;
    if (!week) return res.status(400).json({ error: 'Missing week param' });
    const data = await kv.get(`week:${week}`) || {};
    return res.status(200).json(data);
  }

  if (req.method === 'POST') {
    const { week, user, day, hour, available } = req.body;
    if (!week || !user || !day || hour === undefined) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    const key = `week:${week}`;
    const current = await kv.get(key) || {};
    if (!current[day]) current[day] = {};
    if (!current[day][hour]) current[day][hour] = {};
    if (available) {
      current[day][hour][user] = true;
    } else {
      delete current[day][hour][user];
      if (Object.keys(current[day][hour]).length === 0) delete current[day][hour];
      if (Object.keys(current[day]).length === 0) delete current[day];
    }
    await kv.set(key, current);
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
