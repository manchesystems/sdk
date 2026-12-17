import { createRpcClient, validateSnapshotEnvelope } from '../src/index.mjs';
const rpc=createRpcClient({url:'https://example.invalid',fetcher:async(_,req)=>({ok:true,json:async()=>({jsonrpc:'2.0',id:JSON.parse(req.body).id,result:'0x1'})})});
console.log(await rpc.request('eth_chainId'));
