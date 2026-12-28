// The quiz's opening card: the first card on the pile is swiped (or its button pressed) to start, and is never counted as an answer.
// It reuses the quiz's own card, so the swiping code stays as it was. Runs on the finished quiz text; swap fails loudly if the quiz changed.
const css=`
/* The opening card */
.opening .intro{margin-top:var(--space-3)}
.opening .stb-quiz__woman{height:130px}
.opening .stb-quiz__undo{display:none}
.opening .stb-quiz__answers{grid-template-columns:1fr}
.opening .art{min-height:120px}
.tease{line-height:1.35}
.stb-quiz .after{margin-top:var(--space-3)}
/* On a phone the rules sit under the card, so the card itself is on screen from the start. */
@media(max-width:699px){.rule-wide{display:none}.opening .stb-quiz__woman{height:104px}.opening .art{min-height:88px}.stb.opening .stb-quiz__question{font-size:30px}}
@media(min-width:700px){
 .rule-small{display:none}
 .opening main{display:grid;grid-template-columns:1.2fr minmax(0,410px);gap:var(--space-6);align-items:center}
 .opening .intro{margin-top:0}
 .opening .stb-quiz{width:100%}
}
@media(min-width:700px) and (min-height:800px){.opening .stb-quiz__woman{height:200px}}
@media(max-width:699px) and (max-height:760px){.opening .stb-quiz__woman{height:84px}}
@media(min-width:560px) and (max-height:480px){.stb.opening .stb-quiz{display:block;max-width:410px}}
`;
const ART='<g transform="rotate(-5 100 56)"><path d="M46 10h108c10 0 16 6 16 16v46c0 10-6 16-16 16H92l-28 24 4-24H46c-10 0-16-6-16-16V26c0-10 6-16 16-16z" fill="#FFF"/><text x="100" y="66" font-size="50" fill="#502F4C" text-anchor="middle" font-family="Spicy Rice,serif">hey</text><path d="M50 62L150 38" stroke="#A3164A" stroke-width="8" stroke-linecap="round"/></g>';
export const opener=(s,replace)=>{
 const swap=(s,from,to)=>replace(s,from,typeof from==='string'&&typeof to==='function'?()=>to(from):to);
 s=swap(s,'</style></head>',m=>css+m);
 s=swap(s,/  <p class="stb-lead">Thirteen cards\.[\s\S]*?<img src="green-dress-peek\.svg" alt="">\n/,
`  <p class="stb-lead">If you’ve ever been on a dating app, ladies, you know what to do. Sorry for the flashbacks.</p>
  <p class="rule-wide">Thirteen cards. Swipe right if it happened to you, left if it didn’t.</p>
 </div>
`);
 s=swap(s,'<section class="start" id="start-view">','<section id="start-view">');
 s=swap(s,'   <div class="reveal" id="reveal" hidden></div>\n',m=>'   <p class="tease" id="tease">We promise none of these will open with “hey.”</p>\n'+m);
 s=swap(s,'  <div class="stb-quiz__undo">',m=>'  <div class="stb-quiz__answers" id="starter" data-sound="none"><button class="stb-button" type="button" id="go">Start swiping</button></div>\n  <p class="stb-note stb-wallpaper__quiet after" id="after"><span class="rule-small">Thirteen cards. Swipe right if it happened to you, left if it didn’t. </span>No swiping? There are buttons too. We only count answers and never ask who you are. Once enough people have played, you’ll see how you compare.</p>\n'+m);
 s=swap(s,"$('quiz-view').hidden=!quiz;",()=>"$('quiz-view').hidden=view==='end';");
 s=swap(s,"$('page').classList.toggle('playing',quiz);",m=>m+"$('page').classList.toggle('opening',view==='start');");
 s=swap(s,'\n if(!quiz)return;\n',()=>`
 for(const id of['tease','starter','after'])$(id).hidden=quiz;
 $('quiz-view').querySelector('h1').hidden=!quiz;
 if(!quiz)return drawOpener();
 $('cue-no').lastElementChild.innerHTML='Swipe left:<br>not me';$('cue-yes').firstElementChild.innerHTML='Swipe right:<br>been there';
`);
 s=swap(s,'const draw=()=>{',m=>`// The opening card. Either way starts the quiz, and it isn't an answer.
const drawOpener=()=>{place(0);fitted='';card.style.minHeight='';card.classList.add('asking');
 for(const id of['reveal','answers','onward','undo','cues-next'])$(id).hidden=true;
 for(const id of['art','question','cues'])$(id).hidden=false;
 $('question').textContent='Let the swiping begin.';$('say').textContent=$('count-art').textContent='';$('woman').src='green-dress-peek.svg';
 $('art').className='art olive';$('art').firstElementChild.innerHTML='${ART}';
 $('cue-no').lastElementChild.innerHTML='Swipe left:<br>let’s go';$('cue-yes').firstElementChild.innerHTML='Swipe right:<br>also let’s go'};

`+m);
 s=swap(s,'const answer=a=>{',m=>m+"if(view==='start'){if(!busy){play('card');slide(a,begin)}return}");
 s=swap(s,"if(view!=='quiz'||startX!==null",()=>"if(view==='end'||startX!==null");
 s=swap(s,"$('go').addEventListener('click',begin);",()=>"$('go').addEventListener('click',()=>answer(true));");
 return s};
