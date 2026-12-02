export function installMotion(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=document.querySelector('.hero');
 let frame=0;
 const reset=()=>{hero?.style.setProperty('--pointer-x','0');hero?.style.setProperty('--pointer-y','0')};
 const pointer=e=>{if(reduced.matches||e.pointerType!=='mouse')return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--pointer-x',String((e.clientX-r.left)/r.width-.5));hero.style.setProperty('--pointer-y',String((e.clientY-r.top)/r.height-.5))})};
 hero?.addEventListener('pointermove',pointer,{passive:true});hero?.addEventListener('pointerleave',reset);
 const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;document.querySelectorAll('nav a').forEach(a=>{const current=a.hash==='#'+entry.target.id;a.classList.toggle('is-current',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}},{rootMargin:'-10% 0px -65% 0px',threshold:0});
 document.querySelectorAll('main>section[id]').forEach(s=>sectionObserver.observe(s));
 const visibility=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{rootMargin:'80px'});
 document.querySelectorAll('.showcase,.hero').forEach(el=>visibility.observe(el));
 const steps=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const p=entry.target.closest('.showcase');p.dataset.activeStep=entry.target.dataset.step;p.querySelectorAll('.story-step').forEach(s=>s.classList.toggle('is-active',s===entry.target))}},{rootMargin:'-20% 0px -40% 0px',threshold:0});
 document.querySelectorAll('.story-step').forEach(el=>steps.observe(el));
 const onMotion=()=>{if(reduced.matches)reset()};reduced.addEventListener('change',onMotion);
 return()=>{cancelAnimationFrame(frame);hero?.removeEventListener('pointermove',pointer);hero?.removeEventListener('pointerleave',reset);sectionObserver.disconnect();visibility.disconnect();steps.disconnect();reduced.removeEventListener('change',onMotion);reset()};
}
