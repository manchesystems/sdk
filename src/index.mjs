export function createRpcClient({url,fetcher=globalThis.fetch,timeoutMs=10000}={}){
 const endpoint=new URL(url);if(!['http:','https:'].includes(endpoint.protocol)||endpoint.username||endpoint.password)throw new TypeError('Invalid RPC endpoint');
 if(typeof fetcher!=='function'||!Number.isSafeInteger(timeoutMs)||timeoutMs<1||timeoutMs>60000)throw new TypeError('Invalid client options');
 let id=0;
 return {async request(method,params=[]){if(!['eth_chainId','eth_blockNumber','eth_getBlockByNumber','eth_getCode','eth_getStorageAt','eth_getTransactionReceipt','eth_call'].includes(method)||!Array.isArray(params))throw new TypeError('Unsupported read-only method');
 const requestId=++id;const res=await fetcher(endpoint.href,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:requestId,method,params}),signal:AbortSignal.timeout(timeoutMs)});
 if(!res.ok)throw new Error('RPC HTTP '+res.status);const body=await res.json();if(!body||body.jsonrpc!=='2.0'||body.id!==requestId)throw new Error('Invalid RPC response');if(body.error)throw new Error('RPC error: '+String(body.error.message??body.error.code));if(!Object.hasOwn(body,'result'))throw new Error('Missing RPC result');return body.result;
 }};
}

export function validateSnapshotEnvelope(value){
 if(!value||!Number.isSafeInteger(value.chainId)||value.chainId<1||!Number.isSafeInteger(value.blockNumber)||value.blockNumber<0||!/^0x[0-9a-f]{64}$/i.test(value.blockHash??'')||!Array.isArray(value.edges))throw new TypeError('Invalid snapshot envelope');
 return value;
}
