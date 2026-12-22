(()=>{
 const root=document.querySelector('main.ax');
 if(!root||!window.HTMLDialogElement||document.querySelector('#tank-view'))return;
 const items=[...root.querySelectorAll('img')].filter(i=>!i.closest('button,[data-buttons]'));
 if(!items.length)return;
 const box=document.createElement('dialog');
 box.id='tank-view';
 box.setAttribute('aria-label','Image viewer');
 box.innerHTML='<header><span aria-live="polite"></span><button aria-label="Zoom in">Zoom +</button><button autofocus aria-label="Close image viewer">Close ×</button></header><div><img alt=""></div><footer><button aria-label="Previous image">‹</button><p></p><button aria-label="Next image">›</button></footer>';
 document.body.append(box);
 const [zoom,close,prev,next]=box.querySelectorAll('button'),stage=box.querySelector('div'),photo=stage.firstChild;
 let index=0,opener,scroll,start;
 function scale(on){
  stage.classList.toggle('zoom',on);
  zoom.textContent=on?'Fit':'Zoom +';
  zoom.setAttribute('aria-label',on?'Fit image':'Zoom in');
  stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;
  stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;
 }
 function show(i){
  index=(i+items.length)%items.length;
  const item=items[index],link=item.closest('a');
  photo.src=link&&/\.(webp|png|jpe?g)(\?|$)/i.test(link.href)?link.href:item.currentSrc||item.src;
  photo.alt=item.alt;
  box.querySelector('span').textContent=(index+1)+' / '+items.length;
  box.querySelector('p').textContent=item.alt||item.closest('figure')?.querySelector('figcaption')?.textContent||'';
  scale(false);
 }
 items.forEach((item,i)=>{
  const el=item.closest('a')||item;
  if(el===item){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Enlarge '+(item.alt||'image'))}
  el.classList.add('tank-enlarge');
  el.addEventListener('keydown',e=>{if(e.key===' '||(e.key==='Enter'&&el===item)){e.preventDefault();el.click()}});
  el.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey)return;
   e.preventDefault();opener=el;scroll=window.scrollY;
   show(i);box.showModal();document.documentElement.classList.add('tank-open');
  });
 });
 box.onclose=()=>{document.documentElement.classList.remove('tank-open');opener.focus({preventScroll:true});window.scrollTo({top:scroll,behavior:'instant'})};
 close.onclick=()=>box.close();
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
 zoom.onclick=()=>scale(!stage.classList.contains('zoom'));
 photo.onclick=()=>zoom.click();
 stage.onclick=e=>{if(e.target===stage)box.close()};
 box.onclick=e=>{if(e.target===box)box.close()};
 box.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
 stage.ontouchstart=e=>{start=e.touches.length===1&&!stage.classList.contains('zoom')?e.touches[0]:null};
 stage.ontouchend=e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.clientX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(t.clientY-start.clientY))show(index+(x<0?1:-1));start=null};
})();
