import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,x)=>fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n');
const index=read('public/data/article-index.json').filter(x=>!x.id.startsWith('legal-ai-20261218-'));
const assets=read('public/data/article-assets.json').filter(x=>!x.path.startsWith('/article-images/legal-ai-20261218-'));
const rules=read('src/data/articleReadingRules.json');
function dimensions(b){
 if(b[0]===255&&b[1]===216){let i=2;while(i+9<b.length){if(b[i++]!==255)continue;let m=b[i++];while(m===255)m=b[i++];if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m))return [b.readUInt16BE(i+5),b.readUInt16BE(i+3)];i+=b.readUInt16BE(i);}}
 if(b.toString('ascii',0,4)==='RIFF'){const t=b.toString('ascii',12,16);if(t==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(t==='VP8 ')return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];if(t==='VP8L'){const n=b.readUInt32LE(21);return [(n&16383)+1,((n>>>14)&16383)+1];}}
 throw Error('Unsupported image');
}
for(let i=1;i<=12;i++){
 const n=String(i).padStart(2,'0'),id='legal-ai-20261218-'+n, path='/columns/articles/'+String(i+21).padStart(6,'0'),ext=i<=10?'jpeg':'webp';
 const raw=fs.readFileSync('public/stt-press-20261218/stt/'+n+'.html','utf8');
 const title=raw.match(/<h1>(.*?)<\/h1>/s)[1],subtitle=raw.match(/<\/h1>\s*<h2>(.*?)<\/h2>/s)[1];
 const start=raw.indexOf('<h2>摘要</h2>');assert.ok(start>0);
 let html=raw.slice(start,raw.lastIndexOf('</main>'));assert.ok(html.length>500);
 assert.ok(!/<(?:script|iframe|object|embed|meta|title|main|h1)\b/i.test(html));
 assert.ok(!/\son\w+\s*=|javascript:/i.test(html));
 const toc=[];html=html.replace(/<h2>(.*?)<\/h2>/gs,(_,t)=>{const key=id+'-section-'+(toc.length+1);toc.push({id:key,title:t,level:2});return '<h2 id="'+key+'">'+t+'</h2>';});
 const excerpt=html.match(/<\/h2>\s*<p>(.*?)<\/p>/s)[1].replace(/<[^>]+>/g,'');
 const b=fs.readFileSync('public/stt-press-20261218/images/'+n+'.'+ext),[width,height]=dimensions(b);
 const src='/article-images/'+id+'.'+ext;fs.mkdirSync('public/article-images',{recursive:true});fs.writeFileSync('public'+src,b);
 const entry={id,title,author:'莊鈞翔博士',date:'2026/12/18',category:'法律',series:'legal',excerpt,sourceUrl:'https://stt-003.vercel.app'+path,sourcePublisher:'STT Governance｜策略智庫智慧治理',sourceRelation:'stt',path,cover:{src,width,height,alt:title},collectedAt:'2026-12-18',textHash:hash(html.replace(/<[^>]+>/g,'')),sourceHtmlHash:hash(raw),bodyImageCount:0};
 assert.ok(!index.some(x=>x.path===path||x.id===id));index.push(entry);assets.push({path:src,sha256:hash(b),bytes:b.length,width,height,sourceUrl:'https://stt-003.vercel.app/stt-press-20261218/images/'+n+'.'+ext});
 rules[id]={sourceSha256:hash(html),sourceLength:html.length,resultSha256:hash(html),edits:[],removedTocIds:[],intro:{title,subtitles:[subtitle],subjects:[],editorialNotes:[]}};
 write('public/data/articles/'+id+'.json',{...entry,html,css:'',toc});
}
write('public/data/article-index.json',index);write('public/data/article-assets.json',assets);write('src/data/articleReadingRules.json',rules);
