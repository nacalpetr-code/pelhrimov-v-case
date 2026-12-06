# Katalog fotografií: zdroje a mezery

Stav po datové fázi na větvi `foto-katalog` (základ `main` po sloučení PR #1). Mapa, 3D ani vzhled se neměnily. `data/fotky.json` zůstává na **88** záznamech.

## Výsledek tohoto průchodu

| | počet |
| --- | ---: |
| Nové unikátní položky | 0 |
| Z nich s volně zobrazitelným obrazem (PD, CC0, CC BY, CC BY-SA) | 0 |
| Z nich s použitelnou polohou (obec, ulice nebo objekt) | 0 |

Do katalogu nepřibyl žádný záznam, protože se nepodařilo otevřít konkrétní kartu fotografie. Souřadnice, datum ani směr se nedoplňovaly odhadem. `node scripts/validate.js` dál hlásí 88 ověřených záznamů.

## Co už v katalogu je

84 karet archivu Šechtl a Voseček (jen metadata a odkaz, licence „Volná licence nedoložena“) a 4 soubory na Wikimedia Commons s vyplněným náhledem:

- CC BY-SA 4.0: natáčení Návštěvníků, dva snímky, umístění jen na obec, interval 1980–1983
- CC BY-SA 4.0: evangelický kostel ve Strměchách, 7. 8. 1938, umístění na obec
- CC BY-SA 3.0: „Pelhřimov na staré fotografii“ (TIC PE), umístění jen na obec, rok neuveden

Přesnost: 11× ulice, 77× obec, 0× objekt. Rok jako jedno číslo má 13 položek, uzavřený interval 34, bez data 41. Mimo Pelhřimov je jen Strměchy. V názvech se objevují kostely, ulice, škola, náměstí, Dolní a Horní brána, Jihlavská brána (nárožní dům pod ní), Solní a Rynárecká brána (zbytky hradeb) a budovy firem Matějka a Kott u nádraží. Samotná nádražní budova v katalogu není.

## Co se zkoušelo otevřít

Cíl byl Perl (synagoga a masné krámy), nádraží, ulice, brány a obce s PSČ 393 01, pod českým i německým názvem Pilgram.

Z tohoto běhu i z druhého prostředí (stejný allowlist, 56 povolených domén, vesměs GitHub a infrastruktura Cursoru) končí HTTPS na archivech chybou TLS `SSL_ERROR_SYSCALL` dřív, než přijde stránka. Ověřeno na `commons.wikimedia.org`, `sechtl-vosecek.ucw.cz` a `www.pelhrimovsko.cz`. Stejně jsou mimo dosah Europeana, AKON (ÖNB), eSbírky, NPÚ (Památkový katalog a fotoarchiv), Kramerius, porta fontium, digi.ceskearchivy.cz, pelhrimovsko.cz, penoviny.cz a prochazka-pelhrimovem.cz.

Facebookové skupiny [Pelhřimov](https://www.facebook.com/share/g/19nwvTA5Qm/) a [Pelhřimovský okres](https://www.facebook.com/share/g/1Citg5pFrK/) se neotevřely. Doména `facebook.com` v allowlistu není, takže nešlo ani zjistit, jestli je obsah vidět bez přihlášení. Přihlášení ani cookies se nepoužívaly, nikdo se nekontaktoval.

Na GitHubu, který dostupný je, se hledaly zrcadla karet a datové sady (Šechtl, pohlednice, Wiki Loves Monuments, kehillot, katalog Hainz 1904, web průmyslového muzea). Žádná neobsahuje novou otevřenou kartu historické fotografie Pelhřimova nebo obce 393 01 s doloženou licencí a místem. Rešerše 322 archivních karet, která zůstala necommitnutá na Petrově Macu, v repozitáři není.

## Mezery v pokrytí

V `data/fotky.json` chybí samostatná položka pro:

- Perl, synagogu a masné krámy
- nádražní budovu (u nádraží jsou jen tovární budovy Matějka a Kott)
- obce PSČ 393 01 kromě Strměch: Bácovice, Bělá, Čelistná, Černov, Čížkov, Dehtáře, Dobrá Voda, Dubovice, Horní Ves, Jankov, Krasíkovice, Mezná, Moraveč, Nová Buková, Olešná, Ondřejov, Pavlov, Proseč pod Křemešníkem, Putimov, Střítež, Střítež pod Křemešníkem, Svépravice, Ústrašín, Velký Rybník, Vokov, Zachotín, Zajíčkov, Žirov a místní části Pelhřimova (Radětín, Benátky, Bitětice, Hodějovice, Houserovka, Lipice, Myslotín, Skrýšov, Starý Pelhřimov, Vlásenice a další)
- volný obraz u bran, ulic a náměstí (všechny šechtlovské karty mají `obrazek_url` i `nahled_url` null)

Brány a ulice, které už v názvech jsou, mají skoro vždy přesnost jen „obec“. Stanoviště fotografa u nich doloženo není.

## Stopy z PR #1, které tato fáze znovu neotevřela

Předchozí průchod je uvedl a do katalogu je nedal. Bez nového otevření karty zůstávají stopou, ne bodem na mapě:

- [edeska0049](https://sechtl-vosecek.ucw.cz/cml/edesky/edeska0049.html) — popis „Snad Pelhřimov?“, lokalizace neurčitá
- [deska0835](https://sechtl-vosecek.ucw.cz/cml/desky/deska0835.html) — „Pelhřimovsko“, pod obec to nestačí
- [deska6486](https://sechtl-vosecek.ucw.cz/cml/desky/deska6486.html) — mapa, ne fotografie místa
- [deska9365](https://sechtl-vosecek.ucw.cz/cml/desky/deska9365.html) — veduta
- [foto3455](https://sechtl-vosecek.ucw.cz/cml/fotografie/foto3455.html) — umělecký tisk
- Wikimedia Commons: snímek demolice synagogy a dva skeny označené „Pelhřimov (1944)“. PR #1 neuvádí jméno souboru a licence u nich nebyla uzavřená. Bez otevřené stránky souboru se nedají zapsat.
- Europeana v PR #1 nepřinesla ověřenou položku; API klíč se tenkrát nepoužil a teď na API není spojení.

Sběratelské nabídky se jako katalogové položky nepřidávaly.

## Až půjde síť na archivy

Nová položka patří do `data/fotky.json` jen s otevřenou kartou. `obrazek_url` a `nahled_url` smí vyplnit jen licence přesně `PD`, `CC0`, `CC BY` nebo `CC BY-SA` ve verzi 1.0, 2.0, 2.5, 3.0 nebo 4.0. Jinak obě URL null. Stejná fotografie z více zdrojů je jeden záznam, další odkazy patří do `poznamka`. Razítko pohlednice není datum snímku. U PDF se zapisuje strana. Když nejde určit ani obec, záznam nepatří na mapu a má přijít do samostatného seznamu kandidátů. Po doplnění znovu `node scripts/validate.js`.
