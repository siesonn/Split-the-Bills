// Puts the whole site together from the project's finished pieces. Run: node build.mjs
// preview/ is the private version to try. live/ is what goes on the web address, and only when the owner says so.
// The quiz, calculator, map and articles stay in their own folders. Change them there, then run this again.
import {REASONS,withReasons,reasonsPrivacy} from './src/reasons.mjs';
import {payCheer} from './src/pay-cheer.mjs';
import {calculatorFits} from './src/calculator-fits.mjs';
import {billieHome,billieOnOlive,billieReceipt,billieLost} from './src/billie.mjs';
import {opener} from './src/quiz-opener.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.dirname(HERE);
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const SITE='https://splitthebills.org',EMAIL='hello@splitthebills.org',NAME='Split the Bills';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
// Replaces text that must be there exactly once, so a change in a piece can't slip past unnoticed.
const swap=(s,from,to,times=1)=>{const n=typeof from==='string'?s.split(from).length-1:[...s.matchAll(new RegExp(from,from.flags.includes('g')?from.flags:from.flags+'g'))].length;
 if(n!==times)throw new Error(`Expected ${times} of ${String(from).slice(0,90)}, found ${n}`);
 return typeof from==='string'?s.split(from).join(typeof to==='function'?to():to):s.replace(from,to)};

const {ARTICLES,FEATURED}=new Function(read('articles/articles.js')+';return{ARTICLES,FEATURED}')();
const {STATES,COAST}=new Function(read('singles-map/states.js')+';return {STATES,COAST}')();
if(ARTICLES.some(a=>a.placeholder))throw new Error('An article is still a placeholder');

// The calculator's own example numbers, so the homepage always matches it.
const BILLS=new Function(read('calculator/index.html').match(/const BILLS=\[[\s\S]*?\];/)[0]+'return BILLS')();
const month=b=>b.v*b.per/12,extra=Math.round(BILLS.reduce((t,b)=>t+month(b)*b.share,0)),bills=Math.round(BILLS.reduce((t,b)=>t+month(b),0));
const usd=n=>'$'+n.toLocaleString('en-US');

