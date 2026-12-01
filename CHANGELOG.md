# Changelog

## Vydání 41 - 1. 12. 2026 - RELEASE `0b576a6ef06c957ec3b518434c5cde2bb4acefc1`
- Kontrola po v40 (živě 2e3ae95, ověřeno): 8 stránek (úvod, Denní péče, Dárky, deo, Atlas, Můj příběh, hledání, košík)
  × 390/768/1024/1440 px + krok-1 pokladny, přidání do košíku z dvousloupcového produktu, popover. Bez přetečení, bloky vrstvy na místě.
- Oprava staršího nálezu: rejstřík kapitol na 768-991 px s menší mezerou (20 px). Na 768 px se 8 kapitol deo nevešlo
  (804 px v 707) a „Hodnocení“ bylo uříznuté na okraji. Teď 707/707, od 992 px beze změny.

## Vydání 40 - 1. 12. 2026 - RELEASE `2e3ae9599972a18163db6aeda801b962f9fb7cdf`
- Tablet 768-1199 px (audit body 3, 4, 5):
  - Hlavička v jedné řadě: logo, hledání (dřív 140 px, teď až 440 px), účet a košík. Dřív ikony spadly pod logo.
  - Menu: užší mezery, 13 px. 992+ se vejde všech 8 položek; 768-991 se schová „Prodejní místa“ (je v patičce), zbytek se vejde.
  - Produkt ve dvou sloupcích (fotka | nákupní sloupec) od 768 px, dřív cena až pod 1100 px vysokou fotkou.
- Okno košíku: úprava z mobilu platí na všech šířkách. Od 768 px popover pod ikonou: poznámka o dopravě a tlačítko
  v toku (dřív text přes množství), linka místo stínu; 768-991 px popover místo celostránkového panelu na najetí myší.
- Ověřeno 390 (produkt, menu, hledání, košík), 768/900/1024/1199/1440 px (úvod, Denní péče, deo, košík s 1 a 2 položkami,
  hover košíku, cena v hlavičce), bez přetečení. Mobil beze změny (pravidla < 768 px stejná).

## Vydání 39 - 29. 11. 2026 - RELEASE `d1b33883b6fba920d5a5469331e642c626f472d6`
- Úvod: pod pilíři byla dvojitá linka (spodní okraj pilířů + horní okraj vánočního bloku), tlustší a tmavší než linka nad nimi.
  Vánoční blok už horní linku nemá. Ověřeno 390/768/1024/1440 px: nad i pod pilíři jedna 1px linka `--eli-border` přes celou šířku.

## Vydání 38 - 29. 11. 2026 - RELEASE `f24c7dd4d377f8ebd0f88d962b24d1b581cbe221`
- Hodnocení na úvodu: jen recenze zákazníků. Odpověď Eli (Shoptet `.admin-response`, `gridRatingReaction`) se brala jako další recenze.
- Karty produktů (úvod, kategorie): tlačítka jedné řady na stejné výšce (cena + tlačítko dole v kartě).
- Měrná cena „/ 1 ks“ a „/ 1 balení“ (sady, balíčky) skrytá na kartách i v detailu (`unitPriceTidy`); „/ 1 g“ zůstává.
- Ověřeno 390/768/1024/1440 px (úvod, Denní péče, detail sady a deo), hover košíku, mobilní menu.

## Vydání 37 - 29. 11. 2026 - RELEASE `4cb6ec024f7ff875afb01af437d1ae19d5d9ec7f`
- Vánoční blok: úvodní věta podle Kuby: „Obdaruj své blízké kouskem kosmetiky z mé dílny, čerstvě vyrobené a voňavé.
  Poslední balíčky odesílám 16. 12., ať dorazí pod stromeček včas.“ (tykání; rok bez data jen první věta). Odstavec max. 640 px.
  Mezikrok ab20e24 („Vyber dárek…“) se nevydal. Ověřeno 390/768/1024/1440 px, bez přetečení.

