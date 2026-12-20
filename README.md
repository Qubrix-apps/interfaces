# Qubrix interfaces

The ABI and the contract addresses that [Qubrix](https://qubrix-apps.vercel.app) uses on Robinhood Chain, as plain JSON
and as typed constants for [viem](https://viem.sh).

The Qubrix contracts are `ShieldedPool` and its two verifiers, with source in
[Qubrix-apps/contracts](https://github.com/Qubrix-apps/contracts). Everything else is public infrastructure (Uniswap V3 and
the Poseidon library), and this repository lists where it lives.

## Files

| Path | Contents |
| :--- | :--- |
| `abi/ShieldedPool.json` | The ABI of the pool |
| `abi/SpendVerifier.json`, `abi/PositionVerifier.json` | The ABI of the two Groth16 verifiers |
| `deployments/4663.json` | Robinhood Chain mainnet: RPC, explorer, deploy block, contracts and tokens |
| `deployments/46630.json` | Robinhood Chain testnet: an early test pool that the app no longer uses |
| `src/index.ts` | The same data as typed constants |
| `examples/read-pool.ts` | Reads the pool with viem |

## Addresses on Robinhood Chain mainnet (4663)

| Contract | Address |
| :--- | :--- |
| `ShieldedPool` | `0xb09282Fb7ba57811299096c022d69764f149022d` |
| `SpendVerifier` | `0x89a0a54BEE97Dc19b3c66c91FE5325a0252f923C` |
| `PositionVerifier` | `0xD4e5386c08e9283072433148b7AAE9a36b0521bE` |
| `PoseidonT3` | `0x3333333C0A88F9BE4fd23ed0536F9B6c427e3B93` |
| `PoseidonT4` | `0x4443338EF595F44e0121df4C21102677B142ECF0` |
| Uniswap V3 `NonfungiblePositionManager` | `0x73991a25C818Bf1f1128dEAaB1492D45638DE0D3` |
| Uniswap `SwapRouter02` | `0xCaf681a66D020601342297493863E78C959E5cb2` |
| Uniswap `QuoterV2` | `0x33e885eD0Ec9bF04EcfB19341582aADCb4c8A9E7` |

| Token | Address | Decimals |
| :--- | :--- | ---: |
| WETH | `0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73` | 18 |
| USDG | `0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168` | 6 |
| SPCX | `0x4a0E65A3EcceC6dBe60AE065F2e7bb85Fae35eEa` | 18 |
| NVDA | `0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC` | 18 |

WETH and USDG are the base tokens that notes hold. SPCX and NVDA only appear as the other side of a Uniswap V3 pool.

## Use

```bash
npm ci
npm run typecheck
npm test
npx tsx examples/read-pool.ts
```

```ts
import { deployments, shieldedPoolAbi } from "./src/index.ts";

const { shieldedPool } = deployments[4663].contracts;
```

`REGISTERED_POOLS` lists the five Uniswap V3 pools that the pool can open positions in, `TREE_LEVELS` the depth of the
note tree and `MAX_FEE_BPS` the maximum platform fee that the contract accepts.

## Related

| Repository | What it holds |
| :--- | :--- |
| [contracts](https://github.com/Qubrix-apps/contracts) | The contract source and a script that rebuilds the bytecode |
| [circuits](https://github.com/Qubrix-apps/circuits) | The ZK circuits and the ceremony keys |
| [verify](https://github.com/Qubrix-apps/verify) | Checks that an address runs the Qubrix contracts |
| [api](https://github.com/Qubrix-apps/api) | The public read API |

## License

[MIT](LICENSE)
