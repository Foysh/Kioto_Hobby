const $=s=>document.querySelector(s),U=new URLSearchParams(location.search);
const img=id=>timg(id);
const link=id=>`https://www.tamiya.com/english/products/${id}/index.html`;
let st={c:(CATS[U.get('c')]||U.get('c')=='ltd')?U.get('c'):'all',n:24};
const load=()=>{try{return JSON.parse(localStorage.getItem('kh')||'{}')}catch(e){return{}}};
const save=o=>{try{localStorage.setItem('kh',JSON.stringify(o))}catch(e){}badge()};
$('#chips').innerHTML=[['all','Все'],...Object.entries(SHORT),['ltd','Лимитированные']].map(([k,v])=>`<button class="chip" data-c="${k}">${v}</button>`).join('');
$('#sc').innerHTML='<option value="">Все масштабы</option>'+[...new Set(P.map(p=>p.s).filter(s=>s!='—'))].map(s=>`<option>${s}</option>`).join('');
function render(){
 const q=$('#q').value.toLowerCase().trim(),sc=$('#sc').value;
 let L=P.filter(p=>(st.c=='all'||(st.c=='ltd'?/Limited/.test(p.n):p.c==st.c))&&(!sc||p.s==sc)&&(!q||(p.n+p.id+p.s).toLowerCase().includes(q)));
 const so=$('#so').value,ko=Object.keys(CATS);L.sort((a,b)=>so=='i'?a.id-b.id:so=='n'?a.n.localeCompare(b.n):ko.indexOf(a.c)-ko.indexOf(b.c)||a.n.localeCompare(b.n));
 document.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b.dataset.c==st.c));
 $('#cnt').textContent=`Найдено позиций: ${L.length}`;
 const more=L.length>st.n;L=L.slice(0,st.n);$('#more').innerHTML=(more?`<button class="btn s" data-more>Показать ещё</button> `:'')+(q||sc||st.c!='all'?`<button class="btn s ghost" data-rs>Сбросить фильтры</button>`:'');
 $('#grid').innerHTML=L.map(p=>`<div class="card prod"><div class="im" data-o="${p.id}"><span class="pill">${PILL(p)}</span><img loading="lazy" data-id="${p.id}" src="${img(p.id)}" alt="${p.n}"></div><div class="bd"><h3>${p.n}</h3><div class="meta">${SHORT[p.c]} · № ${p.id}</div><div class="row"><button class="btn s" data-a="${p.id}">В заявку</button></div></div></div>`).join('')||'<p>Ничего не найдено — измените запрос.</p>';
}
['q','sc','so'].forEach(i=>$('#'+i).addEventListener('input',()=>{st.n=24}));
function modal(id){const p=P.find(x=>x.id==id);$('#modal').innerHTML=`<div class="mb" role="dialog" aria-modal="true" aria-label="${p.n}"><div class="im"><img data-id="${id}" src="${img(id)}" alt="${p.n}"></div><div class="bd"><span class="tag">${CATS[p.c]}</span><h2 style="font-size:26px">${p.n}</h2><p class="meta">Масштаб: <b>${p.s}</b><br>Артикул Tamiya: <b>${id}</b></p><div class="row"><button class="btn s" data-a="${id}">В заявку</button><a class="btn s ghost" target="_blank" rel="noopener" href="${link(id)}">На сайте Tamiya</a><button class="btn s ghost" data-x>Закрыть</button></div></div></div>`;$('#modal').classList.add('on')}
function cart(){const c=load(),ids=Object.keys(c);
 $('#cart').innerHTML=`<div class="row" style="justify-content:space-between"><h3>Заявка</h3><button class="btn s ghost" data-cl>✕</button></div>`+(ids.length?ids.map(id=>{const p=P.find(x=>x.id==id);return`<div class="ci"><span>${p.n}<br><small>№ ${id} · ${p.s}</small></span><span class="row"><button data-m="${id}">−</button>${c[id]}<button data-a="${id}">+</button></span></div>`}).join('')+`<div class="row" style="margin-top:18px"><a class="btn s" id="snd" href="#">Отправить на почту</a><button class="btn s ghost" data-cp>Копировать</button><button class="btn s ghost" data-ec>Очистить</button></div>`:'<p style="margin-top:16px">Список пуст. Добавьте модели из каталога.</p>');
 const t=ids.map(id=>`${P.find(x=>x.id==id).n} (№ ${id}) — ${c[id]} шт.`).join('\n'),s=$('#snd');
 if(s)s.href=`mailto:info@kyoto-hobby.ru?subject=${encodeURIComponent('Заявка на модели')}&body=${encodeURIComponent('Здравствуйте! Интересуют модели:\n'+t)}`;
 cart.t=t}
document.addEventListener('click',e=>{const d=e.target.closest('[data-more],[data-rs],[data-c],[data-a],[data-m],[data-o],[data-x],[data-cl],[data-cp],[data-ec]');
 if(!d){if(e.target.id=='modal')$('#modal').classList.remove('on');if(!e.target.closest('#cart,.cartlnk'))$('#cart').classList.remove('on');return}
 const D=d.dataset,c=load();
 if(D.c){st.c=D.c;st.n=24;render()}
 if(D.more!==undefined){st.n+=24;render()}
 if(D.rs!==undefined){st={c:'all',n:24};$('#q').value='';$('#sc').value='';render()}
 if(D.o)modal(D.o);
 if(D.x)$('#modal').classList.remove('on');
 if(D.a){c[D.a]=(c[D.a]||0)+1;save(c);cart();$('#modal').classList.remove('on');$('#cart').classList.add('on')}
 if(D.m){c[D.m]--;if(c[D.m]<1)delete c[D.m];save(c);cart()}
 if(D.ec){save({});cart()}
 if(D.cl!==undefined)$('#cart').classList.remove('on');
 if(D.cp!==undefined){navigator.clipboard&&navigator.clipboard.writeText(cart.t);d.textContent='Скопировано ✓'}});
['q','sc','so'].forEach(i=>$('#'+i).addEventListener('input',render));
if(U.get('q'))$('#q').value=U.get('q');
render();cart();badge();if(U.get('cart'))$('#cart').classList.add('on');
document.addEventListener('keydown',e=>{if(e.key=='Escape'){$('#modal').classList.remove('on');$('#cart').classList.remove('on')}});
