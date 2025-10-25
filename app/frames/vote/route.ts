import { epochFromDate } from '@/lib/epoch';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const dir = url.searchParams.get('dir') ?? 'long';
  const epoch = epochFromDate(new Date(), Number(process.env.EPOCH_MINUTES ?? 30));
  const base = process.env.APP_BASE_URL!;

  // Show leverage buttons; Farcaster client will include fid in signed action context.
  const payload = {
    imageText: `Vote ${dir.toUpperCase()} – pick leverage`,
    intents: [1, 2, 3, 5].map((lev) => ({
      label: `${lev}x`,
      action: `${base}/frames/receipt?dir=${dir}&lev=${lev}`
    }))
  };

  return new Response(JSON.stringify(payload), { headers: { 'content-type': 'application/json' } });
}

