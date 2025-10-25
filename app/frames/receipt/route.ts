export async function GET(req: Request) {
  const url = new URL(req.url);
  const dir = url.searchParams.get('dir')!;
  const lev = Number(url.searchParams.get('lev')!);
  const fid = Number(url.searchParams.get('fid') ?? 0); // Neynar or frame action context should pass this

  const res = await fetch(`${process.env.APP_BASE_URL}/api/vote`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ fid, direction: dir, leverage: lev })
  });
  const j = await res.json();

  const payload = {
    imageText: `Recorded vote: ${dir} @ ${lev}x (epoch ${j.epoch})`,
    intents: [{ label: 'Back to Overview', action: `${process.env.APP_BASE_URL}/frames` }]
  };
  return new Response(JSON.stringify(payload), { headers: { 'content-type': 'application/json' } });
}

