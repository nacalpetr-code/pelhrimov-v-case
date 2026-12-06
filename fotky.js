const Fotky = (() => {
  const free = p => /^(PD|CC0|CC BY(?:-SA)? (?:1\.0|2\.0|2\.5|3\.0|4\.0))$/.test(p.licence);
  const date = p => p.rok ?? (p.rok_od != null ? p.rok_od+'–'+p.rok_do : 'Datum neznámé');
  const text = (tag, value) => { const el=document.createElement(tag); el.textContent=value; return el; };
  function card(p) {
    const el=document.createElement('article');
    el.append(text('h3',p.nazev));
    if (free(p) && p.nahled_url) {
      const image=new Image(); image.alt=p.nazev; image.style.cssText='max-width:100%;max-height:22vh;object-fit:contain';
      image.onerror=()=>image.replaceWith(text('p','Náhled se nepodařilo načíst.'));
      image.src=p.nahled_url; el.append(image);
    }
    el.append(text('p',date(p)+' · '+(p.autor || 'Autor neznámý')+' · '+(p.licence || 'Licence neznámá')),text('p',p.poznamka));
    if (free(p) && p.licence.startsWith('CC BY')) {
      const license=text('a',p.licence);
      license.href='https://creativecommons.org/licenses/'+(p.licence.includes('-SA')?'by-sa':'by')+'/'+p.licence.split(' ').at(-1)+'/';
      license.target='_blank';license.rel='noopener';el.append(license,document.createTextNode(' · '));
    }
    const link=text('a',p.zdroj_nazev+' ↗'); link.href=p.zdroj_url;link.target='_blank';link.rel='noopener';el.append(link);
    return el;
  }
  async function load() {
    const response=await fetch('data/fotky.json');
    if(!response.ok) throw Error('Fotografie se nepodařilo načíst.');
    return response.json();
  }
  return {free,date,text,card,load};
})();
function photoLayer(map,compare) {
  const toggle=document.querySelector('#photos'),period=document.querySelector('#period'),status=document.querySelector('#photoStatus');
  const layer=L.layerGroup().addTo(map);
  let photos=null;
  function show(group,marker,index=0) {
    const p=group[index], card=Fotky.card(p);
    if(group.length>1) {
      const select=document.createElement('select'); select.ariaLabel='Snímek na místě';
      group.forEach((item,i)=>select.add(new Option((i+1)+'. '+item.nazev,i)));
      select.value=index;select.onchange=()=>show(group,marker,+select.value);card.prepend(select);
    }
    const direction=p.smer_pohledu;
    card.append(Fotky.text('p',direction==null?'Směr pohledu neznámý':'Směr pohledu přibližně '+direction+'°'));
    if(direction!=null) {const arrow=Fotky.text('span','↑');arrow.style.cssText='display:inline-block;transform:rotate('+direction+'deg)';card.append(arrow);}
    const button=Fotky.text('button','Tehdy a teď');button.onclick=()=>compare(p);card.append(button);
    marker.bindPopup(card,{maxWidth:280,maxHeight:Math.max(160,map.getSize().y-100)}).openPopup();
  }
  function render() {
    layer.clearLayers();
    if(!toggle.checked || !photos)return;
    const groups=new Map();let count=0;
    for(const p of photos) {
      const lo=p.rok ?? p.rok_od, hi=p.rok ?? p.rok_do;
      const bounds={old:[0,1899],war:[1900,1945],post:[1946,1990]}[period.value];
      if(period.value==='unknown' && lo!=null || bounds && (lo==null || hi<bounds[0] || lo>bounds[1]))continue;
      const pt=map.project([p.lat,p.lon]),key=Math.floor(pt.x/48)+','+Math.floor(pt.y/48);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(p);count++;
    }
    status.textContent='Záznamů: '+count+'. Interval se zobrazí v každém období, do kterého zasahuje.';
    for(const group of groups.values()) {
      const p=group[0],badge=Fotky.text('span',group.length>1?group.length:'▣');
      badge.className='photoBadge';
      if(group.length===1 && Fotky.free(p) && p.nahled_url){const img=new Image();img.alt='';img.src=p.nahled_url;img.onerror=()=>img.remove();badge.append(img);}
      const marker=L.marker([p.lat,p.lon],{icon:L.divIcon({html:badge,className:'',iconSize:[40,40],iconAnchor:[20,20]}),title:group.length>1?'Fotografie: '+group.length:p.nazev}).addTo(layer);
      marker.on('click',()=>{
        const bounds=L.latLngBounds(group.map(x=>[x.lat,x.lon]));
        if(group.length>1 && map.getBoundsZoom(bounds)>map.getZoom() && !bounds.getNorthEast().equals(bounds.getSouthWest()))map.fitBounds(bounds,{maxZoom:15});
        else show(group,marker);
      });
    }
  }
  toggle.onchange=async()=>{
    period.hidden=!toggle.checked;status.hidden=!toggle.checked;
    if(toggle.checked && !photos)try{status.textContent='Načítám fotografie…';photos=await Fotky.load();}catch{status.textContent='Fotografie se nepodařilo načíst. Vypněte a znovu zapněte vrstvu.';}
    render();
  };
  period.onchange=render;map.on('zoomend',render);
}
