const BASE = '/api';

export async function healthCheck(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE}/health`);
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitScore(score: number): Promise<boolean> {
  try {
    const res = await fetch(`${BASE}/score`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ score }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
