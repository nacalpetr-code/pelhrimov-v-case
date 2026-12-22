# Pelhřimovsko v čase – předávka pro dalšího agenta

Web: https://nacalpetr-code.github.io/pelhrimov-v-case/ (GitHub Pages, větev `main`, kořen repa).
Statické HTML bez build kroku. Knihovny z CDN (jsDelivr). Mapové podklady se načítají živě z veřejných služeb.

## Soubory
- `index.html` – 2D mapa (Leaflet 1.9.4 + proj4 + Proj4Leaflet). Časová osa vrstev, režimy Jedna vrstva / Dvě mapy A/B / Posuvník / Prolnutí, překryvy (dnešní budovy, parcely, rok snímku 50. let), obce s PSČ 393 01, hledání přes Nominatim.
- `prochazka.html` – 3D procházka (three.js 0.170 přes importmap). Doby 1842 / 50. léta / dnes, chůze a let, minimapa, skoky na místa.
- `img/` – náhledy.

## Souřadnice a dlaždice
- Mapa běží v **S-JTSK (EPSG:5514)**, ne ve Web Mercatoru. Služby CENIA podporují jen 5514.
- Mřížka dlaždic ČÚZK: počátek (-925000, -920000), rozlišení `2048.2600965201932 / 2^z`, dlaždice 256 px.
- Mřížka CENIA WMTS (`jtsk:epsg:5514`): stejný počátek, dlaždice 512 px, `res = 1024.128 / 2^z`. V Leafletu se používá `tileSize: 512, zoomOffset: -1`.
- Střed: Masarykovo náměstí ≈ (-695077, -1123012) v EPSG:5514, ≈ 49.4306 N, 15.2236 E.

## Zdroje (všechny vrací obrázky s CORS, takže fungují i jako WebGL textury)
- II. vojenské mapování: `https://gis.cenia.cz/mapcache/II_vojenske_mapovani/wmts/1.0.0/II_vojenske_mapovani/default/jtsk:epsg:5514/{z}/{y}/{x}.jpgpng`
- III. vojenské mapování: stejné, s `III_vojenske_mapovani`
- Ortofoto 50. let: `https://gis.cenia.cz/mapcache/ortofotomapa_historicka/wmts/1.0.0/orto/default/jtsk:epsg:5514/{z}/{y}/{x}.jpgpng`
- Roky snímků 50. let (WMS): `https://gis.cenia.cz/geoserver/ortofotomapa_historicka_roky/wms`, vrstva `ortofotomapa_historicka_roky`
- Aktuální ortofoto: `https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO/MapServer/tile/{z}/{y}/{x}`
- ZTM: `https://ags.cuzk.gov.cz/arcgis1/rest/services/ZTM/MapServer/tile/{z}/{y}/{x}`
- Archivní ortofoto ČÚZK (WMS 1.3.0, vrstva = rok): `https://geoportal.cuzk.gov.cz/WMS_ORTOFOTO_ARCHIV/service.svc/get`
- Které roky existují pro dané místo: `https://ags.cuzk.gov.cz/arcgis/rest/services/Metadata/MapServer/13/query` (pole `datum_aktualizace`). Pro Pelhřimov jsou to roky 2001, 2004, 2007, 2010, 2013, 2015, 2017, 2019, 2020, 2022 a 2024.
- Budovy (RÚIAN, půdorysy v 5514): `https://ags.cuzk.gov.cz/arcgis/rest/services/RUIAN/MapServer/3/query`. Pro zobrazení jako WMS: `.../RUIAN/MapServer/WMSServer`, vrstvy `StavebniObjekt` a `Parcela`.

## Odhad stáří domů v prochazka.html
- 1842: podíl purpurově červených pixelů (`r-g>25 && r-b>8 && b-g>-6 && r>110`, dilatace 2 m) v půdorysu na II. VM (úroveň 10, 1 m/px). Dům se počítá jako tehdejší při podílu ≥ 0,3.
- 50. léta: kontrast jasu uvnitř půdorysu proti prstenci 3–5 m okolo (≥ 0,55), nebo rozptyl uvnitř ≥ 18, na ortofotu z 50. let (úroveň 10).
- Výšky, střechy a věže kostelů a bran jsou odhad (věže dodány ručně).

## Známá omezení
- Náhled HTML v aplikacích (Claude, ChatGPT) blokuje obrázky z cizích domén, mapa v něm zůstane prázdná. Testovat se musí na Pages nebo v normálním prohlížeči.
- Ve 3D je rovný terén (výškový model DMR5G je na `ags.cuzk.gov.cz/arcgis2/rest/services/dmr5g/ImageServer`, CORS funguje) a nejsou kolize se zdmi.
- Nominatim a Overpass jsou veřejné služby s omezeným počtem dotazů. Overpass byl při stavbě přetížený, proto se budovy berou z RÚIAN.
- Císařské otisky stabilního katastru a I. vojenské mapování nejsou pro Vysočinu dostupné jako volná dlaždicová služba, v mapě jsou jen odkazy.

## Místa a fotografie
Prohlídka čte data/mista.json. Nové místo potřebuje stabilní id, název, lat/lon ve WGS84, stručný doložený popis a URL zdroje. Fotografie jsou v data/fotky.json, kontrola se spouští příkazem node scripts/validate.js. Přehled zdrojů, mezer a toho, co se v datové fázi nepodařilo otevřít, je v data/zdroje-a-mezery.md. Snímky, které nejsou bodem na mapě, jsou v data/kandidati.md. Souřadnice mohou označovat objekt, ulici či obec. Neznámé stanoviště nesmí být prezentováno jako přesné. Při rozšíření na jiné město ověřte poštovní obvod, rozsah validátoru, pokrytí a práva mapových služeb, souřadnicový systém a zvlášť hranice modelu 3D.

Položky prohlídky mohou mít `vrstvy` (`tehdy`, `dnes` = existující ID vrstvy, např. `a2004`, `now`) a `pohled` (`tehdy`, `dnes`, `shoda`). Každá strana může mít druh, datum, popis a URL zdroje, licencovaný obrázek vyžaduje autora a licenci. `shoda` je `stejne-stanoviste`, `priblizne` nebo `bez-paru`. Starý letecký snímek není záběr z ulice a nelicencovaný snímek je jen odkaz. `Dnes` může být doložená novější fotografie s uvedeným datem.

Tlačítko B v hlavní časové ose otevírá synchronní porovnání `srovnani.js` s aktuální vrstvou A a právě vybranou B. Obě mapy lze samostatně přepnout na jiný podklad, jejich střed a přiblížení jsou společné. Posuvník je výslovná alternativa, nikoli výchozí. Fotodůkazy a komentované zastávky zůstávají dostupné v tomto porovnání. Pro ruční test z čerstvé mapy vyberte A 50. léta a stiskněte B u 2017, ověřte tah a zoom z obou stran a rozložení 390/1280 px.
