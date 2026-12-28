// The quiz hides the menu while someone is answering, so the header doesn't stick then.
// Works out how far the header can slide up so that only the menu row stays on screen.
{
const head=document.querySelector('.stb-header'),nav=head.querySelector('nav');
let slide=0;
const stuck=()=>head.toggleAttribute('data-stuck',scrollY>head.parentElement.offsetTop+slide+12);
const measure=()=>{const down=nav.getBoundingClientRect().top-head.getBoundingClientRect().top;slide=down>40?down:0;head.style.position=nav.offsetHeight?'':'static';head.style.setProperty('--menu-top',-slide+'px');stuck()};
new ResizeObserver(measure).observe(head);addEventListener('scroll',stuck,{passive:true});measure();
}
