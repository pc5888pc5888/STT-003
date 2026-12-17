import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const base='http://127.0.0.1:4173';
for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,1000));}
const browser=await chromium.launch();
await fs.mkdir('cis-targeted',{recursive:true});
const results=[];
const sitemap=await (await fetch(base+'/sitemap.xml')).text();
const routes=[...new Set(['/','/about','/columns/news','/insights','/research','/books','/columns/legal','/en','/ja','/ko','/en/about','/ja/about','/ko/about',...Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]).pathname)])];
for(const route of routes)for(const [width,height] of [[1440,900],[390,844],[1920,1080],[1280,800],[768,1024],[360,800]]){
const page=await browser.newPage({viewport:{width,height}});
try{
const res=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:30000});
await page.locator('#root').waitFor();
await page.waitForTimeout(500); await page.evaluate(async()=>{for(const i of document.querySelectorAll('img[src*="/identity/"]')){i.loading='eager';try{await i.decode()}catch{}}});
const info=await page.evaluate(()=>{const header=document.querySelector('.stt-g0-header');const img=header?.querySelector('.stt-g0-brand img');const h=header?.getBoundingClientRect(),b=img?.getBoundingClientRect();return {title:document.title,headerClipped:!!(h&&b&&(b.top<h.top-1||b.bottom>h.bottom+1)),overflow:document.documentElement.scrollWidth>innerWidth+2,identity:[...document.querySelectorAll('img[src*="/identity/"]')].map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0}))};});
const file=route.replace(/[^a-z0-9]/gi,'_')+'-'+width+'.jpg';
await page.screenshot({path:'cis-targeted/'+file,type:'jpeg',quality:70});
await page.locator('#site-footer').scrollIntoViewIfNeeded().catch(()=>{}); await page.screenshot({path:'cis-targeted/footer-'+file,type:'jpeg',quality:65}); results.push({route,width,status:res?.status(),...info});
}catch(e){results.push({route,width,error:e.message});}finally{await page.close();}
}
await browser.close();
await fs.writeFile('cis-targeted/report.json',JSON.stringify(results,null,2));
for(const r of results)console.log(JSON.stringify(r));
if(results.some(r=>r.error||r.status>=400||r.headerClipped||r.overflow||r.identity?.some(i=>!i.loaded)))process.exitCode=1;
