const control=document.querySelector('#motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
try{paused=reduced.matches||localStorage.getItem('motion')==='off'}catch{}
function update(){
 document.body.classList.toggle('paused',paused);
 control.textContent=reduced.matches?'Reduced motion':paused?'Resume motion':'Pause motion';
 control.disabled=reduced.matches;
 control.setAttribute('aria-pressed',String(paused));
}
update();
control.onclick=()=>{paused=!paused;update();try{localStorage.setItem('motion',paused?'off':'on')}catch{}};
reduced.onchange=()=>{paused=reduced.matches;update()};
if('IntersectionObserver' in window&&!paused){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}));
 document.querySelectorAll('.project,.section-heading,.about-grid,.reading>div').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
}
document.querySelectorAll('a.project-art').forEach(el=>{
 el.onpointermove=e=>{if(paused||e.pointerType==='touch')return;const r=el.getBoundingClientRect();el.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*38+'px');el.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*38+'px')};
 el.onpointerleave=()=>{el.style.removeProperty('--dx');el.style.removeProperty('--dy')};
});
const buttons=document.querySelectorAll('.filters button');
buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
 let count=0;
 document.querySelectorAll('[data-group]').forEach(row=>{row.hidden=b.textContent!=='All'&&row.dataset.group!==b.textContent;if(!row.hidden)count++});
 document.querySelector('output').textContent=count+' projects';
});
