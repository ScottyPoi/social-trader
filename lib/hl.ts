import crypto from 'crypto';
import type { Direction, PositionState } from './types';

const BASE = process.env.HL_ENV === 'mainnet'
  ? 'https://api.hyperliquid.xyz'
  : 'https://api.testnet.hyperliquid.xyz';

const KEY_ID = process.env.HL_API_KEY_ID!;
const KEY_SECRET = process.env.HL_API_KEY_SECRET!;
const MARKET = process.env.HL_MARKET!; // e.g., ETH-PERP

function sign(payload: string) {
  return crypto.createHmac('sha256', KEY_SECRET).update(payload).digest('hex');
}

async function hlFetch(path: string, body: unknown) {
  const ts = Date.now();
  const payload = JSON.stringify({ ts, keyId: KEY_ID, body });
  const sig = sign(payload);
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-hl-sign': sig },
    body: payload,
    // NOTE: Adjust headers to HL spec if different; this is a scaffold.
  });
  if (!res.ok) throw new Error(`HL ${path} ${res.status}`);
  return res.json();
}

export async function getPosition(): Promise<PositionState> {
  // TODO: call HL positions endpoint; here is a placeholder shape
  const r = await hlFetch('/exchange/account', { op: 'positions' });
  const p = r.positions?.find((x: any) => x.market === MARKET);
  if (!p) return { size: 0, side: 'flat', entryPx: 0, upnl: 0, equity: r.equity ?? 0 };
  return {
    size: Math.abs(p.size),
    side: p.size > 0 ? 'long' : 'short',
    entryPx: p.entryPx,
    upnl: p.upnl,
    equity: r.equity,
  };
}

export async function placeOrder(targetSide: Direction, targetLev: number) {
  // Policy controls
  const maxPct = Number(process.env.MAX_POSITION_PCT ?? 0.3);
  const maxBps = Number(process.env.MAX_SLIPPAGE_BPS ?? 50);

  const pos = await getPosition();
  const equity = pos.equity || 0;
  const notional = equity * Math.min(targetLev, Number(process.env.MAX_LEVERAGE ?? 5)) * maxPct;

  // Fetch mark price for market sizing
  const { markPx } = await getMarkPrice();
  const contracts = Math.max(0, Math.floor(notional / markPx));

  // Compute delta: where we are vs where we want to be
  const wantSide = targetSide;
  const wantContracts = wantSide === 'flat' ? 0 : contracts;
  const curSigned = pos.side === 'flat' ? 0 : (pos.side === 'long' ? 1 : -1) * pos.size;
  const tgtSigned = wantSide === 'flat' ? 0 : (wantSide === 'long' ? 1 : -1) * wantContracts;
  const delta = tgtSigned - curSigned;
  if (delta === 0) return { ok: true, action: 'noop' };

  const side = delta > 0 ? 'buy' : 'sell';
  const qty = Math.abs(delta);

  // Place a limit with slippage guard (simple: mark +/- bps)
  const px = side === 'buy' ? markPx * (1 + maxBps / 10_000) : markPx * (1 - maxBps / 10_000);

  const order = {
    op: 'place',
    market: MARKET,
    side,
    qty,
    price: Number(px.toFixed(2)),
    tif: 'ioc', // try immediate-or-cancel; fall back to market if partial
  };

  const r = await hlFetch('/exchange/order', order);

  // Optional: attach TP/SL via OCO or separate calls
  return { ok: true, orderId: r.id, filled: r.filled };
}

export async function getMarkPrice() {
  const r = await hlFetch('/market/mark', { market: MARKET });
  return { markPx: Number(r.markPx) };
}


