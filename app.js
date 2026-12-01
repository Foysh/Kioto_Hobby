const nv=document.querySelector('nav'),bg=document.querySelector('.burger');
const setNav=o=>{nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>setNav(!nv.classList.contains('open'));
nv.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')setNav(false)});
const rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});rv.forEach(el=>io.observe(el))}else rv.forEach(el=>el.classList.add('in'));
function badge(){let n=0;try{n=Object.values(JSON.parse(localStorage.getItem('kh')||'{}')).reduce((a,b)=>a+b,0)}catch(e){}document.querySelectorAll('#cc').forEach(e=>e.textContent=n)}badge();
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.id)return;if(!i.dataset.f){i.dataset.f=1;i.src=`https://www.tamiya.com/japan_contents/img/usr/item/${i.dataset.id[0]}/${i.dataset.id}/${i.dataset.id}_s.jpg`}else i.replaceWith(Object.assign(document.createElement('div'),{className:'noimg',textContent:'京'}))},true);
const tb=document.createElement('button');tb.className='top';tb.textContent='↑';tb.setAttribute('aria-label','Наверх');tb.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(tb);
addEventListener('scroll',()=>tb.classList.toggle('on',scrollY>600),{passive:true});
const cf=document.getElementById('cf');
if(cf)cf.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(cf),n=(f.get('Имя')||'').trim(),m=(f.get('Email')||'').trim(),t=(f.get('Сообщение')||'').trim(),o=document.getElementById('ok');
 if(!n||!/^\S+@\S+\.\S+$/.test(m)){o.className='note er';o.textContent='Укажите имя и корректный e-mail.';return}
 const body=`Имя: ${n}\nE-mail: ${m}\n\n${t||'(без текста)'}`;
 o.className='note ok';o.innerHTML='Письмо подготовлено. Если почтовая программа не открылась — <a href="#" id="cp" style="color:var(--red);font-weight:700">скопируйте текст</a> и отправьте на info@kyoto-hobby.ru.';
 document.getElementById('cp').onclick=ev=>{ev.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(body);ev.target.textContent='скопировано ✓'};
 location.href='mailto:info@kyoto-hobby.ru?subject='+encodeURIComponent('Сообщение с сайта')+'&body='+encodeURIComponent(body)});
