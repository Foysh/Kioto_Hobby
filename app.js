document.querySelector('.burger').onclick=()=>document.querySelector('nav').classList.toggle('open');
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
function badge(){let n=0;try{n=Object.values(JSON.parse(localStorage.getItem('kh')||'{}')).reduce((a,b)=>a+b,0)}catch(e){}document.querySelectorAll('#cc').forEach(e=>e.textContent=n)}badge();
