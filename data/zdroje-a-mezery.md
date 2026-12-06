# Katalog fotografií: zdroje a mezery

Stav po průchodu kandidátů na větvi `foto-kandidati`. Mapa, 3D ani vzhled se neměnily. Z 91 karet Šechtla bez jisté obce se 44 přesunulo do katalogu (19 dům, 8 ulice nebo náměstí, 17 jen obec). film35mm5660 je tentýž záběr jako film35mm5658 a podruhé se nepočítá. V kandidátech zůstává 47 karet Šechtla a dřívější stopy mimo něj. Náhledy z archivu Šechtl a Voseček se nepřidaly: podmínky je na web bez svolení nepustí. Návrh žádosti je níže, nikomu se neposílal.

Předchozí datová fáze (`foto-katalog`) skončila na **268** ověřených záznamech. Po tomto průchodu je záznamů 312.

## Podmínky archivu Šechtl a Voseček

Karta snímku, například [film35mm5636](https://sechtl-vosecek.ucw.cz/cml/35mm/film35mm5636.html#license), říká: „Napište nám, pokud máte nějaké další informace o fotografii, nebo máte-li zájem o reprodukci či jiné využití fotografie. Práva vlastní Marie Michaela Šechtlová. Správce fotobanky Jan Hubička.“

Anglická verze téže karty ([en/…/film35mm5636](https://sechtl-vosecek.ucw.cz/en/cml/35mm/film35mm5636.html)): „All rights reserved, the copyright owner is © Marie Michaela Šechtlová.“

V značení schema.org má snímek `copyrightNotice` „© Marie Michaela Šechtlová“, odkaz `license` vede na kotvu `#license` téže karty a `acquireLicensePage` vede na [tisk.html](https://sechtl-vosecek.ucw.cz/tisk.html). Ta stránka nabízí placené tisky. Příprava fotografie a autorský honorář je 200 Kč do velikosti A4, 500 Kč u kinofilmu a skleněných negativů do 30×40 cm a 1 000 Kč u větších formátů. Objednávka jde na muzeum@sechtl-vosecek.ucw.cz.

Volnou licenci (Public Domain, CC0, CC BY, CC BY-SA) karty nemají. Text [digitalizace6.html](https://sechtl-vosecek.ucw.cz/digitalizace6.html) je na stránce označený „Tento text je již zastaralý“. Věta, že archiv kopírování náhledů toleruje a část fotografií v malém rozlišení uvolnil na Wikimedia Commons, se proto nebere jako svolení ke všem snímkům v katalogu.

Kontakty z karet a patičky: marie@sechtl-vosecek.ucw.cz (držitelka práv), muzeum@sechtl-vosecek.ucw.cz (reprodukce a jiné využití), honza@sechtl-vosecek.ucw.cz (Jan Hubička, správce fotobanky).

### Návrh žádosti, neodesláno

Komu: Marie Michaela Šechtlová, marie@sechtl-vosecek.ucw.cz. Na vědomí muzeum@sechtl-vosecek.ucw.cz a honza@sechtl-vosecek.ucw.cz.

O co žádat: o svolení ukazovat na nekomerčním webu Pelhřimovsko v čase (GitHub Pages, https://nacalpetr-code.github.io/pelhrimov-v-case/) náhledy v tom rozlišení, které archiv sám dává na kartě. U každého snímku by byl autor, odkaz na kartu a označení © Marie Michaela Šechtlová. Nejde o prodej tisků ani o převod licence. Seznam by tvořily identifikátory karet, které katalog cituje (pole `zdroj_url`). Žádost se neodeslala.

## Předchozí průchod

Stav po datové fázi na větvi `foto-katalog`. Mapa, 3D ani vzhled se neměnily. `node scripts/validate.js` tehdy hlásil **268** ověřených záznamů.

Síť na `https://commons.wikimedia.org` a `https://sechtl-vosecek.ucw.cz` v tomhle běhu šla (Commons nejdřív HTTP 301 na hlavní stránku, GET 200; Šechtl HTTP 200).

## Výsledek tohoto průchodu

| | počet |
| --- | ---: |
| Nové unikátní položky | 180 |
| Z nich s volně zobrazitelným obrazem (PD, CC0, CC BY, CC BY-SA) | 6 |
| Z nich s použitelnou polohou (obec, ulice nebo dům) | 180 |
| z toho ulice nebo dům | 108 |
| z toho jen obec | 72 |

Původních 88 záznamů zůstalo. Volný obraz v celém katalogu je teď 10 souborů: 4 původní na Commons a 6 nových. Náhled je jen u doložené volné licence. Ostatní položky mají obě adresy obrázku prázdné.

Použitelná poloha znamená, že bod leží v obvodu validátoru a přesnost je `obec`, `ulice` nebo `presna`. `presna` se nepoužila: stanoviště fotografa karty skoro nikde nezaměřují. Směr je jen tam, kde popis říká „od východu“ nebo „od západu“, a je to světová strana, ne měřený azimut.

Snímky, které se tehdy otevřely a na mapu nepatřily, byly v [data/kandidati.md](kandidati.md) (91 karet Šechtla a několik dalších stop). Po průchodu kandidátů jich v tom souboru zůstává 47 a stopy mimo Šechtla.

## Odkud nových 180 položek je

| zdroj | položek | volný obraz |
| --- | ---: | ---: |
| Digitální archiv Šechtl a Voseček | 149 | 0 |
| pelhrimovsko.cz, seriál 50 let městské památkové rezervace | 11 | 0 |
| Wikimedia Commons | 5 | 5 |
| Europeana, záznamy Národního památkového ústavu | 4 | 0 |
| Veřejná ukázka PDF knihy Procházka Pelhřimovem | 4 | 0 |
| eSbírky | 3 | 1 |
| Zaniklé obce | 2 | 0 |
| Pelhřimovské noviny | 2 | 0 |

Stejný výjev z více zdrojů je jeden záznam. Juhnova veduta je na Commons (Public domain, autor Vojtěch Benedikt Juhn, rok vzniku stránka neuvádí) a odkazy na deska9365 a deska9366 jsou v poznámce. Dva záběry na jedné stránce mají v adrese kotvu, protože validátor nepřipustí stejnou `zdroj_url` dvakrát.

## Perl, synagoga, masné krámy, nádraží, brány

**Synagoga a Perla.** Místo synagogy je GPS z karty [zanikleobce.cz](https://www.zanikleobce.cz/misto/4767-pelhrimov-synagoga/) (49,43167 N, 15,22528 E, podklad Seznam.cz). Karta místa píše zánik 1967 a na místě obchodní dům Perla. V katalogu je:

- volný snímek demolice, Commons, CC BY-SA 4.0, popis „fotografie V. Martínka“; rok snímku stránka nemá (datum souboru je 13. 10. 2024)
- exteriérový a interiérový snímek z knihy H. Golda, na stránce „před 1934“, bez volné licence
- záznam Europeany „Pelhřimov, synagoga“ (NPÚ, In Copyright); rok snímku v API není a karta MIS vrací HTTP 403
- ilustrace u přepisu kroniky 1966 na penoviny.cz (`h-synagoga.jpg`); stránka datuje výnos 5. ledna 1960, č. j. 51501/65, článek je v seriálu k roku 1966
- dvě ilustrace velkoprodejny Perla u kroniky 1974; 30. dubna 1974 je otevření v textu, ne datum snímku

Soubor Commons „Pelhřimov Synagogue 1.jpg“ (Public domain, asi 1900) na mapě není. Šablona říká Pelhřimov, ale zdroj souboru je článek o Jihlavě. Je v seznamu kandidátů.

**Masné krámy.** Samostatná katalogová karta se neotevřela. Seriál města v 1. dílu píše, že na dvou leteckých pohlednicích E. Vasiliaka z poloviny šedesátých let ještě stojí synagoga, masné krámy a přilehlé domy, které ustoupily Perle. To jsou dvě položky seriálu, ne samostatný snímek krámů.

**Nádraží.** Karta [foto1338](https://sechtl-vosecek.ucw.cz/cml/fotografie/foto1338.html) se jmenuje „nádraží“, rok ani budovu neuvádí. Bod je nádraží podle karty zaniklého objektu (49,41966 N, 15,22248 E). Karta místa píše budovu z roku 1888, zánik v osmdesátých letech a novou budovu 1988, ale bez dobové fotografie. Na Commons je jen snímek nádraží z roku 2020, ten v katalogu není. Obchodní dům Herrmannů a Fleischlů v Nádražní ulici je deska5777, rok 1914.

**Brány a ulice.** Ze Šechtla přibyly podkategorie Jihlavská brána, Rynárecká brána, náměstí, celkový pohled a kinofilm procházky k ateliéru. Popisy R. Čecha a dalších jmenují Palackého, Na Příkopech, Karlovo a Svatovítské náměstí, Poděbradovu 23, Tylovu, Solní (ateliér, dnes kavárna) a průhledy branami. Kde pole Rok dává uzavřený interval, je v `rok_od` a `rok_do`. „Kolem roku 1910“ v popisu zůstává v textu a nepřepisuje se na jediný rok. Neuzavřená mez typu „1903-“ se jako rok nepřenáší.

Seriál města přidává pohlednice Rynárecké brány (jedna s opadanou omítkou, druhá krátce po opravě 1966, bez ciferníku) a Jihlavské brány před rekonstrukcí dokončenou v říjnu 1971. Europeana má dva záznamy „historický pohled“ na Dolní bránu od západu a od východu, práva In Copyright, rok snímku v API není. 11. 4. 2018 je datum náhledu.

## Co má volný obraz

- demolice synagogy, CC BY-SA 4.0
- dva různé soubory „Pelhřimov (1944)“, CC BY-SA 4.0; popis je jen „Fotografie z roku 1944“, EXIF telefonu je 7. 11. 2024, bránu ani ulici stránka nejmenuje, bod je obec
- Juhnova veduta, Public domain
- Vojtěch Razima na náměstí 22. 11. 1989, CC BY-SA 4.0; stránka vlastní jméno náměstí neuvádí, bod je Masarykovo náměstí s touto výhradou v poznámce
- abiturienti c. k. vyššího gymnázia 1906, ateliér Wildt, eSbírky, CC BY 4.0; je to skupinový portrét, ne budova, bod je obec

Šechtlovské karty mají v patičce práva Marie Michaely Šechtlové. To není PD, CC0, CC BY ani CC BY-SA, náhledy se nestahovaly.

## Obce s PSČ 393 01

Nový bod vsi, kromě už zařazených Strměch, v otevřených archivech není. Hledání pohlednic obcí (Bácovice, Černov, Putimov, Skrýšov a ostatní ze seznamu v mapě) na Commons vrátilo současné snímky z let 2006–2020, ne skeny pohlednic. eSbírky a Porta fontium pelhřimovskou pohlednici vsi neukázaly. Záznamy „Pelhřimov“ v Porta fontium, které se otevřely, jsou Horní Pelhřimov u Chebu.

Křemešník má u Šechtla vlastní kategorii (14 snímků) a v OSM je kalvárie u Nového Rychnova s PSČ 394 05. Do obvodu 393 01 se nebral. Kaple sv. Anny v Radětíně (393 01) v katalogu je, ale jako stanoviště celkového pohledu na město na diapozitivu, ne jako pohlednice vsi.

Letecké pohlednice a pohledy z věže zůstávají na obci nebo na věži a bráně, ne jako body jednotlivých vsí.

## Co se otevřelo a co stálo v cestě

Otevřeno a použito: kategorie Pelhřimov a její podkategorie u Šechtla (karty, ne jen seznam), Commons API, Europeana API s veřejným ukázkovým klíčem `api2demo` (bez něj HTTP 401), eSbírky, zanikleobce.cz, osm dílů seriálu na pelhrimovsko.cz, ukázkové PDF prochazka-pelhrimovem.cz (7 stran, tištěná čísla 22, 87 a 119 se ověřila v textu), dva články Pelhřimovských novin, web Muzea Vysočiny Pelhřimov, Kramerius Vysočiny a NKP, Porta fontium (až po doplnění mezilehlého certifikátu z AIA; ověřování TLS se nevypínalo).

Nepoužito jako bod, s důvodem:

- HTML Europeany HTTP 403 (Cloudflare). SPARQL HTTP 502. Katalog se četl z API.
- Památkový katalog NPÚ vrací prázdnou stránku pro JavaScript, ne karty. IISPP katalog přesměruje na přihlášení. Veřejné karty MIS, na které Europeana odkazuje, jsou HTTP 403. Z 501 obrazů NPÚ v Europeaně se vzaly jen ty, jejichž název sám říká historický pohled nebo archivní fotografii. Běžné dnešní snímky domů se neimportovaly.
- Kniha Procházka Pelhřimovem na pohlednicích v Krameriu Vysočiny má licenci `onsite`, IIIF stránky HTTP 403. Nestahovala se. Veřejná je jen ukázka PDF.
- Dobiášův 5. díl v NKP je `private`. Fotoarchiv muzea na webu není; hledání v Tritiu skončilo na kontrole robota a neobcházelo se.
- Porta fontium na `www.porta-fontium.eu` má certifikát na jiné jméno. Na `portafontium.eu` hledání Pilgram ve fotografiích nic k městu nedalo.
- Obě facebookové skupiny končí přihlášením. Odkaz `19nwvTA5Qm` jde na skupinu `44109203464` a ta na login. Odkaz `1Citg5pFrK` stejně na skupinu `pelhrimovsko` a login. Stránka se jmenuje „Log into Facebook“. Příspěvky se nekopírovaly, cookies ani přihlášení se nepoužily.
- Kalendář O&K 1911 „bei Pilgram“ vesnici z obvodu neurčuje. Je mezi kandidáty, licence je Public domain.

Díl 3 seriálu v uloženém HTML končí uprostřed slova. Položka stromů na náměstí to v poznámce říká a bere obě pohlednice jako jeden záznam, protože je článek nedatuje zvlášť.

## Datace, která se nesměšovala

Řádek vydavatele na pohlednici (Šprongl „F, 1922“, „KA, 1909r“, Orbis „VF, 1972“) není v poli `rok`. Kódy r a s se nepřekládaly. „před 1934“ a „polovina šedesátých let“ zůstaly v poznámce. Poštovní razítko se na otevřených kartách jako samostatné datum nenašlo. U PDF je tištěná strana knihy, ne jen pořadí stránky v souboru.
