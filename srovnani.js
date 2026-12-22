function comparison({crs, layers, makeLayer, swipe, center, zoom, onClose, onYears}) {
  const $=id=>document.getElementById(id),dialog=$('compareDialog');
  const maps=[],active=[],names=['past','present'];
  let places=[],busy=false,current=null,started=false;
  const list=$('placeChoice');
  const data=fetch('data/mista.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(region=>{
    places=region.mista;
    places.forEach(p=>list.add(new Option(p.nazev,p.id)));
    $('catalogTotal').textContent='· '+places.length+' míst';renderCatalog();
  }).catch(()=>{$('placeNote').textContent='Seznam míst se nepodařilo načíst.';});
  const catalog=$('placeCatalog'),fold=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const safeLicence=/^(Public Domain|CC0|CC BY(?:-SA)? [1-4]\.0)$/;
  const hasPreview=v=>v?.obrazek && v.autor && /^https:\/\//.test(v.obrazek) && safeLicence.test(v.licence);
  function classify(v,side) {
    const t=fold(v?.druh);
    if(!t)return ['unknown','Neověřeno'];
    if(/^(historicka mapa|historicky katastr|historicke ortofoto|dnesni ortofoto|letecky|letecke|katastralni|adresni|mapovy|soucasne ortofoto|soucasna mapa|dnesni adresni|archivni letecky)/.test(t))return ['map','Mapa / ortofoto'];
    if(/^(archivni ilustrace|historicka ilustrace|veduta|malba|kresba|archivni schema)/.test(t))return ['document','Ilustrace / plán'];
    if(/filmovy zaber/.test(t))return ['document','Filmový záběr'];
    if(/historic.*plan|archivni vyobrazeni/.test(t))return ['document','Ilustrace / plán'];
    if((hasPreview(v)||v.url) && !/bez (overene |ulicni )?fotograf|nikoli fotografie/.test(t) &&
      (hasPreview(v)||/fotograf|fotodokument|fotoreportaz|pohlednic|pozemni snimek|dobovy snimek|archivni snimek|stavebni snimek|archivni pohled z ulice|archivni panorama|panoramaticky zaber/.test(t)))
      return side==='tehdy'||/^archivni fotografie mista po zaniku/.test(t)?['oldPhoto','Dobová fotka']:['newPhoto','Novější fotka'];
    return ['document','Další pramen'];
  }
  function renderCatalog() {
    if(!catalog.open)return;
    const search=fold($('catalogSearch').value.trim()),type=$('catalogType').value,era=$('catalogEra').value;
    const matchDate=v=>{
      if(!era)return true;
      const years=String(v?.datum||'').match(/(?:1[5-9]|20)\d\d/g)?.map(Number)||[];
      const decade=/leta/.test(fold(v?.datum))&&v?.datum?.match(/\b(\d{2})\./);
      if(!years.length && decade && /20\.\s*stoleti/.test(fold(v.datum)))years.push(1900+Number(decade[1]));
      if(era==='unknown')return !years.length;
      const [min,max]=({before:[1500,1899],1900:[1900,1949],1950:[1950,1989],1990:[1990,2099]})[era];
      return years.length && Math.max(...years)>=min && Math.min(...years)<=max;
    };
    const cards=[];
    for(const p of places){
      if(search&&!fold(p.nazev+' '+p.popis).includes(search))continue;
      const values=['tehdy','dnes'].map(side=>{const v=p.pohled?.[side];return [v,...classify(v,side)];});
      if(!values.some(([v,kind])=>(!type||kind===type)&&matchDate(v)))continue;
      const li=document.createElement('li'),button=Fotky.text('button','');button.type='button';
      if(p===current)button.setAttribute('aria-current','true');
      const name=Fotky.text('strong',p.nazev);
      const thumb=values.map(([v])=>v).find(hasPreview);
      if(thumb){const img=document.createElement('img');img.src=thumb.obrazek;img.loading='lazy';img.alt='';name.prepend(img);}
      button.append(name);
      const chips=document.createElement('span');chips.className='catalogChips';
      for(const [v,kind,label] of values)chips.append(Fotky.text('small',label+' · '+(v?.datum||'datum neověřeno')));
      if(p.pohled?.shoda==='stejne-stanoviste')chips.append(Fotky.text('small','Stejné stanoviště'));
      else if(p.pohled?.shoda==='priblizne')chips.append(Fotky.text('small','Stejné místo, jiný / neověřený úhel'));
      else chips.append(Fotky.text('small','Bez ověřené dvojice'));
      button.append(chips);
      button.onclick=()=>{catalog.open=false;choose(p);$('placeEvidence').open=true;$('placeEvidence').querySelector('summary').focus({preventScroll:true});};
      li.append(button);cards.push(li);
    }
    $('catalogList').replaceChildren(...cards);
    $('catalogStatus').textContent=cards.length?cards.length+' z '+places.length+' míst':'Žádné místo neodpovídá filtrům.';
  }
  catalog.addEventListener('toggle',()=>{renderCatalog();resizeMaps();});
  $('catalogSearch').addEventListener('input',renderCatalog);
  for(const id of ['catalogType','catalogEra'])$(id).addEventListener('change',renderCatalog);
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
    current=p;list.value=p?.id || '';renderCatalog();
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
    }else if(!started){catalog.open=true;choose(places[0]);}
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
