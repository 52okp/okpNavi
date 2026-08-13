import "./widgets-final.css";import "./nav-polish.css";const state={data:null,query:""};
const $=s=>document.querySelector(s);
const palette=["#59b7ff","#987aff","#35d6c5","#f36ad8","#ff7782","#708cff"];
const safeUrl=value=>{try{const u=new URL(value);return ["http:","https:"].includes(u.protocol)?u.href:"#"}catch{return "#"}};
const iconUrl=value=>{try{return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(value).hostname)}&sz=64`}catch{return ""}};
const escapeHtml=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));

async function loadData(){
  try{const r=await fetch("/api/data",{headers:{accept:"application/json"}});if(!r.ok)throw 0;state.data=await r.json()}
  catch{state.data=await fetch("/data/seed.json").then(r=>r.json())}
  render();
  loadQuote();
}
function visibleLinks(categoryId){const q=state.query.trim().toLowerCase();const links=state.data.links.filter(x=>x.categoryId===categoryId&&(!q||[x.title,x.description,x.url].join(" ").toLowerCase().includes(q))).sort((a,b)=>(b.weight||0)-(a.weight||0)||b.id-a.id);const limit=Number(state.data.site?.linkLimit)||0;return !q&&limit>0?links.slice(0,limit):links}
function render(){
  const site=state.data.site||{};document.title=site.title||"okpNavi";document.querySelector(".logo b").textContent=site.title||"okpNavi";document.querySelector(".logo small").textContent=site.subtitle||"Personal Hub";if(site.logo)document.querySelector(".logo img").src=site.logo;document.querySelector('meta[name="description"]')?.setAttribute("content",site.description||"okpNavi 个人网址导航");let keywords=document.querySelector('meta[name="keywords"]');if(!keywords){keywords=document.createElement("meta");keywords.name="keywords";document.head.append(keywords)}keywords.content=site.keywords||"";const footer=document.querySelector(".site-footer");if(footer)footer.innerHTML=`<span>© 2026 ${escapeHtml(site.title||"okpNavi")}</span>${site.beian?`<span class="footer-separator">·</span><span>${escapeHtml(site.beian)}</span>`:""}`;applyCustomHeader(site.customHeader);
  const categories=[...state.data.categories].sort((a,b)=>(b.weight||0)-(a.weight||0));
  const sections=categories.map((cat,i)=>{const links=visibleLinks(cat.id);if(state.query&&!links.length)return "";return `<section class="category-section" id="cat-${cat.id}"><div class="section-head"><h2>${escapeHtml(cat.name)}</h2><span>${links.length} 个站点</span></div><div class="link-grid">${links.map(link=>{const href=safeUrl(link.url);let host="网站";try{host=new URL(href).hostname}catch{}return `<a class="link-card" href="${href}" ${site.directMode===false?"":"target=\"_blank\""} rel="noopener noreferrer"><span class="site-icon"><img src="${iconUrl(link.url)}" data-domain="${escapeHtml(host)}" alt="" loading="lazy"></span><span><h3>${escapeHtml(link.title.trim())}</h3><p>${escapeHtml(link.description||host)}</p></span></a>`}).join("")}</div></section>`}).join("");
  $("#nav-content").innerHTML=sections||`<div class="empty">没有找到匹配的站点，换个关键词试试。</div>`;
  const categoryNav=$("#category-nav");if(categoryNav)categoryNav.innerHTML=`<button class="active" data-target="all-links">▦ 常用</button>`+categories.map(c=>`<button data-target="cat-${c.id}">${escapeHtml(c.name)}</button>`).join("");
  const navIcons=["✦","◉","◆","▧","●","◇"];const sideNav=document.querySelector(".side-nav");sideNav.innerHTML=categories.map((c,i)=>`<button class="${i===0?"active":""}" data-target="cat-${c.id}"><i class="cat-icon cat-icon-${i%6}">${navIcons[i%6]}</i>${escapeHtml(c.name)}</button>`).join("")+`<a class="manage-link" href="/admin.html"><i>⚙</i>登录</a>`;
  document.querySelectorAll("[data-target]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-target]").forEach(x=>x.classList.remove("active"));b.classList.add("active");const id=b.dataset.target;id==="top"?scrollTo({top:0,behavior:"smooth"}):document.getElementById(id)?.scrollIntoView({behavior:"smooth"})});
  document.querySelectorAll(".site-icon img").forEach(img=>img.onerror=()=>{img.onerror=null;img.removeAttribute("src")});
}
function applyCustomHeader(value=""){document.querySelectorAll("[data-custom-header]").forEach(x=>x.remove());const template=document.createElement("template");template.innerHTML=value;[...template.content.children].filter(node=>["META","LINK","STYLE"].includes(node.tagName)).forEach(node=>{node.dataset.customHeader="1";document.head.append(node)})}
const searchEngines={
  "360":{home:"https://hao.360.com/?src=lm&ls=n3113b6018b",search:"https://www.so.com/s?q="},
  baidu:{home:"https://www.baidu.com/",search:"https://www.baidu.com/s?wd="},
  bing:{home:"https://www.bing.com/",search:"https://www.bing.com/search?q="},
  google:{home:"https://www.google.com/",search:"https://www.google.com/search?q="}
};
let selectedEngine="360";const engineNames={"360":"360搜索",baidu:"百度",bing:"必应",google:"Google"};
const trigger=$("#engine-trigger"),menu=$("#engine-menu");
function closeEngineMenu(){menu.hidden=true;trigger.setAttribute("aria-expanded","false")}
trigger.onclick=()=>{menu.hidden=!menu.hidden;trigger.setAttribute("aria-expanded",String(!menu.hidden))};
menu.querySelectorAll("[data-engine]").forEach(button=>button.onclick=()=>{selectedEngine=button.dataset.engine;$("#engine-label").textContent=engineNames[selectedEngine];trigger.querySelector(".engine-badge").className=`engine-badge badge-${selectedEngine}`;trigger.querySelector(".engine-badge").textContent=button.querySelector(".engine-badge").textContent;menu.querySelectorAll("[data-engine]").forEach(x=>{const active=x===button;x.classList.toggle("selected",active);x.setAttribute("aria-selected",String(active))});closeEngineMenu();$("#search-input").focus()});
document.addEventListener("click",e=>{if(!e.target.closest(".engine-picker"))closeEngineMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeEngineMenu()});
$("#search-form").onsubmit=e=>{e.preventDefault();const engine=searchEngines[selectedEngine];const query=$("#search-input").value.trim();const target=query&&engine.search?engine.search+encodeURIComponent(query):engine.home;window.open(target,"_blank","noopener,noreferrer")};
document.addEventListener("keydown",e=>{if((e.key==="/"||(e.key.toLowerCase()==="k"&&(e.metaKey||e.ctrlKey)))&&document.activeElement!==$("#search-input")){e.preventDefault();$("#search-input").focus()}});
document.querySelectorAll("[data-focus-search]").forEach(b=>b.onclick=()=>$("#search-input").focus());
const clock=document.querySelector(".clock");clock.className="time-card";document.querySelector(".avatar")?.remove();clock.insertAdjacentHTML("afterend",'<section class="quote-widget"><span>“</span><p id="quote-text">每一天，都是新的开始。</p></section>');
function updateClock(){const now=new Date();$("#clock-time").textContent=now.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});$("#clock-date").textContent=now.toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"})}updateClock();setInterval(updateClock,1000);
async function loadQuote(){const url=state.data?.site?.quoteApi;if(!url)return;try{const u=new URL(url);if(!["http:","https:"].includes(u.protocol))return;const r=await fetch(u.href,{headers:{accept:"application/json"}});if(!r.ok)throw 0;const d=await r.json();const value=d.hitokoto||d.text||d.content||d.data?.content;if(typeof value==="string"&&value.trim())$("#quote-text").textContent=value.trim().slice(0,80)}catch{}}
const saved=localStorage.getItem("okpnavi-theme");if(saved)document.documentElement.dataset.theme=saved;
$("#theme-toggle").onclick=()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;localStorage.setItem("okpnavi-theme",next)};
loadData();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/icon-cache-sw.js").catch(()=>{}));
