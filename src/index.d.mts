export interface DependencyEdge {from:string;to:string;kind:'call'|'delegatecall'|'proxy'|'reference';confidence:'observed'|'inferred';evidence:string[]}
export interface Snapshot {chainId:number;blockNumber:number;blockHash:string;edges:DependencyEdge[]}
export function createRpcClient(options:{url:string;fetcher?:typeof fetch;timeoutMs?:number}):{request(method:string,params?:unknown[]):Promise<unknown>};
export function validateSnapshotEnvelope(value:unknown):Snapshot;
