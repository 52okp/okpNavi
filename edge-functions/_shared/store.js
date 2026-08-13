const CURRENT_KEY="nav_current";const PREFIX="nav_data_";
export async function getNav(env){const kv=env.OKP_NAVI_KV;if(!kv)throw new Error("KV_NOT_BOUND");const current=await kv.get(CURRENT_KEY);if(!current)return null;return kv.get(`${PREFIX}${current}`,{type:"json"})}
export async function putNav(env,data){const kv=env.OKP_NAVI_KV;if(!kv)throw new Error("KV_NOT_BOUND");const version=Date.now().toString();data.version=version;data.updatedAt=new Date().toISOString();await kv.put(`${PREFIX}${version}`,JSON.stringify(data));await kv.put(CURRENT_KEY,version);return data}
export function json(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...headers}})}