## Vydání 36 - 29. 11. 2026 - RELEASE `657c88aa493be44b456dcc83ae0ca53374ba30fc`
- Úvodní stránka: sezónní blok „Dárky z mé dílny“ před „Kde začít“ (`giftsBlock`, staví ho vrstva, v adminu nic).
  Karty = Shoptet karty z kategorie Dárky (načtené živě, bez poukazu a bez všeho, co není „Skladem“, max 4, bez odznaků),
  pod nimi řádek s Dárkovým poukazem. Každý rok 1. 11.-22. 12.; po dni posledního odeslání jen poukaz („Balíček už nestihnu poslat. Poukaz ano.“).
- Vánoční řádek v liště je teď roční: datum z `T.xmasLast[rok]`; rok bez data = žádné datum v liště ani v bloku.
- `homepagePicks` bere jen produktový blok, který nesedí v jiném slotu (aby si nevzal karty dárků).
- Ověřeno 390/768/1024/1440 px, přidání do košíku z bloku (AJAX, bez přesměrování), simulace 16. 12., 18. 12., 23. 12., 31. 10. a roku bez data.

## Vydání 35 - 29. 11. 2026 - RELEASE `4af729e2449802a678edb0a5ee47b8e988110c31`
- Informační lišta: nad dopravou zdarma „Na Vánoce odesíláme naposledy 16. 12.“ s ikonou Lucide gift (`T.xmas`).
  Do 16. 12. včetně (datum v prohlížeči, `T.xmasUntil`), pak zmizí sama a zůstane jen doprava. Mobil 2 řádky, od 768 px jeden.
  Ověřeno 390 (scroll, menu, hledání, košík), 768, 1024, 1440 px. Košík a pokladna lištu nemají (jako dřív).

## Vydání 34 - 29. 11. 2026 - RELEASE `7898e6e977b7728e2ac0e5e1f998de3503d52108`
- Pokladna, krok Doprava & platba: když je předvybraná doprava s výdejním místem (GLS box, Zásilkovna, Balíkovna) a místo chybí,
  „Pokračovat“ otevře výběr místa Shoptetu místo červené chyby „Odběrné místo … nebylo vybráno“. Chybějící volba je vidět jako
  tlačítko „Vybrat výdejní místo“ (`pickupGuard`, `T.pickupChoose`). Po výběru místa jde „Pokračovat“ normálně dál.
  Ověřeno 390 px (GLS box) a 1440 px (Zásilkovna), průchod do kroku 2. Dopravu, ceny ani objednávku nemění.

## Vydání 33 - 28. 11. 2026 - RELEASE `29b162e29a1bf858c861f91f3911c004470bd327`
- Desktop: košík v hlavičce s produkty - odznak počtu kusů byl přes první číslici ceny („119 Kč“ nešlo přečíst). Odznak je teď v rohu tašky,
  cena má vlastní místo (ověřeno 1440 px, i s „12“ a „1 234 Kč“). Mobil beze změny (pravidlo jen od 768 px).

## Vydání 32 - 28. 11. 2026 - RELEASE `ea76d974e4e28eda0992ac6a81850fd3519d3c88`
- Oprava regrese z vydání 27/29 (mobil): při otevřeném okně košíku, hledání, přihlášení nebo menu (`user-action-visible`, `navigation-window-visible`)
  je hlavička zase nahoře (ne posunutá o lištu) a spodní lišta „Do košíku“ se schová. Předtím zakrývala tlačítko „Pokračovat do košíku“ v okně košíku.
- Okno košíku na mobilu: produkt jako řádek seznamu (fotka 64 px, název PT Serif, cena, množství, křížek), poznámka k dopravě zdarma nad tlačítkem,
  tlačítko „Pokračovat do košíku“ přes celou šířku. Desktop beze změny.

