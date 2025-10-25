import { NextResponse } from 'next/server';
import { getPosition } from '@/lib/hl';
import { epochFromDate } from '@/lib/epoch';

export async function GET() {
  const pos = await getPosition();
  const epoch = epochFromDate(new Date(), Number(process.env.EPOCH_MINUTES ?? 30));
  return NextResponse.json({ epoch, pos });
}


