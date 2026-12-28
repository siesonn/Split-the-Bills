{
// Reactions at the end of an article. What someone tapped is remembered on their own device, so a button stays picked and doesn't count twice.
const box=document.getElementById('react'),article=box.dataset.article,buttons=[...box.querySelectorAll('button')],say=t=>{document.getElementById('react-say').textContent=t};
const read=()=>{try{const d=JSON.parse(localStorage.getItem('reactions'));return d&&typeof d==='object'?d:{}}catch{return{}}};
const keep=list=>{try{const d=read();if(list.length)d[article]=list;else delete d[article];if(Object.keys(d).length)localStorage.setItem('reactions',JSON.stringify(d));else localStorage.removeItem('reactions')}catch{}};
let saved=new Set([read()[article]].flat().filter(k=>typeof k==='string')),timer,busy=false,totals={};
const on=b=>b.getAttribute('aria-pressed')==='true',show=()=>{for(const b of buttons)b.setAttribute('aria-pressed',saved.has(b.dataset.r));count()};
// The totals already include what this person saved earlier. A tap changes the number right away. A button with no taps shows no number.
const count=()=>{for(const b of buttons){const k=b.dataset.r,n=Math.max((totals[k]||0)+on(b)-saved.has(k),on(b)?1:0);let e=b.querySelector('b');if(!n){e?.remove();continue}if(!e)b.append(e=document.createElement('b'));e.textContent=n.toLocaleString('en-US')}};
// Waits a moment after the last tap and sends the taps together, so changing your mind doesn't send twice.
const post=async()=>{if(busy)return;const changes={};for(const b of buttons)if(on(b)!==saved.has(b.dataset.r))changes[b.dataset.r]=on(b);
 if(!Object.keys(changes).length)return say('');
 busy=true;
 try{const now=await sendReaction({article,changes});for(const k in changes){if(!now)totals[k]=Math.max(0,(totals[k]||0)+(changes[k]?1:-1));changes[k]?saved.add(k):saved.delete(k)}if(now)totals=now;count();keep([...saved]);say(Object.values(changes).some(Boolean)?'Got it. Thank you.':'Taken back.')}
 catch(e){show();say(e.message==='slow down'?'That was a lot of taps. Please wait a minute and try again.':'That didn’t save. Please try again in a minute.')}
 busy=false};
for(const b of buttons)b.addEventListener('click',()=>{if(busy)return;b.setAttribute('aria-pressed',!on(b));count();say('');clearTimeout(timer);timer=setTimeout(post,900)});
// Someone who taps and leaves right away still counts.
addEventListener('pagehide',()=>{if(busy||!buttons.some(b=>on(b)!==saved.has(b.dataset.r)))return;clearTimeout(timer);const picked=buttons.filter(on).map(b=>b.dataset.r);post();keep(picked)});
show();box.hidden=false;
getTotals(article).then(t=>{if(!busy&&t){totals=t;count()}}).catch(()=>{}); // without them, the buttons still work
}
