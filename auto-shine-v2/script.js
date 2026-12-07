const menu=document.querySelector('#menu');const nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));document.querySelector('#contactForm').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#status').textContent='ფორმა წარმატებით შემოწმდა. ეს დემო ვერსიაა — შეტყობინება არ გაგზავნილა.';});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);} }), {threshold:0.08});
 document.querySelectorAll('.cards article,.gallery figure,.features').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});
}