## Vydání 31 - 28. 11. 2026 - RELEASE `50743f4d25cc4762f9834b612232f1a57ab488cc`
- Rámeček u ceny produktu: „Doprava zdarma při nákupu **od** 600 Kč“, stejně jako lišta. Shoptet má dopravu zdarma od 600 Kč včetně
  (Nastavení > Způsoby dopravy; potvrzuje i košík: 119 Kč + „ještě 481 Kč“). Obsahuje i vydání 30 (ikona a text lišty).

## Vydání 30 - 28. 11. 2026 - RELEASE `606809e8da9f0cb81af6421718c1516d34e3a707`
- Informační lišta: ikona Lucide truck-electric a kratší text „Doprava ZDARMA při nákupu od 600 Kč“ (Kuba). Na mobilu (360/390 px) i desktopu na jeden řádek.
  Text je v `T.infoBar`; lištu teď vždy staví vrstva.

## Vydání 29 - 28. 11. 2026 - RELEASE `3c2e8507e6b541be4d2dca666b5725d612915861`
- Informační lišta je na mobilu zase úplně nahoře, nad názvem, košíkem a menu (jak ji měl Kuba dřív). Pevná hlavička Classicu jede pod ní
  (`--eli-bar-off` = výška lišty minus scroll); po odscrollování je hlavička nahoře jako dřív. Výšku lišty hlídá ResizeObserver (zalomení po načtení písma).
  V košíku a pokladně lišta není. Desktop beze změny.

## Vydání 28 - 28. 11. 2026 - RELEASE `4109000ba78978e105ca66c520fceeb44b219de5`
- Úklid po odstranění starých skriptů ze Shoptetu: pryč pravidlo skrývající slide-up SmartEmailingu (loader smazán ze Zápatí, archiv `snippets/smartemailing-slideup-archived.html`).
  Informační lištu vycentruje a omezí šířkou vrstva sama, takže starý `<style>` „NM topbar“ v Záhlaví jde smazat.
- Spodní lišta produktu na mobilu: první stav hned při načtení (nečeká na IntersectionObserver).
- Úvodní stránka (obsah Titulní strany): záložní HTML hodnocení = 7 hodnocení a 3 nejnovější; loga médií zůstávají odkazy pro čtečky (bez `role="img"`, popisek „… - článek o nás“).

## Vydání 27 - 28. 11. 2026 - RELEASE `aa758e1083c91f73bfd67c981f0fb1da12436421`
- Informační lišta „Doprava & dárek ZDARMA nad 600 Kč“ je vidět i na mobilu (pod pevnou hlavičkou). Starý skript v patičce ji na mobilu schovával
  (třídu Classicu `top-menu-trigger-visible` četl jako otevřené menu). Vrstva ji drží statickou (`infoBar` + CSS `!important`) a umí ji i vytvořit,
  takže starý skript v Zápatí jde smazat. V košíku a pokladně je lišta skrytá.
- Produkt na mobilu a tabletu: lišta s názvem, cenou a „Do košíku“ je dole vidět hned od první obrazovky, dokud není vidět skutečné tlačítko.
- Název produktu normálním písmem (bez kapitálek), jako v kartách a dlaždicích.
- Zápisník na úvodní stránce až od 2 článků. Testovací článek skrytý v Shoptetu.

## Vydání 26 - 28. 11. 2026 - RELEASE `7dbb7f9ef0208d3c1a6b29a163c25207a1bcac98`
- Úvodní stránka, „Vyber si podle chvíle“: editorial dlaždice. Fotka bez zeleného pruhu, pod ní název v PT Serif 24 px (bez kapitálek) a tenká šipka Lucide.
  Celá dlaždice je jeden odkaz. Hover jen na zařízeních s myší: fotka 1.03 (ořez přes clip-path, bez wrapperu) a šipka +4 px, 250 ms. Reduced motion bez animace, focus = linka kolem dlaždice.
  Mobil: pod sebou, fotky 3:2, žádný carousel. Od 768 px tři čtverce vedle sebe (mezera 28, od 1100 px 32).
