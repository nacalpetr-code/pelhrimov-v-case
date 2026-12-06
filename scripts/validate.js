const photos = require('../data/fotky.json');
const seen = new Set();
const url = value => { try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } };
const free = /^(PD|CC0|CC BY(?:-SA)? (?:1\.0|2\.0|2\.5|3\.0|4\.0))$/;
function check(ok, message) { if (!ok) throw Error(message); }
check(Array.isArray(photos), 'Očekává se pole fotografií');
for (const p of photos) {
  const assert = (ok, msg) => check(ok, p.id + ' / ' + msg);
  for (const key of 'id nazev popis zdroj_nazev poznamka'.split(' ')) assert(typeof p[key] === 'string' && p[key].trim(), key);
  for (const key of ['autor','licence']) assert(p[key] === null || typeof p[key] === 'string' && p[key].trim(), key);
  for (const [key,min,max] of [['lat',49.28,49.52],['lon',15.05,15.42]]) assert(Number.isFinite(p[key]) && p[key]>=min && p[key]<=max,key);
  assert(['presna','ulice','obec'].includes(p.presnost),'přesnost');
  assert(p.smer_pohledu === null || Number.isFinite(p.smer_pohledu) && p.smer_pohledu>=0 && p.smer_pohledu<360,'směr');
  const year = y => Number.isInteger(y) && y>=1800 && y<=new Date().getFullYear();
  assert(p.rok === null || year(p.rok) || p.rok === undefined && year(p.rok_od),'rok');
  if (p.rok_od != null || p.rok_do != null) assert(p.rok == null && year(p.rok_od) && year(p.rok_do) && p.rok_od <= p.rok_do,'rozmezí');
  assert(url(p.zdroj_url),'zdroj');
  for (const key of ['obrazek_url','nahled_url']) assert(p[key] === null || url(p[key]) && free.test(p.licence),key);
  for (const key of ['id','zdroj_url','obrazek_url']) if (p[key]) {
    const token = key+'|'+p[key];
    assert(!seen.has(token),'duplicita '+key);
    seen.add(token);
  }
}
console.log('Ověřeno záznamů:',photos.length);
