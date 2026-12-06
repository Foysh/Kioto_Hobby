const nv=document.querySelector('nav'),bg=document.querySelector('.burger');
const setNav=o=>{nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>setNav(!nv.classList.contains('open'));
nv.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')setNav(false)});
const rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});rv.forEach(el=>io.observe(el))}else rv.forEach(el=>el.classList.add('in'));
function badge(){let n=0;try{const o=JSON.parse(localStorage.getItem('kh')||'{}');for(const v of Object.values(o))n+=Math.min(99,Math.max(0,Math.floor(+v)||0))}catch(e){}document.querySelectorAll('#cc').forEach(e=>e.textContent=n)}badge();
const SRC=[(i,d)=>`https://d7z22c0gz59ng.cloudfront.net/cms/img/usr/item/${d}/${i}/${i}_1.jpg`,(i,d)=>`https://d7z22c0gz59ng.cloudfront.net/japan_contents/img/usr/item/${d}/${i}/${i}_1.jpg`,(i,d)=>`https://www.tamiya.com/japan_contents/img/usr/item/${d}/${i}/${i}_s.jpg`];
const timg=id=>SRC[0](id,id[0]);
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.id)return;const n=(+i.dataset.f||0)+1,id=i.dataset.id;if(n<SRC.length){i.dataset.f=n;i.src=SRC[n](id,id[0])}else i.replaceWith(Object.assign(document.createElement('div'),{className:'noimg',textContent:'京'}))},true);
const sh=document.getElementById('share');
if(sh)sh.onclick=async()=>{const d={title:document.title,url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);sh.textContent='Ссылка скопирована ✓'}}catch(e){}};
const tb=document.createElement('button');tb.className='top';tb.textContent='↑';tb.setAttribute('aria-label','Наверх');tb.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(tb);
const hd=document.querySelector('header');addEventListener('scroll',()=>{tb.classList.toggle('on',scrollY>600);hd.classList.toggle('sc',scrollY>20)},{passive:true});
/* Форма: если сайт открыт через наш Node-сервер — отправляем на /api/contact, иначе открываем письмо (mailto) */
const cf=document.getElementById('cf');
async function sendApi(data){
  if(!location.protocol.startsWith('http'))return 0;
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),6000);
  try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ac.signal});return r.status}
  catch(e){return 0}finally{clearTimeout(t)}
}
if(cf)cf.addEventListener('submit',async e=>{
  e.preventDefault();
  const f=new FormData(cf),d={name:(f.get('Имя')||'').trim(),email:(f.get('Email')||'').trim(),message:(f.get('Сообщение')||'').trim(),website:f.get('website')||''},o=document.getElementById('ok');
  if(!d.name||!/^\S+@\S+\.\S+$/.test(d.email)){o.className='note er';o.textContent='Укажите имя и корректный e-mail.';(!d.name?cf.elements['Имя']:cf.elements['Email']).focus();return}
  const btn=cf.querySelector('button');btn.disabled=true;
  const st=await sendApi(d);btn.disabled=false;
  if(st===200){o.className='note ok';o.textContent='Сообщение отправлено. Мы свяжемся с вами по e-mail.';cf.reset();return}
  if(st===429){o.className='note er';o.textContent='Слишком много запросов. Попробуйте через минуту.';return}
  const body=`Имя: ${d.name}\nE-mail: ${d.email}\n\n${d.message||'(без текста)'}`;
  o.className='note ok';o.innerHTML='Письмо подготовлено. Если почтовая программа не открылась — <a href="#" id="cp" style="color:var(--red);font-weight:700">скопируйте текст</a> и отправьте на info@kyoto-hobby.ru.';
  document.getElementById('cp').onclick=ev=>{ev.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(body).catch(()=>{});ev.target.textContent='скопировано ✓'};
  location.href='mailto:info@kyoto-hobby.ru?subject='+encodeURIComponent('Сообщение с сайта')+'&body='+encodeURIComponent(body);
});
/* цифры в блоке статистики плавно «набираются» при прокрутке (без анимации — если включено «уменьшить движение») */
addEventListener('DOMContentLoaded',()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
  document.querySelectorAll('.stats b').forEach(b=>{
    const t=b.textContent.trim();if(!/^\d+\+?$/.test(t))return;
    const n=parseInt(t),suf=t.endsWith('+')?'+':'';b.textContent='0';
    const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;o.disconnect();const t0=performance.now();
      (function f(t1){const k=Math.min(1,(t1-t0)/1200);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(k===1?suf:'');if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6});
    o.observe(b)});
});
/* заявка, открытая в другой вкладке, обновляет счётчик здесь */
addEventListener('storage',e=>{if(e.key==='kh')badge()});
