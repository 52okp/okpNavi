import {defineConfig} from "vite";
import {resolve} from "node:path";
import fs from "node:fs";

function localAdminApi(){let navData;const seed=resolve(import.meta.dirname,"public/data/seed.json");return{name:"okpnavi-local-admin-api",configureServer(server){const load=()=>navData||(navData=JSON.parse(fs.readFileSync(seed,"utf8")));server.middlewares.use("/api/admin/login",(req,res)=>{if(req.method!=="POST")return res.end();let body="";req.on("data",c=>body+=c);req.on("end",()=>{const ok=JSON.parse(body||"{}").password==="123456";res.statusCode=ok?200:401;if(ok)res.setHeader("Set-Cookie","okpnavi_local=1; Path=/; HttpOnly; SameSite=Strict");res.setHeader("Content-Type","application/json");res.end(JSON.stringify(ok?{ok:true}:{message:"密码错误"}))})});server.middlewares.use("/api/admin/logout",(_req,res)=>{res.setHeader("Set-Cookie","okpnavi_local=; Path=/; Max-Age=0");res.setHeader("Content-Type","application/json");res.end('{"ok":true}')});server.middlewares.use("/api/admin/data",(req,res)=>{const logged=(req.headers.cookie||"").includes("okpnavi_local=1");res.setHeader("Content-Type","application/json");if(!logged){res.statusCode=401;return res.end('{"message":"未登录"}')}if(req.method==="PUT"){let body="";req.on("data",c=>body+=c);return req.on("end",()=>{navData=JSON.parse(body);res.end(JSON.stringify(navData))})}res.end(JSON.stringify(load()))});server.middlewares.use("/api/data",(_req,res)=>{res.setHeader("Content-Type","application/json");res.end(JSON.stringify(load()))})}}}

export default defineConfig({
  plugins: [localAdminApi()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        admin: resolve(import.meta.dirname, "admin.html")
      }
    }
  }
});
