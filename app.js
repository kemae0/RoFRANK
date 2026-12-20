'use strict';
const select = (selector) => document.querySelector(selector);
const nav = select('.site-nav');
const menu = select('.menu-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function showMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click',()=>showMenu(!nav.classList.contains('open')));
document.addEventListener('click',event=>{
  if(!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key === 'Escape' && nav.classList.contains('open')){
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin',event=>{
  if(!event.target.closest('header')) showMenu(false);
});

const links = [...nav.querySelectorAll('a')];
const sections = links.map(a=>select(a.hash));
function trackSection(){
  const cut = Math.min(innerHeight*.42,390);
  const last = document.documentElement.scrollHeight - innerHeight - scrollY < 4;
  let current=0;
  sections.forEach((section,i)=>{ if(section.getBoundingClientRect().top<=cut) current=i; });
  if(last) current=sections.length-1;
  links.forEach((link,i)=>{
    if(i===current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',trackSection,{passive:true});
window.addEventListener('resize',()=>{trackSection();showMenu(false)});
trackSection();

if(!reducedMotion.matches){
  const lights = select('.sparkles');
  for(let i=0;i<32;i++){
    const mote=document.createElement('i');
    const size=1+Math.random()*3;
    const x=i<6 ? Math.random()*7 : 44+Math.random()*55;
    mote.style.cssText='top:'+ (8+Math.random()*78)+'%;left:'+x+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+Math.random()*8+'s;animation-duration:'+(3.8+Math.random()*4)+'s';
    if(i%4===0) mote.style.color='#bcff4f';
    lights.appendChild(mote);
  }
}
