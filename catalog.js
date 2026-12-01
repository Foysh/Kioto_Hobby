const $=s=>document.querySelector(s),U=new URLSearchParams(location.search);
const img=(id,s='1')=>`https://d7z22c0gz59ng.cloudfront.net/japan_contents/img/usr/item/${id[0]}/${id}/${id}_${s}.jpg`;
const link=id=>`https://www.tamiya.com/english/products/${id}/index.html`;
let st={c:CATS[U.get('c')]?U.get('c'):'all'};
const load=()=>{try{return JSON.parse(localStorage.getItem('kh')||'{}')}catch(e){return{}}};
const save=o=>{try{localStorage.setItem('kh',JSON.stringify(o))}catch(e){}badge()};
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.id)return;if(!i.dataset.f){i.dataset.f=1;i.src=`https://www.tamiya.com/japan_contents/img/usr/item/${i.dataset.id[0]}/${i.dataset.id}/${i.dataset.id}_s.jpg`}else i.replaceWith(Object.assign(document.createElement('div'),{className:'noimg',textContent:'京'}))},true);
$('#chips').innerHTML=[['all','Все'],...Object.entries(CATS)].map(([k,v])=>`<button class="chip" data-c="${k}">${v}</button>`).join('');
$('#sc').innerHTML='<option value="">Все масштабы</option>'+[...new Set(P.map(p=>p.s).filter(s=>s!='—'))].map(s=>`<option>${s}</option>`).join('');
function render(){
 const q=$('#q').value.toLowerCase().trim(),sc=$('#sc').value;
 let L=P.filter(p=>(st.c=='all'||p.c==st.c)&&(!sc||p.s==sc)&&(!q||(p.n+p.id+p.s).toLowerCase().includes(q)));
 L.sort((a,b)=>$('#so').value=='i'?a.id-b.id:a.n.localeCompare(b.n));
 document.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',b.dataset.c==st.c));
 $('#cnt').textContent=`Найдено моделей: ${L.length}`;
 $('#grid').innerHTML=L.map(p=>`<div class="card prod"><div class="im" data-o="${p.id}"><img loading="lazy" data-id="${p.id}" src="${img(p.id)}" alt="${p.n}"></div><div class="bd"><h3>${p.n}</h3><div class="meta">${CATS[p.c]} · <b>${p.s}</b> · № ${p.id}</div><div class="row"><button class="btn s" data-a="${p.id}">В заявку</button></div></div></div>`).join('')||'<p>Ничего не найдено — измените запрос.</p>';
}
function modal(id){const p=P.find(x=>x.id==id);$('#modal').innerHTML=`<div class="mb"><div class="im"><img data-id="${id}" src="${img(id)}" alt="${p.n}"></div><div class="bd"><span class="tag">${CATS[p.c]}</span><h2 style="font-size:26px">${p.n}</h2><p class="meta">Масштаб: <b>${p.s}</b><br>Артикул Tamiya: <b>${id}</b></p><div class="row"><button class="btn s" data-a="${id}">В заявку</button><a class="btn s ghost" target="_blank" rel="noopener" href="${link(id)}">На сайте Tamiya</a><button class="btn s ghost" data-x>Закрыть</button></div></div></div>`;$('#modal').classList.add('on')}
function cart(){const c=load(),ids=Object.keys(c);
 $('#cart').innerHTML=`<div class="row" style="justify-content:space-between"><h3>Заявка</h3><button class="btn s ghost" data-cl>✕</button></div>`+(ids.length?ids.map(id=>{const p=P.find(x=>x.id==id);return`<div class="ci"><span>${p.n}<br><small>№ ${id} · ${p.s}</small></span><span class="row"><button data-m="${id}">−</button>${c[id]}<button data-a="${id}">+</button></span></div>`}).join('')+`<div class="row" style="margin-top:18px"><a class="btn s" id="snd" href="#">Отправить на почту</a><button class="btn s ghost" data-cp>Копировать</button><button class="btn s ghost" data-ec>Очистить</button></div>`:'<p style="margin-top:16px">Список пуст. Добавьте модели из каталога.</p>');
 const t=ids.map(id=>`${P.find(x=>x.id==id).n} (№ ${id}) — ${c[id]} шт.`).join('\n'),s=$('#snd');
 if(s)s.href=`mailto:info@kyoto-hobby.ru?subject=${encodeURIComponent('Заявка на модели')}&body=${encodeURIComponent('Здравствуйте! Интересуют модели:\n'+t)}`;
 cart.t=t}
document.addEventListener('click',e=>{const d=e.target.closest('[data-c],[data-a],[data-m],[data-o],[data-x],[data-cl],[data-cp],[data-ec]');
 if(!d){if(e.target.id=='modal')$('#modal').classList.remove('on');if(!e.target.closest('#cart,.cartlnk'))$('#cart').classList.remove('on');return}
 const D=d.dataset,c=load();
 if(D.c){st.c=D.c;render()}
 if(D.o)modal(D.o);
 if(D.x)$('#modal').classList.remove('on');
 if(D.a){c[D.a]=(c[D.a]||0)+1;save(c);cart();$('#modal').classList.remove('on');$('#cart').classList.add('on')}
 if(D.m){c[D.m]--;if(c[D.m]<1)delete c[D.m];save(c);cart()}
 if(D.ec){save({});cart()}
 if(D.cl!==undefined)$('#cart').classList.remove('on');
 if(D.cp!==undefined){navigator.clipboard&&navigator.clipboard.writeText(cart.t);d.textContent='Скопировано ✓'}});
['q','sc','so'].forEach(i=>$('#'+i).addEventListener('input',render));
render();cart();badge();if(U.get('cart'))$('#cart').classList.add('on');
document.addEventListener('keydown',e=>{if(e.key=='Escape'){$('#modal').classList.remove('on');$('#cart').classList.remove('on')}});