- Pořadí dlaždic: Denní péče, Rituály, Dárky (obsah Titulní strany v Shoptetu, `home.html`).

## Vydání 25 - 28. 11. 2026 - RELEASE `1e3a37de3ec2c2dfb49969923a13a7af9058ce5a`
- Úvodní stránka, Hodnocení obchodu: JS `homepageRatings` načte z `/hodnoceni-obchodu/` průměr, počet a 3 nejnovější hodnocení
  (text beze změny, jméno jako „Eva K.“). Nové hodnocení se na úvodní stránce objeví samo. Statické HTML v bloku zůstává jako záloha.

## Vydání 24 - 22. 11. 2026 - RELEASE `90fc114dc07980c3e2f0b1759a05cb90968285c4`
- Patička: sloupce začínají na stejné hraně jako logo v hlavičce a copyright (Classic nechával vlevo 275 px pro logo, které je skryté).
  Prázdná buňka „Instagram“ v patičce schovaná (fotky jsou v pruhu nad patičkou).
- Atlas: generátor snese kapitolu bez krátkého popisu / Co umí / úvodu; návod `docs/ATLAS.md`.

## Vydání 23 - 22. 11. 2026 - RELEASE `b06f2e57bb8ea4118d5b438511dede705de71e1a`
- Atlas, Výrobky: výrobek je vidět (ikona, název, krátký popis, Co umí), zbytek pod tlačítkem „Rozbalit více info“ / „Sbalit“.
  Oprava vydání 22: editor Shoptetu z `<summary>` vyhodil nadpis a na webu zbylo jen „Details“. V `<summary>` jsou teď jen textové `<span>`.

## Vydání 22 - 22. 11. 2026 - RELEASE `b1086bab582f8e3332489061c8553e16755c4bab`
- Atlas: kapitoly ve Výrobcích se rozbalují (`<details>`, otevře je i odkaz/QR na kapitolu nebo místo v ní), v Surovinách abeceda nahoře
  (česká, písmena s hesly odkazují na `#pismeno-…`), tab Jak číst INCI zapnutý (text schválil Kuba). Taby se na mobilu zalomí do dvou řádků.

## Vydání 21 - 22. 11. 2026 - RELEASE `ad80e934d23f12c11c2b6ea1e5b3afa305d4126a`
- Atlas surovin jako kniha ve 4 tabech (JS `atlasTabs`, řízené `#hash`): Co je uvnitř (dlaždice typů, hotové vedou na kapitolu, ostatní „Připravuji“),
  Výrobky (kapitola na typ: Proč bez sody, Z čeho, Vůně, odkazy do e-shopu), Suroviny (rejstřík A-Z s „Kde ji používám“), Jak číst INCI (připraveno, čeká na schválení textu).
- Texty doslova z deo popisů, rozdělené na „co to je“ (about) a „proč tady“ (why). `#deodorant`, `#zinek`, `#vyrobky` vedou přímo na místo.
- Patička: „Atlas surovin“ v menu Informace pro vás.

## Vydání 20 - 22. 11. 2026 - RELEASE `175742dd8b8c5d34049ca2fcee0ce029618e357b`
- Atlas surovin: nová stránka `/atlas-surovin/` (Shoptet stránka id 793), přesměrování 301 `/uvnitr/` a `/UVNITR/` -> `/atlas-surovin/` (QR z etiket).
  Rozcestník „Co držíš v ruce?“ = 8 typů výrobků (`<details>`), uvnitř varianty jako pilulky (deo na `#co-je-uvnitr`); `/atlas-surovin/#balzam` otevře typ (JS `atlasHash`).
  Kapitoly: 10 surovin z deodorantů + kapitola Vůně (texty doslova z deo popisů). Data `data/products.json` + `data/ingredients.json`, HTML generuje `node modules/atlas/build.mjs`.
- Nové ikony Lucide: hexagon, wheat, gem, citrus, chevron-down (tah 1,6 jako ostatní).

