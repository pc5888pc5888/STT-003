import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const base=process.env.STT_BASE_URL || 'https://stt-003.vercel.app';
const sizes=[[1920,1080],[1440,900],[1280,800],[768,1024],[390,844],[360,800]];
const browser=await chromium.launch();
const paths=new Set(['/','/en','/ja','/ko','/research','/books','/columns','/insights','/humanistic-interview/']);
const source=await fs.readFile('src/App.tsx','utf8');
for(const m of source.matchAll(/path="([^"]+)"/g)) if(m[1].startsWith('/')&&!/[:*]/.test(m[1])) paths.add(m[1]);
try {const res=await fetch(base+'/sitemap.xml'); if(res.ok) for(const m of (await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)){const u=new URL(m[1]);if(u.origin===new URL(base).origin) paths.add(u.pathname);}} catch(e){console.error('Sitemap discovery:',e.message);}
await fs.mkdir('cis-audit/screenshots',{recursive:true});
const results=[];
for(const path of paths) for(const [width,height] of sizes){
 const page=await browser.newPage({viewport:{width,height}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 try{
 const response=await page.goto(new URL(path,base).href,{waitUntil:'domcontentloaded',timeout:45000});
 await page.evaluate(()=>document.fonts.ready); 
 const findings=await page.evaluate(()=>({title:document.title,overflow:document.documentElement.scrollWidth>innerWidth+2,logos:[...document.querySelectorAll('header img,footer img')].map(i=>({src:i.currentSrc,loaded:i.complete&&i.naturalWidth>0,ratio:i.naturalWidth/i.naturalHeight,displayRatio:i.clientWidth/i.clientHeight,fit:getComputedStyle(i).objectFit,filter:getComputedStyle(i).filter})),broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)}));
 const file=path.replace(/[^a-zA-Z0-9_-]/g,'_')+'-'+width+'.png';
 await page.screenshot({path:'cis-audit/screenshots/'+file,fullPage:false});
 results.push({path,width,height,status:response?.status(),finalUrl:page.url(),...findings,errors,screenshot:file});
 }catch(e){results.push({path,width,height,error:e.message});}finally{await page.close();}
 await fs.writeFile('cis-audit/results.json',JSON.stringify(results,null,2));
}
await browser.close();
console.log('Audited '+results.length+' page/viewport combinations; manual screenshot review required.');
if(results.some(r=>r.error||r.status>=400||r.overflow||r.errors?.length||r.broken?.length||r.logos?.some(l=>!l.loaded)))process.exitCode=1;
