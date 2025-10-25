import { kv, votesKey, snapshotKey } from './kv';
import type { Direction, SnapshotOutcome } from './types';

const MAX_LEV = Number(process.env.MAX_LEVERAGE ?? 5);

export async function writeVote(epoch: number, fid: number, dir: Direction, lev: number) {
  const clamped = Math.max(1, Math.min(MAX_LEV, Math.round(lev)));
  await kv.hset(votesKey(epoch), { [fid]: JSON.stringify({ dir, lev: clamped }) });
}

export async function aggregate(epoch: number): Promise<SnapshotOutcome> {
  const votes = await kv.hgetall<string>(votesKey(epoch));
  if (!votes) return { epoch, direction: 'flat', leverage: 1, quorum: 0 };

  const arr = Object.values(votes).map((v) => JSON.parse(v) as { dir: Direction; lev: number });
  const quorum = arr.length;
  if (quorum === 0) return { epoch, direction: 'flat', leverage: 1, quorum: 0 };

  const dirScore = arr.reduce((acc, v) => {
    if (v.dir === 'long') acc += 1;
    else if (v.dir === 'short') acc -= 1;
    return acc;
  }, 0);

  const direction: Direction = dirScore > 0 ? 'long' : dirScore < 0 ? 'short' : 'flat';

  const levs = arr.map((v) => v.lev).sort((a, b) => a - b);
  const leverage = levs[Math.floor(levs.length / 2)] ?? 1; // median

  const outcome = { epoch, direction, leverage, quorum };
  await kv.set(snapshotKey(epoch), outcome);
  return outcome;
}


