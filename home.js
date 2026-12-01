const img=id=>`https://d7z22c0gz59ng.cloudfront.net/japan_contents/img/usr/item/${id[0]}/${id}/${id}_1.jpg`,get=id=>P.find(x=>x.id==id);
document.getElementById('feat').innerHTML=['24351','61118','35146','14130'].map(id=>{const p=get(id);return`<a class="card prod rv in" href="catalog.html?q=${id}"><div class="im"><img loading="lazy" data-id="${id}" src="${img(id)}" alt="${p.n}"></div><div class="bd"><h3>${p.n}</h3><div class="meta">${CATS[p.c]} · <b>${p.s}</b></div></div></a>`}).join('');
const KIT=['74001','74004','87038','87030'];
document.getElementById('kimg').innerHTML=KIT.map(id=>`<div class="im"><img loading="lazy" data-id="${id}" src="${img(id)}" alt="${get(id).n}"></div>`).join('');
document.getElementById('kit').onclick=()=>{let c={};try{c=JSON.parse(localStorage.getItem('kh')||'{}')}catch(e){}KIT.forEach(id=>c[id]=(c[id]||0)+1);try{localStorage.setItem('kh',JSON.stringify(c))}catch(e){}badge();location.href='catalog.html?cart=1'};
