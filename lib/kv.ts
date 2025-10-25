import { Redis } from '@upstash/redis';

export const kv = new Redis({
  url: process.env.KV_URL!,
  token: process.env.KV_TOKEN!,
});

// vote key per epoch
export const votesKey = (epoch: number) => `votes:${epoch}`; // hash fid -> {dir,lev}
export const snapshotKey = (epoch: number) => `snapshot:${epoch}`; // final outcome
export const positionKey = `position:current`;


