export async function photoWindows({THREE, scene, bounds, localX, localZ, visit}) {
  const select=document.querySelector('#photoWindow'), details=document.querySelector('#windowDetails');
  const def='+proj=krovak +lat_0=49.5 +lon_0=24.8333333333333 +alpha=30.2881397527778 +k=0.9999 +x_0=0 +y_0=0 +ellps=bessel +towgs84=570.8,85.7,462.8,4.998,1.587,5.261,3.56 +units=m +no_defs';
  let frame=null;
  function clear() {
    if(frame){scene.remove(frame);frame.traverse(node=>{node.geometry?.dispose();node.material?.map?.dispose();node.material?.dispose();});frame=null;}
    details.replaceChildren();details.hidden=true;
  }
  try {
    const photos=await Fotky.load();
    const project=(lon,lat)=>proj4('EPSG:4326',def,[lon,lat]);
    const places=new Map();
    for(const p of photos){
      const [x,y]=project(p.lon,p.lat);
      if(x<bounds[0] || x>bounds[2] || y<bounds[1] || y>bounds[3])continue;
      places.set(p.id,{p,x,y});select.add(new Option(p.nazev+' · '+Fotky.date(p)+' · '+p.id,p.id));
    }
    select.onchange=()=>{
      clear();const entry=places.get(select.value);if(!entry)return;
      const {p,x,y}=entry;
      const angle=(p.smer_pohledu??0)*Math.PI/180;
      const [nextX,nextY]=project(p.lon+0.0001*Math.sin(angle)/Math.cos(p.lat*Math.PI/180),p.lat+0.0001*Math.cos(angle));
      const length=Math.hypot(nextX-x,nextY-y),dx=(nextX-x)/length,dy=(nextY-y)/length;
      visit(x-dx*4,y-dy*4,x,y);
      frame=new THREE.Group();frame.position.set(localX(x),1.7,localZ(y));frame.rotation.y=Math.atan2(-dx,dy);scene.add(frame);
      function plate(width,height,color,z){
        const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));
        mesh.position.z=z;frame.add(mesh);return mesh;
      }
      plate(3.1,2.1,0x794b36,0);
      const panel=plate(2.94,1.94,0xe7ddca,0.01);
      const label=document.createElement('canvas');label.width=768;label.height=512;
      const ink=label.getContext('2d');ink.fillStyle='#ede2cf';ink.fillRect(0,0,768,512);
      ink.fillStyle='#372e26';ink.textAlign='center';ink.font='36px system-ui';ink.fillText(Fotky.date(p),384,195);
      ink.font='26px system-ui';ink.fillText('Katalogový záznam',384,265);ink.fillText(p.id,384,310);
      panel.material.map=new THREE.CanvasTexture(label);panel.material.color.set(0xffffff);
      const current=frame;
      if(Fotky.free(p)&&p.nahled_url)new THREE.TextureLoader().load(p.nahled_url,texture=>{
        if(frame!==current){texture.dispose();return;}
        texture.colorSpace=THREE.SRGBColorSpace;panel.material.map.dispose();panel.material.map=texture;panel.material.color.set(0xffffff);
        const ratio=texture.image.width/texture.image.height;panel.scale.set(Math.min(1,ratio*1.94/2.94),Math.min(1,2.94/(1.94*ratio)),1);panel.material.needsUpdate=true;
      },undefined,()=>{});
      details.hidden=false;const card=Fotky.card(p);
      card.append(Fotky.text('p',p.smer_pohledu==null?'Směr záběru neznámý. Rámeček má pouze orientační polohu.':'Přibližný směr záběru '+p.smer_pohledu+'°.'));
      const hide=Fotky.text('button','Porovnat se scénou');hide.onclick=()=>{frame.visible=!frame.visible;hide.textContent=frame.visible?'Porovnat se scénou':'Ukázat rámeček';};card.append(hide);details.append(card);
    };
  } catch {select.disabled=true;select.options[0].text='Okna se nepodařilo načíst';}
}
