// The cheer for someone whose pay is above the middle pay for women in her ZIP code (or the US, until she types one).
// Anyone earning about the same or less sees no comment on her pay at all. The Census numbers are estimates, so within 3% counts as the same.
// It needs a pay she typed or slid to, so the example number never gets a cheer. Nothing new is saved or sent.
export const payCheer=(s,swap)=>{
 s=swap(s,'<p class="say" id="pay-say"></p>','<p class="say" id="pay-say" hidden></p><p id="pay-cheer" hidden></p>');
 s=swap(s,"const drawPay=()=>{","let ownPay=false;\nconst drawPay=()=>{");
 s=swap(s,/ \$\('pay-say'\)\.textContent=!pay\?.*\n/,()=>` const cheer=ownPay&&d.women<250000&&gap>=d.women*.03,times=pay/d.women,n=times<10?Math.round(times*2)/2:Math.round(times);
 const say=!pay?'Put in your pay to see where you land.':d.women>=250000&&pay>=250000?'You’re up there with the top of the chart.':!cheer?'':times>=1.9?'Way to make that bank!':'Get that money, honey!';
 $('pay-say').textContent=say;$('pay-say').hidden=!say;$('pay-cheer').hidden=!cheer;$('pay-cheer').textContent='';
 if(cheer){const line=t=>{const e=document.createElement('span');e.textContent=t;e.style.display='block';return e},rest=line('That doesn’t mean you should have to pay 100% of the bills.');rest.style.marginTop='.6em';
  $('pay-cheer').append(line(\`You make \${times>=1.9?\`about \${n===2?'twice':n+' times'} what the typical woman \${where} makes\`:\`\${usd(gap)} more than the typical woman \${where}\`}. You put in the work.\`),rest)}
`);
 s=swap(s,"$('pay').addEventListener('input',drawPay);","$('pay').addEventListener('input',()=>{ownPay=true;drawPay()});");
 return swap(s,"$('pay').value=$('pay-slider').value;drawPay()","ownPay=true;$('pay').value=$('pay-slider').value;drawPay()");
};