const PAGES=[['quiz','Quiz'],['singles-tax','Singles tax'],['map','Map'],['articles','Articles']];
function build(live){
 // The shorter pages and the menu that stays on screen, approved 2026-12-24. Set to !live to try the next change in the private version only.
 const short=true;
 // Fixes for small and sideways phones, plus a main heading for the quiz cards, approved 2026-12-25.
 const phones=true;
 // The bio, and Cloudflare's visitor counts with the privacy wording that goes with them, approved 2026-12-25. The two parts of the counts must stay together.
 const soon=true;
 // The quiz's opening card, approved 2026-12-25. See src/quiz-opener.mjs.
 const opening=true;
 // The labeled article at the top of the list (FEATURED in articles/articles.js), approved 2026-12-25.
 const feature=true;
 // Reactions at the end of each article, approved 2026-12-25. The privacy wording and the saving code (src/reactions/) switch on and off with them.
 const react=true;
 // The cheer for above-average pay in the calculator, and no comment for the same or less (src/pay-cheer.mjs), approved 2026-12-25.
 const cheer=true;
 // Changes from the reader review, approved 2026-12-26: two equal ways in on the homepage (src/home-doors.html),
 // the calculator's optional boxes (src/calculator-fits.mjs), and quiz cards that show just the joke until there are enough answers.
 const depth=true; // outlines and crisp shadows (src/depth.css)
 const billie=true; // Billie says hello (src/billie.mjs)
 const readers=true;
 const reasons=true; // answers shown on the tell-us-why page with "Same here" (src/reasons.mjs), approved 2026-12-26
 const reactions=a=>['felt',...(a.gentle?[]:['laugh']),'needed','friend'];
 const REACT={felt:['🙋‍♀️','Felt that'],laugh:['😂','Made me laugh'],needed:['❤️','I needed this'],friend:['💌','Sending this to a friend']};
 const reactBox=a=>!react?'':`<section class="react" id="react" data-article="${a.slug}" aria-labelledby="react-title" hidden><h2 id="react-title">Did this one land?</h2><p>Tap any that fit. Everyone sees the totals, but nobody sees who tapped.</p><div class="react__row">${reactions(a).map(k=>`<button class="stb-button stb-button--outline stb-button--small" type="button" data-r="${k}" aria-pressed="false"><span aria-hidden="true">${REACT[k][0]}</span>${REACT[k][1]} </button>`).join('')}</div><p class="react__say" id="react-say" role="status"></p>${live?'':'<p class="react__draft">Only in this private version: your taps aren’t saved, so you only see your own.</p>'}</section>`;
 // The sources sit behind one line that opens with a tap, under the reactions.
 const sourcesCss='.read .sources{border-top:0;padding-top:0;margin-top:var(--space-4)}.sources .fold{margin-top:0}.sources .fold>summary h2{margin:0;font-size:26px}.sources .fold ul{margin:var(--space-2) 0 var(--space-3)}\n';
 const reactCss='.react{padding:var(--space-4);border:2px solid var(--blackberry);border-radius:var(--radius-card)}.read .react{margin-top:2.4em}.read .react h2{margin:0;font-size:26px}.react>p{margin-top:4px;font-size:17px;line-height:1.5}.react__row{display:flex;flex-wrap:wrap;gap:var(--space-2);margin-top:var(--space-3)}.react__row span{margin-right:8px}.react__row b{margin-left:10px;padding:0 9px;border-radius:12px;background:var(--blush);color:var(--blackberry);font-weight:400}.react__say{min-height:1.5em}.react .react__draft{border-top:2px dashed var(--blackberry);padding-top:var(--space-2);margin-top:var(--space-2)}@media(max-width:480px){.react{padding:var(--space-3)}.react__row{display:grid}.react__row .stb-button{display:flex;align-items:center;justify-content:flex-start;padding:6px 12px 6px 36px;text-align:left}.react__row span,.react__row b{flex:none}.react__row b{margin-left:auto}}\n';
 const reactScript=!react?'':`<script>\n${live?"const sendReaction=async a=>{const r=await fetch('/api/reaction',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(a),keepalive:true});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error);return(await r.json()).totals},getTotals=async a=>{const r=await fetch('/api/reaction?article='+a);return r.ok?(await r.json()).totals:null};":'const sendReaction=async()=>{},getTotals=async()=>null;'}\n${read('site/src/reactions/page.js')}</script>\n`;
 const fold=(title,body,{note='',row=false,id=''}={})=>`<details class="fold${row?' row':''}"><summary><div><h2${id?` id="${id}"`:''}>${title}</h2>${note?`<p>${note}</p>`:''}</div></summary>\n${body}\n</details>`;
 const out=path.join(HERE,live?'live/public':'preview');
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 const url=p=>live?(p==='home'?'/':'/'+p):(p==='home'?'index':p)+'.html';
 const asset=live?s=>s.replace(/((?:src|href)=")(?!https?:|mailto:|#|\/)([^"]+\.(?:svg|css|js|png)")/g,'$1/$2'):s=>s;
 const header=(here,startLink)=>`<a class="skip" href="#main">Skip to the page</a>
<header class="stb-header">
 <div class="stb-logo"><a href="${url('home')}">${NAME}</a></div>
 <nav class="stb-wallpaper__quiet" aria-label="Main">${PAGES.map(([p,t])=>`<a href="${p===here&&startLink||url(p)}"${p===here?' aria-current="page"':here==='article'&&p==='articles'?' aria-current="true"':''}>${t}</a>`).join('')}</nav>
</header>`;
 // The email_off marks stop the host from rewriting the address and adding a script to do it.
 const email=`<!--email_off--><a href="mailto:${EMAIL}">${EMAIL}</a><!--/email_off-->`;
 const footer=`<footer class="foot-band"><div class="foot-in">
 <div><img src="logo-one-line-on-dark.svg" alt="${NAME}" width="434" height="106"><p>For anyone whose bills all come addressed to the same person.</p><p>Questions, fixes or a better joke: ${email}</p></div>
 <nav aria-label="Footer"><ul>${[['home','Home'],...PAGES,['tell-us-why','Tell us why'],['contact','Contact us'],['privacy','Privacy']].map(([p,t])=>`<li><a href="${url(p)}">${t}</a></li>`).join('')}</ul></nav>
</div></footer>`;
 const head=(p,title,about)=>{const full=p==='home'?`${NAME}: ${title}`:`${title} | ${NAME}`;
  return`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(!live&&p==='home'?NAME:full)}</title>
${!live&&p==='home'?'<meta name="claude:search" content="The whole Split the Bills website to try in private: a homepage that leads to a dating swipe quiz, a singles tax calculator, a map of single women by state, researched articles, a page inviting readers to say why they’re single, a contact page and a privacy page. For single women running a life on one income. Pink 1950s kitchen look with illustrated housewives and long paper bills.">\n':''}<meta name="description" content="${esc(about)}">
${live?p==='404'?'<meta name="robots" content="noindex">\n':`<link rel="canonical" href="${SITE}${url(p)}">
<meta property="og:type" content="${p in articleBySlug?'article':'website'}"><meta property="og:site_name" content="${NAME}"><meta property="og:title" content="${esc(p==='home'?title:full)}"><meta property="og:description" content="${esc(about)}"><meta property="og:url" content="${SITE}${url(p)}"><meta property="og:image" content="${SITE}/${p in articleBySlug?`share/${p}.png`:'share.png'}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${p in articleBySlug?esc(title):'Split the Bills. Forget dinner. Who’s splitting the rent?'}"><meta name="twitter:card" content="summary_large_image">
`:''}<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="app-icon-180.png">
<link rel="stylesheet" href="system.css"><link rel="stylesheet" href="site.css">
`};
 const write=(p,html)=>{if(/\{[a-z-]+\}/.test(html.replace(/<(style|script)[\s\S]*?<\/\1>/g,'')))throw new Error('Unfilled slot in '+p);
  fs.writeFileSync(path.join(out,(p==='home'?'index':p)+'.html'),asset(html))};
 const LOGO='<script src="system.js"></script>\n<script src="sounds.js"></script>\n<script>SplitTheBills.logo(document.querySelector(\'.stb-logo\'));</script>\n'+(short?`<script>\n${read('site/src/sticky.js')}</script>\n`:'');
 // A page written for the site: its style, then its body.
 const page=(p,title,about,src,{here=p,script=''}={})=>{const[,style,body]=src.match(/^\s*(<style>[\s\S]*?<\/style>)([\s\S]*)$/);
  write(p,head(p,title,about)+style+`\n</head>\n<body><div class="stb stb-wallpaper"><div class="wrap">\n${header(here)}\n${body.trim()}\n</div></div>\n${footer}\n${LOGO}${script}</body></html>\n`)};
 // A finished piece: same page, with the site's menu, footer, title and shared fonts.
 const piece=(p,title,about,file,change,startLink)=>{let s=read(file);
  s=swap(s,/^[\s\S]*?<link rel="stylesheet" href="system\.css">\n/,()=>head(p,title,about));
  s=swap(s,/@font-face\{[^}]*\}\n/g,'',2);s=swap(s,/:root\{[^}]*\}\n/,'');
  s=swap(s,/<header class="stb-header">[\s\S]*?<\/header>/,()=>header(p,startLink));s=swap(s,'<main>','<main id="main">');
  s=swap(s,/<\/div><\/div>\s*<script src="system\.js">/,()=>`</div></div>\n${footer}\n<script src="system.js"></script>\n<script src="sounds.js">`);
  if(short)s=swap(s,'</body>',()=>`<script>\n${read('site/src/sticky.js')}</script>\n</body>`);
  s=change(s);
  if(live)s=s.replace(/<script type="module">const h=self\.claude[\s\S]*?<\/script>\n?/,'');
  write(p,s)};

 // Homepage
 const slots=s=>s.replace(/\{(tell-us-why|contact|home|quiz|singles-tax|map|articles|privacy)\}/g,(m,p)=>url(p));
 const minutes=a=>Math.max(1,Math.round((a.body+a.short.join(' ')).split(/\s+/).length/220));
 const meta=a=>`<div class="meta"><span>${esc(a.topic)}</span><span>${minutes(a)} min read</span></div>`;
 const pic=a=>`<div class="pic ${a.panel}"><img src="${a.picture}.svg" alt="" width="320" height="240"></div>`;
 const homeCard=a=>`<article class="stb-card card">${pic(a)}<div class="card__words">${meta(a)}<h3><a href="${url(a.slug)}">${esc(a.title)}</a></h3></div></article>`;
 // The newest article from each topic, so the homepage shows the range.
 const homeArticles=ARTICLES.filter((a,i)=>ARTICLES.findIndex(x=>x.topic===a.topic)===i).slice(0,3);
 page('home','for single women with all of the bills','Jokes about dating, and real numbers on what it costs to run a whole life on one paycheck. A swipe quiz, a singles tax calculator, a map and straight-talking articles.',
  slots((h=>billie?billieHome(h,swap):h)(read('site/src/home-doors.html')).replace(/\{article:([a-z-]+)\}/g,(m,a)=>{if(!articleBySlug[a])throw new Error('No article called '+a);return url(a)})).replace('{article-cards}',()=>homeArticles.map(homeCard).join('')).replace('{tax-year}',usd(extra*12)).replace('{tax-share}',usd(bills-extra)).replace('{tax-extra}',usd(extra)));
 const withCounts=s=>!soon?s:swap(swap(swap(s,' </ul></div>',' <li>We count visits, but we can’t tell who’s visiting.</li>\n </ul></div>'),' <h2>What our host sees</h2>',()=>read('site/src/visit-counts.html')+'\n <h2>What our host sees</h2>'),'Last updated December 24, 2026.','Last updated December 25, 2026.');
 const withReactions=s=>!react?s:swap(swap(s,'Quiz answers are added to a running total. We can’t tell which ones were yours.','Quiz answers and article reactions are added to running totals. We can’t tell which ones were yours.'),' <h2>The sounds</h2>',()=>read('site/src/reactions/privacy.html')+'\n <h2>The sounds</h2>');
 // The short version and the date stay in view. Everything else opens with a tap.
 const foldPrivacy=s=>!short?s:swap(swap(s,/ <h2(?: id="(\w+)")?>(.*)<\/h2>\n((?: <p>.*<\/p>\n)+)/g,(m,id,title,body)=>{
  const stay=[...body.matchAll(/ <p>(?:If we ever change|Last updated).*\n/g)].map(x=>x[0]).join('');
  return fold(title,`<div class="part">${stay?body.replace(stay,''):body}</div>`,{row:true,id})+'\n'+stay},(soon?10:9)+(react?1:0)),'</style>','.read .fold>summary h2{margin:0;font-size:26px}.read>.fold{margin-top:0}.read>.short+.fold{margin-top:var(--space-4);border-top:0}.part>*+*{margin-top:1em}.read>.fold+p{padding-top:1em;border-top:2px dashed var(--blackberry)}\n</style>');
 page('privacy','Privacy and small print',soon?'What this site keeps about you, in plain English: no accounts, no ads, a visit count that doesn’t know who you are, and your bills never leave your browser.':'What this site keeps about you, in plain English: no accounts, no ads, no trackers, and your bills never leave your browser.',foldPrivacy((s=>reasons?reasonsPrivacy(s,swap):s)(withReactions(withCounts(read('site/src/privacy.html'))))).replace('{email}',email),{script:short?`<script>
{
// A link to one part of this page opens that part.
const open=()=>{const d=document.getElementById(location.hash.slice(1))?.closest('details');if(d){d.open=true;d.scrollIntoView()}};
addEventListener('hashchange',open);open();
}
</script>
`:''});
 // The two forms. In the private version nothing is sent or saved.
 const bio=!soon?'':`  <section class="stb-card pad" aria-labelledby="who"><h2 class="h2" id="who">Who’s behind this?</h2>
   <p>Split the Bills is made by one person who did the math and had some notes. No name, no dating advice, just the real cost of being single, with jokes.</p></section>\n`;
 const shorter={'tell-us-why':s=>{if(!short)return s;
   const part=(a,z)=>{const m=s.match(new RegExp(a+'[\\s\\S]*?'+z));if(!m)throw new Error('Missing '+a);return m[0]};
   const steps=part('<ol>','</ol>'),honest=part('<p>Maybe\\.','</p>');
   s=swap(s,/ <div class="side">[\s\S]*?<\/section>\n <\/div>\n/,()=>` <div class="side"><div class="stb-card pad folds">${fold('What happens next',steps,{row:true})}${fold('Could someone figure out it’s you?',honest,{row:true})}</div></div>\n`);
   s=swap(s,'We don’t ask for your name or email.</p>','We don’t ask for your name or email, but someone who knows you well might still recognize your answer. <a href="{privacy}#answers">What we do with your answer</a></p>');
   return s},
  contact:s=>!short?s:swap(s,/ <div class="side">[\s\S]*?<\/section>\n <\/div>\n/,()=>` <div class="side">
${bio}  <section class="stb-card pad olive" aria-labelledby="mail"><h2 class="h2" id="mail">Rather send an email?</h2>
   <p>Write to {email}. That works too.</p><p>Here to <a href="{tell-us-why}">tell us why you’re single</a>? That has its own page.</p></section>
 </div>\n`)};
 const formPage=(p,title,about,script,api,stand)=>{
  const send=live?`const send=async a=>{const r=await fetch('${api}',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(a)}),d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error);return d.code};`:"const send=async()=>'TEST-CODE';";
  const keep=live?'':read('calculator/index.html').match(/<script type="module">const h=self\.claude[\s\S]*?<\/script>\n?/)[0];
  const style=read('site/src/tell-us-why.html').match(/<style>[\s\S]*?<\/style>/)[0];
  page(p,title,about,slots(shorter[p]((s=>reasons&&p==='tell-us-why'?withReasons(s,swap,live):s)(read(`site/src/${p}.html`)))).replace('{form-style}',()=>style).replace('{email}',email).replace('{draft}',live?'':`<p class="draft">Only in this private version: nothing you type here is sent or saved${stand}.</p>`),
   {script:`<script>\n${send}\n${read('site/src/answers/'+script)}</script>\n${reasons&&p==='tell-us-why'?reactScript:''}${keep}`})};
 formPage('tell-us-why','Why are you single?','Everybody else has a theory. Tell us in a couple of sentences why you’re single, or why you’re staying that way.','page.js','/api/answer',', and the code at the end is a stand-in');
 formPage('contact','Say hello','Got a question, a correction or an article idea? Tell us. A real person reads every message.','contact.js','/api/message','');
 page('404','This page ghosted you','That page isn’t here.',slots((h=>billie?billieLost(h,swap):h)(read('site/src/404.html'))));

 // Quiz
 piece('quiz','Dating swipe quiz','Thirteen cards. Swipe right if it happened to you, left if it didn’t, and find out whether dating owes you dinner.','quiz/index.html',s=>{
  s=swap(s,'../calculator/index.html',url('singles-tax'));
  s=swap(s,'\n </div>\n</section>\n</main>',()=>`\n  <div class="stb-card pad"><h2 class="h2">So, why are you single?</h2><p>Everybody else has a theory. Give us the real answer in a couple of sentences.</p><div><a class="stb-button stb-button--outline" href="${url('tell-us-why')}">Tell us why</a></div></div>\n </div>\n</section>\n</main>`);
  if(short)s=swap(s,/<div class="stb-card pad"><h2 class="h2">Card by card<\/h2>(<ul class="list" id="list"><\/ul>)<\/div>/,(m,list)=>fold('Card by card',`<div class="stb-card pad">${list}</div>`,{note:'All 13 of your answers'}));
  if(phones)s=swap(s,'<section id="quiz-view" hidden aria-label="Quiz">\n',m=>'<section id="quiz-view" hidden aria-label="Quiz">\n <h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Dating swipe quiz</h1>\n');
  if(opening)s=opener(s,swap);
  if(readers){
   // With too few answers to compare, a card shows just its joke, and the crowd is mentioned once, on the result page.
   s=swap(s,/ if\(p===null\)\{said=[\s\S]*?,quip\)\}\n/,()=>` if(p===null){said='You said “'+label(a)+'.”';quip.className='alone';$('reveal').replaceChildren(el('p','',said),quip)}\n`);
   s=swap(s,'You got here early, so there’s no crowd to compare you with yet. Come back later and see where you landed.',"There aren’t enough answers to compare you with yet, and we won’t make up a number. Once '+ENOUGH+' people have answered each card, this is where you’ll see how you match up.");
   s=swap(s,'</style></head>',()=>'.reveal .alone{font:400 34px/1.15 var(--font-display);text-wrap:balance}\n</style></head>')}
  // The private version opens the way visitors see it now, before there are enough answers.
  if(!live)return readers?swap(s,",mode='sample',busy=false",",mode='early',busy=false"):s;
  // The live quiz has no made-up numbers in it at all, not even hidden ones.
  s=swap(s,/<aside class="draft"[\s\S]*?<\/aside>\n/,'');
  s=swap(s,/^\.(draft|draft div)\{.*\}\n/gm,'',2);
  s=swap(s,/,sample:\d+/g,'',13);
  s=swap(s,/\/\/ sample = .*\n/,'');
  s=swap(s,/const LIVE=false;.*\n/,'');
  s=swap(s,"LIVE?totals?.[c.id]??null:mode==='off'?null:mode==='early'?{yes:7,no:5}:{yes:c.sample*10,no:1000-c.sample*10}",'totals?.[c.id]??null');
  s=swap(s,/const sampleTag=.*\n/,'');
  s=swap(s,"LIVE?!totals:mode==='off'",'!totals');
  s=swap(s,"if(LIVE)fetch('/api/quiz')","fetch('/api/quiz')");
  s=swap(s,'if(!LIVE)return;','');
  s=swap(s,";$('hint').replaceChildren(sampleTag())",'');
  s=swap(s,/\n  \$\('crowd'\)\.append\(el\('div','',sampleTag\(true\)\)\)/,'');
  s=swap(s,/^ for\(const b of \$\('modes'\).*\n/m,'');
  s=swap(s,/^\$\('modes'\)\.addEventListener.*\n/m,'');
  s=swap(s,",mode='sample',busy=false",',busy=false');
  s=swap(s,/\/\/ Keeps a quiz in progress[\s\S]*?\n\}\n<\/script>/,'load();draw();\n}\n</script>');
  s=swap(s,/^\.tag\{.*\}\n/m,'');
  return s},'#start');

 // Calculator and map
 // Where to go next, at the end of the calculator and the map.
 const next=(title,text,p,label)=>s=>swap(s,/\s*<\/main>/,()=>`\n<section class="stb-card pad" aria-labelledby="next-title"><h2 id="next-title">${title}</h2><p class="stb-lead" style="margin:12px 0 16px">${text}</p><a class="stb-button" href="${url(p)}">${label}</a></section>\n</main>`);
 const toQuiz=next('That was the bills. Now the dating.','Thirteen cards on what dating has put you through. Find out who owes whom.','quiz','Take the quiz'),toTax=next('All those women, all those whole bills','Put in yours and see what it costs you to have nobody to split them with.','singles-tax','Work out my singles tax');
 piece('singles-tax','Singles tax calculator','See what you pay each year because there’s nobody to split the bills with. Free, private and only a little depressing.','calculator/index.html',p=>{let s=toQuiz(p);if(cheer)s=payCheer(s,swap);if(readers)s=calculatorFits(s,swap);if(billie)s=billieReceipt(s,swap);if(!short)return s;
  // The bills and the answer come first. The extras open with a tap, and the math and sources stay where they are.
  s=swap(s,/<section class="stb-card pad" aria-labelledby="dream-title">\s*<h2 id="dream-title">(.*?)<\/h2>([\s\S]*?)<\/section>/,(m,t,body)=>`<section aria-labelledby="dream-title">${fold(t,`<div class="stb-card pad">${body}</div>`,{id:'dream-title',note:'See what it would buy you.'})}</section>`);
  s=swap(s,/<section aria-labelledby="woman-title">[\s\S]*?<section class="close"[\s\S]*?<\/section>/,m=>{const t='<h2 id="woman-title">And that’s before the cost of being a woman</h2>';
   return`<section class="extra" aria-labelledby="woman-title">${fold('And that’s before the cost of being a woman',`<div>${swap(swap(m,t,''),' aria-labelledby="woman-title"','')}</div>`,{id:'woman-title',note:'Your paycheck, your haircut, your upkeep and one long receipt.'})}</section>`});
  return swap(s,'</style>','section>.fold{margin-top:0}.extra{margin-top:var(--space-4)}.extra .fold section:first-child{margin-top:var(--space-4)}\n</style>')});
 piece('map','Map of single women in the US','About 60 million women in the US are single. Pick your age and your state to see how much company you’ve got.','singles-map/index.html',p=>{const s=toTax(p);return live?swap(s,/^const hot=window\.claude.*\nhot\?\.ready.*\n/m,'start();\n'):s});

 // Articles: one page each, plus the list. Written out as plain pages, so search engines and shared links can read them.
 const src=read('articles/index.html');
 let css=src.match(/<style>([\s\S]*?)<\/style>/)[1];
 css=swap(swap(css,/@font-face\{[^}]*\}\n/g,'',2),/:root\{[^}]*\}\n/,'');
 css=swap(swap(css,/\.jump button\{/,'.jump a{'),/\.jump button:hover/,'.jump a:hover');
 css+='.jump ul{margin:0;padding:0;list-style:none}\n.jump a{box-sizing:border-box}\n';
 const style=`<style>${css}</style>\n`;
 const toArticle=s=>{if(!articleBySlug[s])throw new Error('No article called '+s);return url(s)};
 const inline=t=>t.split(/(\[[^\]]+\]\((?:https?:\/\/|tel:|sms:|#)[^)\s]+\))/).map(p=>{const m=p.match(/^\[(.+)\]\((.+)\)$/);return m?`<a href="${esc(m[2][0]==='#'?toArticle(m[2].slice(1)):m[2])}">${esc(m[1])}</a>`:esc(p).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<i>$1</i>')}).join('');
 const id=t=>t.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const block=b=>{
  if(b.startsWith('## '))return`<h2 id="${id(b.slice(3))}" tabindex="-1">${esc(b.slice(3))}</h2>`;
  if(b.startsWith('# ')){const[n,t='']=b.slice(2).split(' | ');return`<div class="number"><b>${esc(n)}</b><p>${inline(t)}</p></div>`}
  if(b.startsWith('> '))return`<p class="pull">${esc(b.slice(2))}</p>`;
  if(b.startsWith('- '))return`<ul>${b.split('\n').map(l=>`<li>${inline(l.replace(/^- /,''))}</li>`).join('')}</ul>`;
  if(/^\*[^*]+\*$/.test(b))return`<p><i>${inline(b.slice(1,-1))}</i></p>`;
  return`<p>${inline(b.replace(/\n/g,' '))}</p>`};
 const card=(a,big,level,tag='')=>`<article class="stb-card card${big?' card--big':''}" data-topic="${esc(a.topic)}">${pic(a)}<div class="card__words">${tag}${meta(a)}<h${level} class="stb-h2"><a href="${url(a.slug)}">${esc(a.title)}</a></h${level}>${level===2?`<p>${esc(a.summary)}</p>`:''}</div></article>`;
 for(const a of ARTICLES){
  const blocks=a.body.trim().split(/\n\s*\n/).map(b=>b.trim()),heads=blocks.filter(b=>b.startsWith('## ')).map(b=>b.slice(3));
  const rest=a.next?a.next.map(n=>{const x=articleBySlug[n];if(!x)throw new Error('No article called '+n);return x}):ARTICLES.filter(x=>x!==a).sort((x,y)=>(y.topic===a.topic)-(x.topic===a.topic)).slice(0,2);
  page(a.slug,a.title,a.summary,style.replace('</style>',()=>sourcesCss+(react?reactCss:'')+'</style>')+`<main id="main">
<div class="back"><a class="stb-button stb-button--text" href="${url('articles')}">All articles</a></div>
<div class="opener"><div class="intro stb-wallpaper__quiet"><h1 class="stb-headline">${esc(a.title)}</h1><p class="stb-lead">${esc(a.summary)}</p>${meta(a)}</div>${pic(a)}</div>
<div class="stb-card sheet"><nav class="jump" aria-label="In this article"><h2>In this article</h2><ul>${heads.map(h=>`<li><a href="#${id(h)}">${esc(h)}</a></li>`).join('')}</ul></nav>
<article class="read">${a.note?`<p><i>${esc(a.note)}</i></p>
`:''}<section class="short"><h2>The short version</h2><ul>${a.short.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></section>
${blocks.map(block).join('\n')}${reactBox(a)}
<section class="sources">${fold('Sources',`<ul>${a.sources.map(s=>`<li>${inline(s)}</li>`).join('')}</ul>`,{row:true})}</section></article></div>
${a.gentle?'':`<aside class="bill"><img src="white-dress-bill.svg" alt="" loading="lazy" width="380" height="461"><div><div class="intro stb-wallpaper__quiet"><h2 class="stb-h2">Now see what single costs you</h2><p class="stb-lead">Put in your bills and we’ll work out your singles tax. She’s already holding the receipt.</p></div><a class="stb-button" href="${url('singles-tax')}">Work out my singles tax</a></div></aside>
`}<section class="more"><h2 class="stb-h2 lone stb-wallpaper__quiet">Keep reading</h2><div class="cards">${rest.map(x=>card(x,false,3)).join('')}</div></section>
</main>`,{here:'article',script:reactScript})}
 let list=src.match(/<main id="list">([\s\S]*?)<\/main>/)[1];
 const pick=feature&&FEATURED?ARTICLES.find(a=>a.slug===FEATURED.slug):null;
 if(feature&&FEATURED&&!pick)throw new Error('No article called '+FEATURED.slug);
 const ordered=pick?[pick,...ARTICLES.filter(a=>a!==pick)]:ARTICLES;
 const topics=['Everything',...new Set(ARTICLES.map(a=>a.topic))];
 list=swap(list,'<div class="picks" id="picks"></div>',`<div class="picks" id="picks">${topics.map((t,i)=>`<button type="button" class="stb-button stb-button--outline stb-button--small" aria-pressed="${!i}">${esc(t)}</button>`).join('')}</div>`);
 list=swap(list,'<div class="cards" id="cards"></div>',()=>`<div class="cards" id="cards">${ordered.map((a,i)=>card(a,!i,2,a===pick?`<p class="pick-tag" data-until="${FEATURED.until}">${esc(FEATURED.label)}</p>`:'')).join('')}</div>`);
 page('articles','Articles for single women','Why women are single, whether we’re miserable, and when independent is just tired. Real research, straight talk and no sugarcoating.',(pick?style.replace('</style>',()=>'.pick-tag{justify-self:start;padding:4px 14px;border-radius:var(--radius-field);background:var(--raspberry);color:var(--white);font-size:17px;line-height:1.4}\n</style>'):style)+`<main id="main">${list}</main>`,{script:`<script>
{
const $=id=>document.getElementById(id),cards=[...$('cards').children];
${pick?`// The label comes off by itself after its last day.
for(const t of document.querySelectorAll('.pick-tag'))if(new Date()>new Date(t.dataset.until+'T23:59:59'))t.remove();
`:''}$('picks').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 for(const x of $('picks').children)x.setAttribute('aria-pressed',x===b);
 const all=b===$('picks').firstElementChild,some=cards.filter(c=>all||c.dataset.topic===b.textContent);
 for(const c of cards){c.hidden=!some.includes(c);c.classList.toggle('card--big',c===some[0])}
 // On a phone the articles sit below the woman, so bring them up where the change can be seen.
 if($('cards').getBoundingClientRect().top>innerHeight*.6)document.querySelector('.pick').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 $('shown').textContent=\`Showing \${some.length} \${some.length===1?'article':'articles'}\`});
}
</script>
`});

 // Files the pages use
 const copy=(from,to=path.basename(from))=>{const t=path.join(out,to);fs.mkdirSync(path.dirname(t),{recursive:true});fs.copyFileSync(path.join(ROOT,from),t)};
 const DS='design-system/pink-kitchen/';
 copy(DS+'project/components/bundle.css','system.css');copy(DS+'project/components/bundle.js','system.js');copy('site/src/site.css');if(short)fs.appendFileSync(path.join(out,'site.css'),read('site/src/short.css'));if(phones)fs.appendFileSync(path.join(out,'site.css'),read('site/src/small-phones.css'));if(depth)fs.appendFileSync(path.join(out,'site.css'),read('site/src/depth.css'));copy('site/src/sounds.js');
 for(const f of['SpicyRice-Regular.ttf','Sniglet-Regular.ttf'])copy(DS+'project/fonts/'+f,'fonts/'+f);
 for(const f of['green-dress-peek','blackberry-dress-peek','white-dress-peek','white-dress-bill','blackberry-dress-bill'])copy(DS+'svg/'+f+'.svg');
 copy('logo/final/logo-one-line-on-dark.svg');copy('logo/final/favicon.svg');if(billie){copy('logo/final/icon.svg','billie.svg');fs.writeFileSync(path.join(out,'billie-on-olive.svg'),billieOnOlive(read('logo/final/icon.svg')))}copy('logo/final/app-icon-180.png');
 for(const p of new Set(ARTICLES.map(a=>a.picture)))copy(`articles/pictures/${p}.svg`);
 copy('calculator/pay-by-zip.csv');copy('singles-map/states.js');
 const RAMP=['#FFC4EB','#E596CD','#C064A3','#8A4579','#502F4C'],CUTS=[36,39,42,45],whole=d=>d.replace(/\d+\.\d+/g,n=>String(Math.round(n)));
 fs.writeFileSync(path.join(out,'map-small.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 5 1030 595"><g stroke="#FFF" stroke-width="1.5" stroke-linejoin="round">${STATES.map(s=>{const[w,n]=s.by.all;return`<path fill="${RAMP[CUTS.filter(c=>100*n/w>=c).length]}" d="${whole(s.path)}"/>`}).join('')}</g><path d="${whole(COAST)}" fill="none" stroke="#502F4C"/></svg>`);
 if(!live)return;
 if(fs.existsSync(path.join(HERE,'src/share.png')))copy('site/src/share.png');
 // Each article shares with its own picture. share-pictures.mjs makes them.
 const made=JSON.parse(read('site/src/share/made.json'));
 for(const a of ARTICLES){if(made[a.slug]!==[a.title,a.picture,a.panel].join(' | '))throw new Error(`Run "node share-pictures.mjs" first: the share picture for ${a.slug} is missing or out of date`);copy(`site/src/share/${a.slug}.png`,`share/${a.slug}.png`)}
 const all=['home',...PAGES.map(p=>p[0]),...ARTICLES.map(a=>a.slug),'tell-us-why','contact','privacy'];
 fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${all.map(p=>`<url><loc>${SITE}${url(p)}</loc></url>`).join('')}</urlset>\n`);
 fs.writeFileSync(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
 fs.writeFileSync(path.join(out,'_headers'),`/*
  Content-Security-Policy: default-src 'none'; script-src 'self' 'unsafe-inline'${soon?' https://static.cloudflareinsights.com':''}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  Referrer-Policy: same-origin
  X-Content-Type-Options: nosniff
  Strict-Transport-Security: max-age=31536000
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);
 fs.copyFileSync(path.join(ROOT,'quiz/counter/worker.js'),path.join(HERE,'live/quiz.js'));
 fs.copyFileSync(path.join(HERE,'src/answers/worker.js'),path.join(HERE,'live/worker.js'));
 let conf=read('quiz/counter/wrangler.jsonc');
 conf=swap(conf,'"directory": "./site", ','"directory": "./public", "not_found_handling": "404-page", ');
 if(react){fs.writeFileSync(path.join(HERE,'live/reactions.js'),swap(read('site/src/reactions/worker.js'),'{/*articles*/}',()=>JSON.stringify(Object.fromEntries([...(reasons?[['reasons',REASONS.map(r=>r.id)]]:[]),...ARTICLES.map(a=>[a.slug,reactions(a)])]))));conf=swap(conf,'"main": "worker.js"','"main": "reactions.js"')}
 fs.writeFileSync(path.join(HERE,'live/wrangler.jsonc'),conf);
}
const articleBySlug=Object.fromEntries(ARTICLES.map(a=>[a.slug,a]));
build(false);build(true);

// Nothing may lead back to the people behind the site. Checks page text, file names and the data inside pictures.
// "sample" is there to catch the quiz's made-up numbers, so the one approved sentence that uses the word is skipped.
// Words of your own to check for go in PRIVATE_WORDS, separated by |, so they aren't written down here.
const BAD=new RegExp('gmail|workers\\.dev|notion\\.(so|com)|claude\\.ai|sample'+(process.env.PRIVATE_WORDS?'|'+process.env.PRIVATE_WORDS:''),'i');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):path.join(d,e.name));
for(const f of walk(path.join(HERE,'live'))){const raw=fs.readFileSync(f,'latin1');
 const inside=[...raw.matchAll(/[A-Za-z0-9+/=]{200,}/g)].map(m=>Buffer.from(m[0],'base64').toString('latin1')).join('\n');
 const hit=(f+raw).replace(HERE,'').replaceAll('puts out sample grocery budgets','').match(BAD)||inside.match(BAD);
 const ok=/wrangler\.jsonc$/.test(f)&&/workers.?dev/i.test(hit?.[0]||'');
 if(hit&&!ok)throw new Error(`"${hit[0]}" found in ${f}`)}
for(const d of['preview','live/public']){const files=walk(path.join(HERE,d));console.log(d,files.length,'files',Math.round(files.reduce((t,f)=>t+fs.statSync(f).size,0)/1024)+' KB')}
