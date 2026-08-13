import {json} from "../../_shared/store.js";export function onRequestPost(){return json({ok:true},200,{"set-cookie":"okpnavi_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0"})}
