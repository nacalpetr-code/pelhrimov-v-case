'use strict';
const assert=require('node:assert/strict');
const {mista}=require('../data/mista.json');
assert.ok(mista.length>=6);
const ids=new Set();
for (const p of mista) {
  assert.match(p.id,/^[a-z0-9-]+$/);
  assert.ok(!ids.has(p.id),p.id); ids.add(p.id);
  assert.ok(p.lat>=49.28 && p.lat<=49.52 && p.lon>=15.05 && p.lon<=15.42,p.id);
  assert.equal(new URL(p.zdroj).protocol,'https:');
  if (!p.pohled) continue;
  assert.ok(['stejne-stanoviste','priblizne','bez-paru'].includes(p.pohled.shoda),p.id);
  for (const key of ['tehdy','dnes']) {
    const v=p.pohled[key]; assert.ok(v.druh && v.popis,p.id);
    for(const k of ['url','licenceUrl','obrazek']) if(v[k]) assert.equal(new URL(v[k]).protocol,'https:');
    if(v.obrazek) {
      assert.ok(v.url && v.datum && v.autor && v.licenceUrl,p.id);
      assert.match(v.licence,/^(Public Domain|CC0|CC BY(?:-SA)? [1-4]\.0)$/);
    }
  }
}
for(const id of ['perla-synagoga','jihlavska-brana','rynarecka-brana']){
  const p=mista.find(e=>e.id===id);assert.ok(p);
  assert.ok(!p.pohled.tehdy.obrazek && p.pohled.tehdy.url,id);
  assert.ok(p.pohled.dnes.obrazek,id);
  assert.notEqual(p.pohled.shoda,'stejne-stanoviste');
}
console.log('Ověřeno zastávek: '+mista.length);