## Vydání 19 - 17. 11. 2026 - RELEASE `6f0c24423ceadfd633c91213831f05d2125cd49a`
- Karty produktů: stav skladu 14 px / 500, počet kusů 13 px / 400 tlumeně (detail zůstává 16 / 14).

## Vydání 18 - 17. 11. 2026 - RELEASE `7191c866b3900dc72ddc62be18e0ac8cf3e9afe2`
- Dostupnost: stav 16 px, počet kusů ze Skladového hospodářství 14 px tlumeně vedle. Backlog: mobilní menu podle flow-nutrition.cz (Kuba má screenshoty).

## Vydání 17 - 17. 11. 2026 - RELEASE `aa14a3e9233eaf340e0e7c14c1af629aa81a1920`
- Mobilní menu bez obrázků/ikon kategorií (kompaktní); desktop a pilulky podkategorií beze změny.

## Vydání 16 - 17. 11. 2026 - RELEASE `eed4e8b562a226ae2ac123a9fbd9a4873d2d4b97`
- Vlastní liniové ikony typů produktů (`img/icons/products/`: deodorant, peeling, šampuk, mýdlo, balzám, sůl, bomba, maska) místo fotek v pilulkách podkategorií i v rozbalovacím menu (podle URL; fotky v adminu zůstávají jako záloha). Pilulky už neořezávají text.

## Vydání 15 - 17. 11. 2026 - RELEASE `03fbe9ddb96ec2f834971d0f98c99d082781b039`
- Peeling: „vydrží 2-3 měsíce“ (stejný styl jako ostatní). HANDOFF a CLAUDE aktualizované.

## Vydání 14 - 17. 11. 2026 - RELEASE `36b52f73c4dabc499538559a0e29344ca58aa3fa`
- Produkt: výdrž u ceny i pro peeling, balzám, šampuk a masku (podle názvu, ne u dárkových sad). Rejstřík jen u popisů s kapitolami H2.

## Vydání 13 - 17. 11. 2026 - RELEASE `5db69945bd9de853e61f95c0e4fb91e84e328564`
- Produkt: rejstřík nad popisem (kapitoly popisu, Hodnocení, Diskuze; aktivní položka podtržená při scrollu, na mobilu posuvný). Diskuze zase viditelná.

## Vydání 12 - 17. 11. 2026 - RELEASE `a22de4687d714ec2f02a2f705c5536ca622a616f`
- Produkt: hodnocení vždy viditelné pod popisem (čtení i přidání, odkaz u hvězdiček na něj skočí); rámeček jen „Doprava zdarma při nákupu nad 600 Kč“.

