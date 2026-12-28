{
const $=id=>document.getElementById(id),about=()=>document.querySelector('[name=about]:checked')?.value;
const bad={about:()=>!about(),message:()=>$('message').value.trim().length<2,email:()=>{const v=$('email').value.trim();return !!v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}};
const check=what=>{const b=bad[what]();$(what+'-bad').hidden=!b;if(what!=='about')$(what).setAttribute('aria-invalid',b);return b};
$('about').addEventListener('change',()=>{$('about-bad').hidden=true;$('remove-help').hidden=about()!=='remove'});
$('message').addEventListener('input',()=>{const n=$('message').value.length;$('left').textContent=n?`${n.toLocaleString('en-US')} of 2,000 characters`:'Up to 2,000 characters';if(!$('message-bad').hidden)check('message')});
$('email').addEventListener('input',()=>{if(!$('email-bad').hidden)check('email')});
$('form').addEventListener('submit',async e=>{e.preventDefault();$('send-bad').textContent='';
 const first=['about','message','email'].filter(check)[0];
 if(first){$(first==='about'?'a1':first).focus();return}
 $('send').disabled=true;$('send').textContent='Sending';
 try{
  await send({about:about(),message:$('message').value.trim(),name:$('name').value.trim(),email:$('email').value.trim(),website:$('website').value});
  $('form').reset();$('form').hidden=true;$('done').hidden=false;$('done-title').focus();SplitTheBills.sound?.play('ding');
 }catch(err){$('send-bad').textContent=({'slow down':'That was fast. Please wait a minute and try again.',full:'We’ve had a lot of messages today. Please try again tomorrow, or email us.'})[err.message]||'That didn’t send. Your message is still here, so please try again in a minute, or email us.'}
 $('send').disabled=false;$('send').textContent='Send my message'});
}
