import { NextResponse } from 'next/server';
import { epochFromDate } from '@/lib/epoch';
import { writeVote } from '@/lib/policy';

export async function POST(req: Request) {
  const body = await req.json();
  const { fid, direction, leverage } = body;
  if (!fid) return NextResponse.json({ error: 'missing fid' }, { status: 400 });

  const epoch = epochFromDate(new Date(), Number(process.env.EPOCH_MINUTES ?? 30));
  await writeVote(epoch, Number(fid), direction, Number(leverage));
  return NextResponse.json({ ok: true, epoch });
}