## Vydání 11 - 17. 11. 2026 - RELEASE `03598e3b29f03c2afd4f979d21d772b9e0fe1e47`
- Produkt: cena těsně nad košíkem (u deo „vydrží zhruba 2 měsíce“ z FAQ), rámeček Doprava a dárek zdarma nad 600 Kč s ikonou truck-electric, pod ním dostupnost a tři pilíře z úvodní stránky.
- Nový token `--eli-gold` (#A87C2A) jen pro hvězdičky hodnocení.

## Vydání 10 - 17. 11. 2026 - RELEASE `a0dc9bc1fc6804518629896b605a834e3083f0af`
- Produkt: pořadí nákupního sloupce podle e-commerce praxe (název, hvězdy, cena, krátký popis, Detailní informace, další vůně, dostupnost, košík) + pod tlačítkem „Doprava a dárek zdarma nad 600 Kč“ (ikona Lucide gift).

## Vydání 9 - 17. 11. 2026 - RELEASE `4bb285c5a73b1a606a2c82275106ac911ac2a1d6`
- Produkt: Detailní informace pod krátkým popisem; náhledy fotek 3:4 z plné fotky (bez bílých pruhů ze čtvercového náhledu Shoptetu).

## Vydání 8 - 17. 11. 2026 - RELEASE `53adf3cef3a6494aa836b998224f66fbf5df019b`
- Produkt: krátký popis hned pod názvem (všechny produkty), přepínač vůní deodorantů těsně nad Přidat do košíku.

## Vydání 7 - 17. 11. 2026 - RELEASE `383719ea64590ef1af3c05c63dddd9d14fa87653`
- Produkt (desktop): fotka i název o 24 px níž pod drobečkovou navigací. Pryč měření z vydání 6 (příčina byly fotky 4:5 doplněné Shoptetem bílými pruhy; fotky produktů nahrávat 3:4).

## Vydání 6 - 17. 11. 2026 - RELEASE `8eb0036a9ef1a4d9d2097c2a22fe91dfe6a79ee9`
- Produkt: název se zarovnává s horní hranou fotky měřením (Safari měl pravý sloupec o ~30 px výš než Chrome).

## Vydání 5 - 17. 11. 2026 - RELEASE `ee8d0a98d0e8fd9137820874c8f69db9b5d5afce`
- Deodoranty: pryč štítky Bez sody / Papírová tuba / Ručně v malých várkách, jsou jako odrážky v krátkém popisu (Shoptet, 4 produkty).
- Produkt: nadpis opticky zarovnaný s horní hranou fotky na desktopu.
- Úvodní stránka: výběr produktů = skupina Produkty > Titulní strana (deo Před bouřkou, peeling mandle, balzám měsíček, šampuk citron).

## Vydání 4 - 16. 11. 2026 - RELEASE `17e1d95b36c93d7709216f80edeaf418f71f718d`
- Kde začít: tři čtvercové dlaždice s názvem na fotce (celá dlaždice je odkaz), bez podkategorií; mobil posuvný pás.

## Vydání 3 - 16. 11. 2026 - RELEASE `385d0e610d2eed822b6e45447f850909c8dc3e9e`
- Mobil: pryč plovoucí linka pod horní lištou (spodní okraj pevné hlavičky nulové výšky), na všech stránkách.

## Vydání 2 - 16. 11. 2026 - RELEASE `ff74589cfe03b4636f703cb9b1bb6b71823fb64c`
Opravy po vydání 1 (podle Kuby z iPhonu). Od teď se vydává v admin > Vzhled a obsah > Editor > HTML kód > Záhlaví.
- Lepicí lišta Do košíku je skrytá úplně (na iOS z ní vykukovala linka).
- Kategorie: řazení bez šedé plochy, podkategorie jako čitelné pilulky (celý název).
- Košík na mobilu: název kroku místo loga, nepřekrývají se.

## Vydání 1 - 16. 11. 2026 - RELEASE `6a7c0a278ae623eb955919eed25cc1b4799ed983`
Přepnutí ze Stepu na Classic s celou vrstvou (Kuba klikl na Zveřejnit v Návrháři).
- 16. 11.: produktová stránka deodorantů (všechna 4 dea): moduly popisu z H2/H3, přepínač atmosfér, odznaky, Doplň si, lepicí lišta Do košíku, hvězdy až s hodnocením.
- 16. 11.: loader v záhlaví konceptu Classic (Návrhář, RELEASE prázdné), blok úvodní stránky v Titulní strana > Popis (skrytý).
- 16. 11.: globální vrstva Classic (tokeny šablony, hlavička, jedno menu, ikony Lucide, karty 1:1, Skladem, patička, mobil).
- 16. 11.: úvodní stránka po review: fotky kategorií (dočasně produktové), nové ikony pilířů, Zápisník z rubriky /nase-novinky/.
- Hero z originální fotky, varianta A (upravené pozadí, bez boxu) vybrána 15. 11.
- Základ: loader s náhledem přes `?eli=`, tokeny, self-hosted fonty (PT Serif, Poppins, Raleway).
- Úvodní stránka: hero s textem vedle Eli, kategorie, Eliin výběr (nativní blok produktů), pilíře, Jsem Eli,
  hodnocení obchodu, média, Instagram pruh nad patičkou.
