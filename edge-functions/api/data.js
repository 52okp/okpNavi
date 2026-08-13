import {getNav,json} from "../_shared/store.js";
export async function onRequestGet({env}){try{const data=await getNav(env);if(!data)return json({message:"KV 尚未初始化"},404);const publicData={...data,categories:data.categories.filter(x=>!x.private),links:data.links.filter(x=>!x.private)};return json(publicData,200,{"cache-control":"public, max-age=30"})}catch{return json({message:"KV 尚未绑定"},503)}}
