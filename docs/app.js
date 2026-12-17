const mainArea=document.querySelector('main'),picker=el('sorteo'),book=Array.from(mainArea.querySelectorAll('.chapter,.afterword'));
mainArea.append(picker);
el('coverpic').src=cards[7].querySelector('img').src;
function tile(a,i,tip){
 const c=cards[i],img=c.querySelector('img').cloneNode();img.alt='';
 const meta=document.createElement('span'),title=document.createElement('strong');
 title.textContent=c.dataset.title;meta.textContent=tip||c.querySelector('.kit').textContent;
 a.replaceChildren(img,title,meta);a.href='#'+c.id;a.classList.add('tile')
}
links.forEach((a,i)=>tile(a,i));
[3,7,9].forEach((i,j)=>{const a=document.createElement('a');tile(a,i,[(inEnglish?"On the spot · 8 min":'En el sitio · 8 min'),(inEnglish?"In a circle · 5–7 min":'En círculo · 5–7 min'),(inEnglish?"Revision · 8–10 min":'Repaso · 8–10 min')][j]);el('fast').append(a)});
function route(){
 let id=location.hash.slice(1)||'inicio',node=el(id)||el('inicio'),card=node.closest('article'),chapter=node.closest('.chapter,.afterword'),isBook=chapter||id==='portada'||id==='bibliografia';
 if(card&&card.hidden)resetF();
 navigate();
 for(const child of mainArea.children)child.classList.toggle('away',!(child===node||child===card||child===chapter||(isBook&&(book.includes(child)||child.id==='portada'||child.id==='bibliografia'))));
 document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(card?'actividades':isBook?'indice':id)));
 if(id!=='ensayo'&&id!=='f02')halt();
 requestAnimationFrame(()=>{window.scrollTo(0,0);if(node!==el('inicio')&&node!==picker&&node!==el('actividades'))node.scrollIntoView({block:'start',behavior:'instant'})});
}
window.addEventListener('hashchange',route);route();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>el('status').textContent=(inEnglish?"Available offline":'Disponible sin conexión')).catch(()=>el('status').textContent=(inEnglish?"Online mode":'Modo en línea'));
