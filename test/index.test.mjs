import test from 'node:test';
import assert from 'node:assert/strict';
import { createRpcClient, validateSnapshotEnvelope } from '../src/index.mjs';
const fake=async(_,req)=>({ok:true,json:async()=>({jsonrpc:'2.0',id:JSON.parse(req.body).id,result:'0x1'})});
test('fixture RPC response',async()=>assert.equal(await createRpcClient({url:'https://example.invalid',fetcher:fake}).request('eth_chainId'),'0x1'));
test('write methods rejected',async()=>assert.rejects(createRpcClient({url:'https://example.invalid',fetcher:fake}).request('eth_sendTransaction')));
test('envelope validation',()=>assert.throws(()=>validateSnapshotEnvelope({})));
