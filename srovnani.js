function comparison({crs, layers, makeLayer, swipe, center, zoom}) {
  const $=id=>document.getElementById(id),dialog=$('compareDialog');
  const maps=[],active=[],names=['past','present'];
  let places=[],busy=false,current=null;
  const list=$('placeChoice');
  const data=fetch('data/mista.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(region=>{
    places=region.mista;
    places.forEach(p=>list.add(new Option(p.nazev,p.id)));
  }).catch(()=>{$('placeNote').textContent='Seznam míst se nepodařilo načíst.';});
  function choose(p) {
    current=p;list.value=p?.id || '';
    $('placeNote').replaceChildren();
    if(!p)return;
    $('placeNote').append(p.popis+' ');
    const a=Fotky.text('a','Zdroj');a.href=p.zdroj;a.target='_blank';a.rel='noopener';$('placeNote').append(a);
    maps[0].setView([p.lat,p.lon],13,{animate:false});
  }
  function sync(i) {
    if(busy || !dialog.open)return;
    busy=true;try {maps[1-i].setView(maps[i].getCenter(),maps[i].getZoom(),{animate:false});}finally{busy=false;}
  }
  function setLayer(i) {
    const id=$(names[i]+'Select').value;
    if(active[i])maps[i].removeLayer(active[i]);
    const layer=makeLayer(layers().find(l=>l.id===id),'tilePane','compare-'+i);
    active[i]=layer;const msg=$(names[i]+'State');msg.textContent='';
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
      maps[i].on('move zoom',()=>sync(i));
      maps[i].on('dragstart',()=>choose(null));
      $(name+'Select').onchange=()=>setLayer(i);
    });
  }
  async function open(p) {
    dialog.showModal();await data;
    if(!dialog.open)return;
    if(!maps.length)setup();
    names.forEach((name,i)=>{
      const sel=$(name+'Select'),last=sel.value;sel.replaceChildren();
      layers().filter(l=>i?['now','ztm'].includes(l.id):!['now','ztm'].includes(l.id)).forEach(l=>sel.add(new Option(l.yl+' · '+l.n,l.id)));
      sel.value=[...sel.options].some(o=>o.value===last)?last:i?'now':'o50';
      maps[i].invalidateSize();setLayer(i);
    });
    if(p){choose(null);maps[0].setView([p.lat,p.lon],p.presnost==='obec'?11:13);$('placeNote').textContent=p.nazev+' · '+p.poznamka;}
    else choose(current || places[0]);
    sync(0);
  }
  function step(n){const i=places.indexOf(current);if(places.length)choose(places[(Math.max(-1,i)+n+places.length)%places.length]);}
  $('previousPlace').onclick=()=>step(-1);$('nextPlace').onclick=()=>step(1);
  list.onchange=()=>choose(places.find(p=>p.id===list.value));
  $('compareOpen').onclick=()=>open();$('compareClose').onclick=()=>dialog.close();
  $('compareSwipe').onclick=()=>{const c=maps[0].getCenter(),z=maps[0].getZoom();dialog.close();swipe({lat:c.lat,lon:c.lng},z);};
  return open;
}
