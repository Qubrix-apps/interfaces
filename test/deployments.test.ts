import assert from "node:assert/strict";
import { test } from "node:test";
import { getAddress } from "viem";
import { deployments, MAX_FEE_BPS, positionVerifierAbi, REGISTERED_POOLS, shieldedPoolAbi, spendVerifierAbi, TREE_LEVELS } from "../src/index.ts";

test("every address is a checksummed address", () => {
  for (const d of Object.values(deployments)) {
    for (const [name, address] of [...Object.entries(d.contracts), ...Object.entries(d.tokens)]) assert.equal(address, getAddress(address), `${d.chainId} ${name}`);
  }
});

test("the deployment files match their chain ids", () => {
  assert.equal(deployments[4663].chainId, 4663);
  assert.equal(deployments[46630].chainId, 46630);
});

test("no address appears twice on one network", () => {
  for (const d of Object.values(deployments)) {
    const all = [...Object.values(d.contracts), ...Object.values(d.tokens)].map((a) => a.toLowerCase());
    assert.equal(new Set(all).size, all.length, String(d.chainId));
  }
});

test("the pool tokens exist on both networks and the testnet ones differ from mainnet", () => {
  assert.notEqual(deployments[4663].tokens.weth, deployments[46630].tokens.weth);
  assert.notEqual(deployments[4663].tokens.usdg, deployments[46630].tokens.usdg);
});

test("the ABI has the pool actions, the owner settings and the events", () => {
  const names = new Set(shieldedPoolAbi.map((x) => ("name" in x ? x.name : x.type)));
  for (const n of ["transact", "transactETH", "openPosition", "increasePosition", "modifyPosition", "setCaps", "setPaused", "NewCommitment", "NewNullifier", "FeeTaken"]) {
    assert.ok(names.has(n), n);
  }
});

test("the verifiers expose verifyProof", () => {
  for (const abi of [spendVerifierAbi, positionVerifierAbi]) assert.ok(abi.some((x) => "name" in x && x.name === "verifyProof"));
});

test("the constants match the contract", () => {
  assert.equal(TREE_LEVELS, 20);
  assert.equal(MAX_FEE_BPS, 2000);
  assert.equal(REGISTERED_POOLS.length, 5);
});

test("the mainnet pool is the deployed ShieldedPool", () => {
  assert.equal(deployments[4663].contracts.shieldedPool, "0xb09282Fb7ba57811299096c022d69764f149022d");
  assert.equal(deployments[4663].deployBlock, 109068956);
});
