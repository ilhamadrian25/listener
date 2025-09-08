import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log('Headers:', req.headers);

  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Body:', req.body);
  } else {
    console.log('⚠️ Body masih kosong');
  }

  if (req.method === 'POST') {
    console.log('>> Handling /callback request...');
    res.status(200).json({ message: 'Callback received', data: req.body });
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}
