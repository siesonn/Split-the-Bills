// "Make it fit you": four optional boxes in the calculator for women with kids at home, roommates, a home of their own, or no paycheck because they're retired.
// Nothing changes until a box is ticked. New fields start at $0 and never count while their box is off. Nothing new is saved or sent.
// Runs on the calculator after pay-cheer.mjs; swap fails loudly if the calculator changed.
export const calculatorFits=(s,swap)=>{
 const put=(from,to)=>{s=swap(s,from,typeof from==='string'&&typeof to==='function'?()=>to(from):typeof to==='string'?()=>to:to)};
 put('</style>',m=>`.fits{margin:0}
.fits>summary{font-size:19px}
.fits fieldset{gap:0;padding-bottom:var(--space-2)}
.fits legend{font:inherit;padding-bottom:var(--space-1)}
`+m);
 put('   <fieldset id="home">',m=>`   <details class="fits"><summary>Kids, roommates, own your home or retired?</summary>
    <fieldset id="fits"><legend>Check any that fit, or skip this.</legend>
     <label class="check" for="fit-kids"><input type="checkbox" id="fit-kids">I have kids at home</label>
     <label class="check" for="fit-mates"><input type="checkbox" id="fit-mates">I already split my place with roommates</label>
     <label class="check" for="fit-own"><input type="checkbox" id="fit-own">I own my home</label>
     <label class="check" for="fit-retired"><input type="checkbox" id="fit-retired">I’m retired</label>
    </fieldset></details>
`+m);
 put('   <fieldset id="rest">',m=>'   <fieldset id="kids" hidden><legend>The kids, each month</legend></fieldset>\n'+m);
 // The extra bills. when = the box that shows them.
 put(" {id:'utilities',",m=>` {id:'property',when:'own',g:'home',label:'Property tax',v:0,share:.5,per:12,hint:'Leave it at 0 if it’s part of your mortgage payment. The middle US homeowner paid about $260 a month in 2024.'},
 {id:'repairs',when:'own',g:'home',label:'Repairs and upkeep on the house',v:0,share:.5,per:12,hint:'Add up last year’s and divide by 12. Yes, the water heater counts.'},
`+m);
 put(" {id:'groceries',",m=>` {id:'childcare',when:'kids',g:'kids',label:'Child care',v:0,share:.5,per:12,hint:'The average US price was about $1,100 a month in 2025.'},
 {id:'kid-stuff',when:'kids',g:'kids',label:'Everything else for the kids',v:0,share:.5,per:12,hint:'Clothes, school, sports, the third pair of sneakers this year. If you get child support, put in what’s left after it.'},
`+m);
 put('`<div class="stb-field"><label for="${b.id}">',()=>'`<div class="stb-field"${b.when?` data-when="${b.when}" hidden`:\'\'}><label for="${b.id}">');
 put('const usd=n=>',m=>`const fits=k=>$('fit-'+k).checked;
// The part of a bill that goes away with one more person, given the boxes she ticked.
const saved=b=>b.g==='home'&&fits('mates')?0:b.id==='groceries'&&fits('kids')?.05:b.id==='car'&&$('share-car').checked?.5:b.share;
const loansHint=$('loans').closest('.stb-field').querySelector('.hint');
// Shows and hides what the boxes change. Runs before every redraw.
const dress=()=>{
 for(const e of document.querySelectorAll('[data-when]'))e.hidden=!fits(e.dataset.when);
 $('kids').hidden=!fits('kids');
 const home=fits('own')?'mortgage':fits('mates')?'rent':'rent or mortgage';
 document.querySelector('label[for=rent]').textContent=fits('mates')?'Your share of the '+home:home[0].toUpperCase()+home.slice(1);
 const retired=fits('retired'),work=retired?'income':'paycheck';
 document.querySelector('.pay').hidden=retired;
 loansHint.textContent=\`Debt doesn’t split, so it won’t raise your singles tax. It still comes out of the same \${work}.\`;
 $('picks').children[3].textContent=retired?'Make my savings last':'Save for retirement';
 $('closer').textContent=\`You’re not bad with money. You’re running a \${fits('kids')?'two-parent house':fits('mates')?'whole life':'two-person house'} on one \${work}.\`;
 const note=$('woman-title').parentElement.querySelector('p');if(note)note.textContent=\`\${retired?'Your':'Your paycheck, your'} haircut, your upkeep and one long receipt.\`};
`+m);
 put('<p class="say">You’re not bad with money. You’re running a two-person house on one paycheck.</p>','<p class="say" id="closer">You’re not bad with money. You’re running a two-person house on one paycheck.</p>');
 // The daydream about retiring, for someone who already has.
 put("['Save for retirement',n=>{",m=>m+"if(fits('retired'))return[usd(n.month)+' a month you can leave alone',`That’s ${usd(n.year)} a year that stays in savings, right where you put it.`];");
 put("$('years-row').hidden=pick!==3||!now.year;","$('years-row').hidden=pick!==3||!now.year||fits('retired');");
 put(" for(const b of BILLS){const m=amount[b.id]=read(b.id)*b.per/12;bills+=m;extra+=m*(b.id==='car'&&$('share-car').checked?.5:b.share)}"," dress();\n for(const b of BILLS){const m=amount[b.id]=b.when&&!fits(b.when)?0:read(b.id)*b.per/12;bills+=m;extra+=m*saved(b)}");
 // The receipt: Social Security checks instead of weeks of work.
 put("pay=read('pay'),part=pay?total/pay:0;","retired=fits('retired'),pay=retired?0:read('pay'),part=pay?total/pay:0,checks=Math.round(total/CHECK*2)/2;");
 put("let receipt='';",m=>"const CHECK=2170; // the average retired worker's monthly Social Security check from January 2027\n"+m);
 put(" else if(total&&pay)means.push(",m=>" else if(total&&retired)means.push([checks<1?'Less than one Social Security check':`About ${checks} Social Security ${checks===1?'check':'checks'}`,'Going by the average retired worker’s, which is about $2,170 a month starting in January 2027.']);\n"+m);
 put("(means[0]&&total&&pay&&part<1?` That’s ${means[0][0]}.`:'')","(total&&retired?` That’s ${means[0][0][0].toLowerCase()+means[0][0].slice(1)}.`:means[0]&&total&&pay&&part<1?` That’s ${means[0][0]}.`:'')");
 put("const FIELDS=['pay','cut','care',...BILLS.map(b=>b.id)];","const ASKED=['pay','cut','care',...BILLS.filter(b=>!b.when).map(b=>b.id)];");
 put("const drawReceipt=()=>{",m=>m+"const FIELDS=[...ASKED.filter(i=>i!=='pay'||!fits('retired')),...BILLS.filter(b=>b.when&&fits(b.when)&&$(b.id).value!==$(b.id).defaultValue).map(b=>b.id)];");
 // What the boxes do, in the math section, and where the new numbers come from.
 put('  <li><b>Left out:</b>',m=>`  <li><b>Kids at home:</b> half of child care and the rest of what you spend on them, as if a second parent were paying too. Groceries drop to 5%, because the USDA’s food plans save less by adding a person to a bigger table. We didn’t give an example for “everything else,” because the government’s estimate of what a child costs is from 2015. We couldn’t find solid figures for utilities with kids, so we left that at 20%.</li>
  <li><b>Roommates:</b> nothing for the house bills, because you already split those.</li>
  <li><b>Owning your home:</b> half of property tax and repairs, like the mortgage. We don’t give an example for repairs, because it depends so much on the age of the house.</li>
  <li><b>Retired:</b> we leave out your pay, and we count your receipt in average Social Security checks. Yours may be bigger or smaller.</li>
`+m);
 put('groceries)</li>\n </ul></details>',`groceries)</li>
  <li><a href="https://info.childcareaware.org/price-and-supply-2025">Child Care Aware of America, 2025</a> (child care). $13,184 a year, averaged across 47 states and all ages.</li>
  <li><a href="https://www.mpamag.com/us/mortgage-industry/industry-trends/property-taxes-top-3100-a-year-as-burden-grows-for-mortgaged-homeowners/576812">LendingTree, using Census Bureau data for 2024</a> (property tax). Half of homeowners paid more than $3,119 a year, and half paid less.</li>
  <li><a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html">Social Security Administration, 2027 fact sheet</a> (average retired worker’s check)</li>
 </ul></details>`);
 return s};
