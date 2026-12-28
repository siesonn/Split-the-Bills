// Billie, the bill in the logo, says hello on the homepage and turns up in a few places where she'd have an opinion.
// Her voice: sassy, supportive, tells it like it is, never shaming. The side-eye is for the prices, never for the reader.
// Keep her off the gentle articles, and never let her hint at who runs the site.
const css=`/* Billie and her speech bubble. */
.billie{display:grid;grid-template-columns:auto 1fr;gap:var(--space-3);align-items:center;text-align:left}
.billie>img{display:block;width:72px;height:auto}
.billie .bubble{position:relative;padding:var(--space-3);border:2px solid var(--blackberry);border-radius:var(--radius-card);background:var(--white)}
.billie .bubble::before{content:"";position:absolute;left:-10px;top:50%;width:16px;height:16px;margin-top:-9px;border:2px solid var(--blackberry);border-width:0 0 2px 2px;background:inherit;transform:rotate(45deg)}
.billie .by{margin-top:var(--space-1);font:400 20px/1.2 var(--font-display)}
`;
const note=(text,extra='')=>`<div class="billie"${extra}><img src="billie.svg" alt="" width="230" height="237"><div class="bubble"><p>${text}</p><p class="by">Billie</p></div></div>`;
// Her bow is olive too, so on olive it's pink instead.
export const billieOnOlive=svg=>{const t=svg.replace(/#ABC798/gi,'#FFC4EB');if(t===svg)throw new Error('Billie has no olive bow to recolor');return t};
// On the homepage she gets her own olive panel, as wide as the page, so she stands out from the pink and white.
export const billieHome=(s,swap)=>{
 s=swap(s,'</style>',()=>`/* Billie's panel. */
.hello{display:grid;grid-template-columns:auto 1fr;gap:var(--space-2) var(--space-3);align-items:center;padding:var(--space-4);border-radius:var(--radius-card);background:var(--olive)}
.hello>img{display:block;width:clamp(76px,23vw,92px);height:auto}
.hello h2{font:400 clamp(23px,6.9vw,34px)/1.12 var(--font-display)}
.hello h2 span{display:block}
.hello p{text-wrap:pretty}
.hello .say{grid-column:1/-1;display:grid;gap:var(--space-1);font-size:19px}
.hello summary{display:flex;align-items:center;gap:10px;width:fit-content;min-height:44px;cursor:pointer;list-style:none;text-decoration:underline;text-underline-offset:4px}
.hello summary::-webkit-details-marker{display:none}
.hello summary::after{content:"";width:16px;height:16px;background:linear-gradient(var(--blackberry) 0 0) 50%/100% 3px no-repeat,linear-gradient(var(--blackberry) 0 0) 50%/3px 100% no-repeat}
.hello [open] summary::after{background-size:100% 3px,0 0}
.hello summary:hover{text-decoration-thickness:3px}
.hello summary:focus-visible{outline:3px solid var(--blackberry);outline-offset:3px;border-radius:var(--radius-field)}
@media(min-width:600px){.hello{grid-template-rows:auto 1fr;gap:var(--space-2) var(--space-5);padding:var(--space-4) var(--space-5)}.hello>img{grid-row:1/3;align-self:start;width:150px}.hello h2{align-self:end;font-size:clamp(28px,4.7vw,44px)}.hello .say{grid-column:2;align-self:start;font-size:21px}}
@media(min-width:860px){.hello{grid-column:1/-1;grid-row:2;gap:var(--space-2) 56px;padding-inline:56px}.hello>img{width:180px}.hello h2{font-size:52px}.hello .say{font-size:23px}}
</style>`);
 return swap(s,' <div class="rest">',()=>` <section class="hello" aria-labelledby="billie">
  <img src="billie-on-olive.svg" alt="" width="230" height="237">
  <h2 id="billie">I’m Billie. <span>We’ve met many times before.</span></h2>
  <div class="say">
   <p>I’m sure you remember. I’m a bill. I’ve been split two ways, four ways and once, at a brunch, eleven ways. If you’re paying all of me yourself, I have some thoughts.</p>
   <details><summary>What’s with the look?</summary><p>I’m the same size whether two people pay me or one does. Even I think that’s rude, and I’m the bill. So the look is for the total. If you’ve been handling me on your own, nice work, because I’m a lot. Tap the little me at the top of the page and I’ll blink.</p></details>
  </div>
 </section>
 <div class="rest">`)};
export const billieReceipt=(s,swap)=>{
 s=swap(s,'</style>',css+'</style>');
 s=swap(s,'   <div><button class="stb-button" id="copy-receipt"',()=>'   '+note('I added this up twice because I was hoping I’d gotten it wrong the first time.',' id="r-billie"')+'\n   <div><button class="stb-button" id="copy-receipt"');
 return swap(s,"$('r-total').textContent=usd(total);","$('r-total').textContent=usd(total);$('r-billie').hidden=!total;").replace('.billie{display:grid;','.billie[hidden]{display:none!important}\n.billie{display:grid;')};
export const billieLost=(s,swap)=>{
 s=swap(s,'</style>',css+'.lost .bubble{justify-items:start}.lost .billie{grid-template-columns:auto 1fr;max-width:420px;text-align:left}.lost .billie img{width:96px}.lost .bubble{display:block}\n</style>');
 return swap(s,/ <img src="white-dress-bill\.svg".*\n/,()=>' '+note('I waited for this page too. I even wore the bow.')+'\n')};
