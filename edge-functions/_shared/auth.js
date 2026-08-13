const enc=new TextEncoder();const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function sign(value,secret){return hex(await crypto.subtle.sign("HMAC",await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]),enc.encode(value)))}
export async function makeSession(secret){const exp=Date.now()+86400000;const body=`${exp}`;return `${body}.${await sign(body,secret)}`}
export async function authenticated(request,env){if(!env.SESSION_SECRET)return false;const match=(request.headers.get("cookie")||"").match(/(?:^|; )okpnavi_session=([^;]+)/);if(!match)return false;const [exp,sig]=decodeURIComponent(match[1]).split(".");return +exp>Date.now()&&sig===await sign(exp,env.SESSION_SECRET)}
export const sessionCookie=value=>`okpnavi_session=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`;
