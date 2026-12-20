import type { Abi, Address } from "viem";
import poolAbi from "../abi/ShieldedPool.json";
import spendAbi from "../abi/SpendVerifier.json";
import positionAbi from "../abi/PositionVerifier.json";
import mainnet from "../deployments/4663.json";
import testnet from "../deployments/46630.json";

export type Deployment = {
  chainId: number;
  name: string;
  rpc: string;
  explorer: string;
  deployBlock: number;
  contracts: Record<string, Address>;
  tokens: Record<string, Address>;
};

/** The ShieldedPool ABI: deposits, withdrawals, private Uniswap V3 positions and the owner settings. */
export const shieldedPoolAbi = poolAbi as Abi;
/** The Groth16 verifier of the `spend` circuit. */
export const spendVerifierAbi = spendAbi as Abi;
/** The Groth16 verifier of the `position` circuit. */
export const positionVerifierAbi = positionAbi as Abi;

/** Robinhood Chain mainnet. The live deployment. */
export const robinhoodMainnet = mainnet as Deployment;
/** Robinhood Chain testnet. An early test pool that the app no longer uses. */
export const robinhoodTestnet = testnet as Deployment;

export const deployments: Record<4663 | 46630, Deployment> = { 4663: robinhoodMainnet, 46630: robinhoodTestnet };

/** Depth of the Merkle tree of notes. */
export const TREE_LEVELS = 20;

/** The platform fee is a share of the trading fees, in basis points, and has a fixed maximum in the contract. */
export const MAX_FEE_BPS = 2000;

/** The Uniswap V3 pools that the pool can open positions in on mainnet (id, tokens and fee tier), as registered at deployment. */
export const REGISTERED_POOLS = [
  { id: 0, tokens: ["weth", "usdg"], fee: 100 },
  { id: 1, tokens: ["weth", "usdg"], fee: 500 },
  { id: 2, tokens: ["spcx", "usdg"], fee: 500 },
  { id: 3, tokens: ["usdg", "nvda"], fee: 500 },
  { id: 4, tokens: ["weth", "spcx"], fee: 500 },
] as const;
