// Read the ShieldedPool: npx tsx examples/read-pool.ts
import { createPublicClient, http } from "viem";
import { deployments, shieldedPoolAbi } from "../src/index.ts";

const deployment = deployments[4663];
const client = createPublicClient({ transport: http(deployment.rpc) });
const pool = { address: deployment.contracts.shieldedPool, abi: shieldedPoolAbi } as const;
const read = (functionName: string) => client.readContract({ ...pool, functionName });

const [owner, feeBps, feeRecipient, nextIndex, poolCount, depositsPaused, openPaused] = await Promise.all([
  read("owner"),
  read("feeBps"),
  read("feeRecipient"),
  read("nextIndex"),
  read("poolCount"),
  read("depositsPaused"),
  read("openPaused"),
]);
console.log({ network: deployment.name, pool: pool.address, owner, feeBps: String(feeBps), feeRecipient, notes: String(nextIndex), uniswapPools: String(poolCount), depositsPaused, openPaused });
