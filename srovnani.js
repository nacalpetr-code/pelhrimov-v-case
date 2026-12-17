function comparison({crs, layers, makeLayer, swipe, center, zoom, onClose, onYears}) {
  const $=id=>document.getElementById(id),dialog=$('compareDialog');
  const maps=[],active=[],names=['past','present'];
  let places=[],busy=false,current=null,started=false;
  const list=$('placeChoice');
  const data=fetch('data/mista.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(region=>{
    places=region.mista;
    places.forEach(p=>list.add(new Option(p.nazev,p.id)));
  }).catch(()=>{$('placeNote').textContent='Seznam míst se nepodařilo načíst.';});
  function link(label,url) {
    if(typeof url!=='string' || (!/^https:\/\//.test(url)))return null;
    const a=Fotky.text('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function evidence(p) {
    $('placeEvidence').hidden=!p?.pohled;
    $('viewCards').replaceChildren();
    requestAnimationFrame(resizeMaps);
    if(!p?.pohled)return;
    $('pairMatch').textContent=({'stejne-stanoviste':'· stejné stanoviště','priblizne':'· stejné místo, jiný úhel','bez-paru':'· bez ověřené dvojice'})[p.pohled.shoda] || '· shoda neověřena';
    for(const [key,title] of [['tehdy','Tehdy'],['dnes','Dnes']]){
      const v=p.pohled[key] || {},card=document.createElement('article');
      card.append(Fotky.text('h3',title+' · '+(v.datum || 'datum neověřeno')));
      card.append(Fotky.text('p',v.druh || 'Snímek není k dispozici'));
      const safeLicence=/^(Public Domain|CC0|CC BY(?:-SA)? [1-4]\.0)$/;
      if(v.obrazek && v.autor && safeLicence.test(v.licence) && /^https:\/\//.test(v.obrazek)){
        const img=document.createElement('img');img.src=v.obrazek;img.alt=v.popis || title;img.loading='lazy';const credit=Fotky.text('p',v.autor+' · ');credit.append(link(v.licence,v.licenceUrl) || v.licence);card.append(img,credit);
      }
      if(v.popis)card.append(Fotky.text('p',v.popis));
      const a=link(v.odkazText || 'Otevřít zdroj',v.url);if(a)card.append(a);
      $('viewCards').append(card);
    }

  }
  function choose(p, applyDefaults=true) {
    current=p;list.value=p?.id || '';
    $('placeNote').replaceChildren();
    evidence(p);
    if(!p)return;
    $('placeNote').append(p.popis+' ');
    const a=link('Zdroj popisu',p.zdroj);if(a)$('placeNote').append(a);
    for (const x of p.odkazy || []) { const extra=link(x.text,x.url); if(extra) $('placeNote').append(' · ',extra); }
    if(applyDefaults){for(const [i,key] of ['tehdy','dnes'].entries()){
      const sel=$(names[i]+'Select'),id=p.vrstvy?.[key];
      if([...sel.options].some(o=>o.value===id)){sel.value=id;setLayer(i);}
    }}
    maps[0].setView([p.lat,p.lon],13,{animate:false});
  }
  function resizeMaps() {
    if(!dialog.open || !maps.length)return;
    const c=maps[0].getCenter(),z=maps[0].getZoom();
    busy=true;
    try {maps.forEach(m=>{m.invalidateSize({pan:false});m.setView(c,z,{animate:false});});}finally{busy=false;}
  }
  function sync(i) {
    if(busy || !dialog.open)return;
    const source=maps[i],target=maps[1-i],c=source.getCenter(),z=source.getZoom();
    if(target.getZoom()===z && target.getCenter().equals(c,1e-10))return;
    busy=true;try {target.setView(c,z,{animate:false});}finally{busy=false;}
  }
  function setLayer(i) {
    const id=$(names[i]+'Select').value;
    if(active[i] && active[i].compareId===id)return;
    if(active[i])maps[i].removeLayer(active[i]);
    const descriptor=layers().find(l=>l.id===id);if(!descriptor)return;
    const layer=makeLayer(descriptor,'tilePane','compare-'+i);
    active[i]=layer;layer.compareId=id;const msg=$(names[i]+'State');msg.textContent='';
    if(layer.compareError)layer.off('tileerror',layer.compareError).off('tileload',layer.compareLoad);
    layer.compareError=()=>{msg.textContent='Část podkladu je nedostupná';};
    layer.compareLoad=()=>{msg.textContent='';};
    layer.on('tileerror',layer.compareError).on('tileload',layer.compareLoad).addTo(maps[i]);
  }
  function setup() {
    for(const name of names){
      const m=L.map(name+'Map',{crs,minZoom:4,maxZoom:15,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false});
      m.setView(center(),zoom());maps.push(m);
    }
    names.forEach((name,i)=>{
      maps[i].on('move zoom moveend zoomend',()=>sync(i));

      $(name+'Select').onchange=()=>{setLayer(i);onYears?.(...getYears());};
    });
  }
  const getYears=()=>names.map(name=>$(name+'Select').value);
  let launch=0;
  async function open(p,yearPair) {
    const request=++launch, wasOpen=dialog.open, startCenter=center(), startZoom=zoom();
    if(!wasOpen)dialog.showModal();
    if(!yearPair)await data;
    if(!dialog.open || request!==launch)return;
    if(!maps.length)setup();
    names.forEach((name,i)=>{
      const sel=$(name+'Select'),last=yearPair?.[i] || sel.value;sel.replaceChildren();
      layers().forEach(l=>sel.add(new Option(l.yl+' · '+l.n,l.id)));
      sel.value=[...sel.options].some(o=>o.value===last)?last:i?'now':'o50';
      maps[i].invalidateSize({pan:false});setLayer(i);
    });
    if(yearPair){
      choose(null);maps[0].setView(startCenter,startZoom,{animate:false});
    }else if(p){
      choose(null);maps[0].setView([p.lat,p.lon],p.presnost==='obec'?11:13,{animate:false});$('placeNote').textContent=p.nazev+' · '+(p.poznamka || '');
    }else if(!started)choose(places[0]);
    else if(current)evidence(current);
    else if(!wasOpen)maps[0].setView(startCenter,startZoom,{animate:false});
    started=true;
    sync(0);
  }
  open.years=(a,b)=>open(null,[a,b]);
  function step(n){const i=places.indexOf(current);if(places.length)choose(places[i<0?(n<0?places.length-1:0):(i+n+places.length)%places.length]);}
  $('previousPlace').onclick=()=>step(-1);$('nextPlace').onclick=()=>step(1);
  list.onchange=()=>choose(places.find(p=>p.id===list.value));
  $('placeEvidence').addEventListener('toggle',resizeMaps);
  $('compareOpen').onclick=()=>open();$('compareClose').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{if(maps.length)onClose?.(maps[0].getCenter(),maps[0].getZoom());});
  $('compareSwipe').onclick=()=>{const c=maps[0].getCenter(),z=maps[0].getZoom(),[a,b]=getYears();dialog.close();swipe({lat:c.lat,lon:c.lng},z,a,b);};
  return open;
}
