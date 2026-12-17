![Manche SDK](assets/banner.svg)

# Manche SDK

A caller-configured JSON-RPC client with a read-only method allowlist, response validation and a snapshot envelope validator. No endpoint or live provider is bundled.

Part of the proposed Manche Dependency Protocol. Robinhood Chain is the target ecosystem; production integration is not verified.

## Public functions

- `createRpcClient`
- `validateSnapshotEnvelope`

## Quick start

Node.js 22+, no external dependencies.

```sh
git clone https://github.com/manchesystems/sdk.git
cd sdk
npm test
node examples/basic.mjs
```

```js
import { createRpcClient, validateSnapshotEnvelope } from './src/index.mjs';
const rpc=createRpcClient({url:'https://example.invalid',fetcher:async(_,req)=>({ok:true,json:async()=>({jsonrpc:'2.0',id:JSON.parse(req.body).id,result:'0x1'})})});
console.log(await rpc.request('eth_chainId'));
```

## Repository layout

- `src/index.mjs`: implementation
- `examples/basic.mjs`: local example
- `test/index.test.mjs`: fixture tests

## Development status

Experimental local baseline, not a deployed service or security guarantee. Next: validate the interfaces against actual chain data and add integration coverage.

[Architecture](https://github.com/manchesystems/docs) · [Ecosystem](https://github.com/manchesystems) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
