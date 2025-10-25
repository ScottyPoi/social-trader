import { z } from 'zod';

const envSchema = z.object({
  // Farcaster / Frames
  NEYNAR_API_KEY: z.string().min(1),
  FROG_HUB_URL: z.string().url(),
  
  // KV
  KV_URL: z.string().url(),
  KV_TOKEN: z.string().min(1),
  
  // Hyperliquid (operator account)
  HL_API_KEY_ID: z.string().min(1),
  HL_API_KEY_SECRET: z.string().min(1),
  HL_ENV: z.enum(['mainnet', 'testnet']).default('mainnet'),
  HL_MARKET: z.string().default('ETH-PERP'),
  
  // App
  APP_BASE_URL: z.string().url(),
  KILL_SWITCH: z.string().transform(val => val === 'true').default('false'),
  MAX_LEVERAGE: z.string().transform(Number).default(5),
  MAX_POSITION_PCT: z.string().transform(Number).default(0.3),
  MAX_SLIPPAGE_BPS: z.string().transform(Number).default(50),
  EPOCH_MINUTES: z.string().transform(Number).default(30),
});

export type Env = z.infer<typeof envSchema>;

declare global {
  namespace NodeJS {
    interface ProcessEnv extends Env {}
  }
}


