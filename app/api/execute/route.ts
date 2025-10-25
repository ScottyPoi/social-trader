import { NextResponse } from 'next/server';
import { aggregate } from '@/lib/policy';
import { epochFromDate } from '@/lib/epoch';
import { placeOrder } from '@/lib/hl';

export async function GET() {
  if (process.env.KILL_SWITCH === 'true') return NextResponse.json({ ok: false, reason: 'killswitch' }, { status: 403 });

  const interval = Number(process.env.EPOCH_MINUTES ?? 30);
  const now = new Date();
  const closingEpoch = epochFromDate(new Date(now.getTime() - 1), interval); // close the just-ended epoch

  const outcome = await aggregate(closingEpoch);
  if (outcome.quorum === 0) return NextResponse.json({ ok: true, outcome, skipped: 'no quorum' });

  const r = await placeOrder(outcome.direction, outcome.leverage);
  return NextResponse.json({ ok: true, outcome, exec: r });
}


