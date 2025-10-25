export type Direction = 'long' | 'short' | 'flat';

export interface VoteInput {
  fid: number;                   // farcaster id
  direction: Direction;          // long | short | flat (flat=close)
  leverage: number;              // 1..MAX_LEVERAGE
  epoch: number;
}

export interface SnapshotOutcome {
  epoch: number;
  direction: Direction;
  leverage: number; // median
  quorum: number;   // # of valid votes
}

export interface PositionState {
  size: number;       // contracts
  side: Direction;    // long | short | flat
  entryPx: number;
  upnl: number;
  equity: number;
}


