// Answers to "Why are you single?" shown on the tell-us-why page, each with a one-tap "Same here".
// Only answers approved for posting go here. Read each one for wording before it goes up, and get the owner's yes for any change beyond a typo. The saved answer in the database stays as it was written.
// id: names the count in the reactions table (article "reasons"), so never change or reuse one. The writer's removal code never goes on the site or in this file.
export const REASONS=[
 {id:'marry-or-date',text:'I was told that I’m the kind of woman you marry, not the kind you date. But I guess I wasn’t the woman he wanted to marry or date.'},
 {id:'fun-ran-out',text:'My last boyfriend was a lot of fun to hang out with at first. When the fun ran out, I realized we didn’t have any emotional connection, and that he didn’t really have one to offer. I wanted a lot more from a relationship than just fun.'},
 {id:'around-him',text:'I built my life around him, and he also built his life around him. My future had him in it, and his future only had him in it.'},
 {id:'own-company',text:'Being constantly disappointed by dating became exhausting. Single for three years so far. And I’m really enjoying my own company.'},
];
const css=`.reasons{display:grid;gap:var(--space-4);margin-top:var(--space-4)}.reasons__top{display:grid;gap:var(--space-1);justify-self:start}.reasons__top p{max-width:36em}
.reasons ul{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-4)}
.reasons li{padding:var(--space-4);display:flex;flex-direction:column;justify-content:space-between;align-items:start;gap:var(--space-3);box-shadow:var(--lift)}
.reasons blockquote{margin:0;font-size:20px;line-height:1.5}
.reasons li span{margin-right:8px}.reasons li b{margin-left:10px;padding:0 9px;border-radius:12px;background:var(--blush);color:var(--blackberry);font-weight:400}
#react-say{position:sticky;bottom:12px;z-index:1;justify-self:start;padding:8px 14px;border-radius:var(--radius-card);background:var(--white);border:2px solid var(--blackberry)}#react-say:empty{position:absolute;padding:0;border:0}#react-say:not(:empty){animation:said 6s forwards}@keyframes said{0%,95%{visibility:visible}to{visibility:hidden}}
@media(max-width:480px){.reasons li{padding:var(--space-3)}}
@media(min-width:760px){.reasons ul{grid-template-columns:1fr 1fr}}
`;
const list=live=>`<section class="reasons" id="react" data-article="reasons" aria-labelledby="reasons-title">
 <div class="reasons__top stb-wallpaper__quiet"><h2 class="h2" id="reasons-title">A few real reasons to get us started</h2>
  <p>If one of them could be yours, tap “Same here.” Everyone sees the totals, but nobody sees who tapped.</p></div>
 <ul>${REASONS.map(r=>`<li class="stb-card"><blockquote id="reason-${r.id}">${r.text}</blockquote><button class="stb-button stb-button--outline stb-button--small" type="button" data-r="${r.id}" aria-pressed="false" aria-describedby="reason-${r.id}"><span aria-hidden="true">🙋‍♀️</span>Same here </button></li>`).join('')}</ul>
 <p id="react-say" role="status"></p>${live?'':'\n <p class="draft stb-wallpaper__quiet">Only in this private version: your taps aren’t saved, so you only see your own.</p>'}
</section>
`;
export const withReasons=(s,swap,live)=>{
 s=swap(s,'</style>',()=>css+'</style>');
 s=swap(s,'and maybe you like it here.</p>',()=>'and maybe you like it here.</p>\n  <div><a class="stb-button" href="#form">Tell us yours</a></div>');
 s=swap(s,'<div class="cols">',()=>list(live)+'<div class="cols" style="margin-top:var(--space-5)">');
 return swap(s,'We’ll post some of them here later.','We post some of them on this page.')};
export const reasonsPrivacy=(s,swap)=>{
 s=swap(s,'Quiz answers and article reactions are added','Quiz answers and the reactions you tap are added');
 s=swap(s,'If you react to an article</h2>','If you tap a reaction</h2>');
 s=swap(s,'When you tap a reaction, we add one to that article’s total. The totals show on the article, so everyone can see them.','You can react to our articles, and tap “Same here” on the reasons people gave for being single. When you tap one, we add one to its total. The totals show on the page, so everyone can see them.');
 return swap(s,'Last updated December 25, 2026.','Last updated December 26, 2026.')};
