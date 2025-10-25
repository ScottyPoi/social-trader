import { frog } from '@/lib/frog';
import OgCard from '@/components/OgCard';
import { epochFromDate } from '@/lib/epoch';
import { getPosition } from '@/lib/hl';

export const runtime = 'edge';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const base = process.env.APP_BASE_URL!;
  const pos = await getPosition();
  const epoch = epochFromDate(new Date(), Number(process.env.EPOCH_MINUTES ?? 30));

  // Render OG image
  const img = await (async () => {
    const stats = [
      { label: 'Side', value: pos.side },
      { label: 'Size', value: String(pos.size) },
      { label: 'Entry', value: pos.entryPx ? pos.entryPx.toFixed(2) : '-' },
    ];
    return OgCard({ title: 'HL Social Vault', subtitle: `Epoch ${epoch}`, stats }) as any;
  })();

  // Buttons: Long / Short / Close / Adjust Leverage (2x/3x/5x via next screen)
  // With Frog, you would normally return a response from frog.image(). For brevity, we inline basic HTML fallback.
  return new Response(
    JSON.stringify({
      image: img,
      intents: [
        { label: 'Long', action: `${base}/frames/vote?dir=long` },
        { label: 'Short', action: `${base}/frames/vote?dir=short` },
        { label: 'Close', action: `${base}/frames/vote?dir=flat` },
      ],
    }),
    { headers: { 'content-type': 'application/json' } }
  );
}

