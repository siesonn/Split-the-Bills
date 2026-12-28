// Makes the picture people see when they share an article: its own drawing and title, 1200 by 630.
// Run it after adding an article or changing a title or drawing: node share-pictures.mjs, then node build.mjs.
// build.mjs stops with a reminder if a picture is missing or out of date. Needs Playwright and Chrome (paths below are this machine's).
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {createRequire} from 'node:module';import {fileURLToPath,pathToFileURL} from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.dirname(HERE),OUT=path.join(HERE,'src/share');
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'/opt/node-tools/node_modules/playwright');
const key=a=>[a.title,a.picture,a.panel].join(' | ');
const ARTICLES=new Function(fs.readFileSync(path.join(ROOT,'articles/articles.js'),'utf8')+';return ARTICLES')();
const file=p=>pathToFileURL(path.join(ROOT,p)).href,esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const html=a=>`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${file('design-system/pink-kitchen/project/components/bundle.css')}"><style>
@font-face{font-family:"Spicy Rice";src:url(${file('design-system/pink-kitchen/project/fonts/SpicyRice-Regular.ttf')})}
:root{--pink:#FFC4EB;--blush:#FFE4FA;--blackberry:#502F4C}
body{margin:0;width:1200px;height:630px;overflow:hidden}
.all{box-sizing:border-box;width:1200px;height:630px;display:grid;grid-template-columns:1fr 540px}
.words{padding:56px 36px 56px 64px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
.words img{height:78px;display:block}
h1{margin:0;font:400 78px/1.06 "Spicy Rice",serif;color:#502F4C;text-wrap:balance}
.pic{display:grid;place-items:center;background:${a.panel==='olive'?'#ABC798':'#FFE4FA'}}.pic img{width:500px}
</style><div class="all stb-wallpaper"><div class="words"><img class="stb-wallpaper__quiet" src="${file('logo/final/logo-one-line.svg')}" alt=""><h1 class="stb-wallpaper__quiet">${esc(a.title)}</h1></div><div class="pic"><img src="${file(`articles/pictures/${a.picture}.svg`)}" alt=""></div></div>`;
fs.mkdirSync(OUT,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'}),tab=await browser.newPage({viewport:{width:1200,height:630}});
const temp=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'share-')),'a.html'),made={};
for(const a of ARTICLES){fs.writeFileSync(temp,html(a));await tab.goto(pathToFileURL(temp).href);await tab.evaluate(()=>document.fonts.ready);
 // Long titles get smaller until they fit.
 const fits=await tab.evaluate(()=>{const h=document.querySelector('h1'),w=document.querySelector('.words');let s=78;while(s>44&&(h.offsetHeight>400||w.scrollWidth>w.clientWidth))h.style.fontSize=--s+'px';return h.offsetHeight<=400&&[...document.images].every(i=>i.naturalWidth)});
 if(!fits)throw new Error('Title too long or picture missing: '+a.slug);
 await tab.screenshot({path:path.join(OUT,a.slug+'.png')});made[a.slug]=key(a)}
await browser.close();fs.writeFileSync(path.join(OUT,'made.json'),JSON.stringify(made,null,1)+'\n');
console.log(Object.keys(made).length,'share pictures');
