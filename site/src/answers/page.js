{
const $=id=>document.getElementById(id),years=()=>document.querySelector('[name=years]:checked')?.value;
const show=(id,bad)=>{$(id).hidden=!bad;return bad};
const LINKS='Please leave out links and email addresses.';
const link=t=>/https?:|www\.|\S@\S+\.\S/i.test(t);
$('why').addEventListener('input',()=>{const n=$('why').value.length;$('left').textContent=n?`${n} of 600 characters`:'Up to 600 characters';if(!$('why-bad').hidden)check('why')});
const check=what=>{
 if(what==='years')return show('years-bad',!years());
 if(what==='agree')return show('agree-bad',!($('mine').checked&&$('post').checked));
 const t=$('why').value.trim(),m=t.length<2?'Tell us something, even if it’s short.':link(t)?LINKS:'';
 $('why-bad').textContent=m;$('why').setAttribute('aria-invalid',!!m);return show('why-bad',!!m)};
$('years').addEventListener('change',()=>show('years-bad',false));
$('agree').addEventListener('change',()=>{if(!$('agree-bad').hidden)check('agree')});
$('form').addEventListener('submit',async e=>{e.preventDefault();$('send-bad').textContent='';
 const bad=['years','why','agree'].filter(check)[0];
 if(bad){({years:$('y1'),why:$('why'),agree:$('mine').checked?$('post'):$('mine')})[bad].focus();return}
 $('send').disabled=true;$('send').textContent='Sending';
 try{
  const code=await send({years:years(),why:$('why').value.trim(),mine:true,post:true,website:$('website').value});
  $('form').reset();$('code').textContent=code;$('form').hidden=true;$('done').hidden=false;$('done-title').focus();SplitTheBills.sound?.play('ding');
 }catch(err){$('send-bad').textContent=({links:LINKS,'slow down':'That was fast. Please wait a minute and try again.',full:'We’ve had a lot of answers today. Please try again tomorrow.'})[err.message]||'That didn’t send. Your answer is still here, so please try again in a minute.'}
 $('send').disabled=false;$('send').textContent='Send my answer'});
}
