# Prompt za Cursor – bez crtica (–) i novi meta opis

Kopiraj sve ispod crte u Cursor.

---

Na `index.html` i `sr/index.html` makni sve crtice „–“ iz teksta, prema popisu niže. Mijenja se samo tekst, a dizajn, klase i linkovi ostaju isti. Gdje se isti tekst nalazi i u `FAQPage` JSON-LD-u, promijeni ga i tamo (mora biti identičan vidljivom tekstu).

## A) `index.html` (njemački)

| # | Gdje | Novi tekst |
|---|---|---|
| 1 | meta description + og:description + twitter:description | Schwimmkurs in Ingolstadt für Kinder und Erwachsene, auch mit Seepferdchen. Ohne Druck, in Ihrem Tempo. Dazu Kraulkurs, Privatunterricht und Personal Training. |
| 2 | Hero `.hero__kurz` | Für Kinder und Erwachsene, auch wenn Sie noch nie geschwommen sind. Ohne Druck, in Ihrem Tempo. Mit Stevan Stefanović, Schwimmtrainer mit über 15 Jahren Erfahrung. |
| 3 | Hero kartica, termini | „Montag bis Samstag“ i „16:00 bis 22:00 Uhr“ |
| 4 | H2 Leistungen | Schwimmkurs in Ingolstadt: Was passt zu Ihnen? |
| 5 | Odlomak ispod H2 | Ihr Kind soll sicher schwimmen lernen und das Seepferdchen schaffen? Sie möchten als Erwachsener keine Angst mehr im Wasser haben? Oder leichter und schneller kraulen? Als Schwimmlehrer gebe ich Schwimmunterricht in Ingolstadt, allein mit Ihnen oder in einer kleinen Gruppe. |
| 6 | Svi `aria-label` na karticama | „Mehr erfahren – …“ → „Mehr erfahren: …“ (npr. „Mehr erfahren: Kraulkurs & Technik“) |
| 7 | Kartica Personal Training | Ihr Personal Trainer in Ingolstadt: fitter, stärker und beweglicher, mit einem Plan, der zu Ihrem Alltag passt. |
| 8 | Kartica Massage & Regeneration | Entspannende Massage in Ingolstadt nach dem Sport oder einem langen Tag. Auf Wunsch komme ich zu Ihnen nach Hause. |
| 9 | Kartica Kinderturnen & Koordination | Kinderturnen: laufen, springen, balancieren. So werden Kinder sicherer in ihrem Körper. |
| 10 | Über mich, odlomak | …mit über 15 Jahren Erfahrung. Angst vor dem Wasser ist ganz normal. Bei mir gibt es keinen Druck. Wir sprechen zuerst kurz miteinander, dann finden wir den passenden Termin. |
| 11 | Lista „Warum“ | 1. stavka: „Allein oder in einer kleinen Gruppe, Sie entscheiden“. 2. stavka („Studierter Sportwissenschaftler mit viel Erfahrung“, ponavlja se s listom u Über mich) zamijeni s: „Ruhig und geduldig, auch bei Angst vor Wasser“ |
| 12 | Kontakt, H2 + odlomak | H2: „Ich freue mich auf Ihre Nachricht“. Odlomak: „Schreiben Sie mir oder rufen Sie an. Sie bekommen innerhalb von 24 Stunden eine Antwort, persönlich von mir.“ |
| 12b | FAQ 4 pitanje + odgovor | Pitanje: „Was ist, wenn mein Kind oder ich Angst vor Wasser haben?“ Odgovor: „Das ist ganz normal und kein Problem. Wir machen nichts, was Sie nicht wollen. Erst wenn Sie sich sicher fühlen, kommt der nächste Schritt. Im Privatunterricht kümmere ich mich nur um Sie oder Ihr Kind.“ |
| 13 | FAQ 2 odgovor | Nein. Schwimmen lernen als Erwachsener geht in jedem Alter, auch mit 50 oder 60, und auch das Kraulen. Wir gehen so langsam vor, wie es für Sie angenehm ist: im Einzelunterricht oder in einer kleinen Gruppe. |
| 14 | FAQ 5 odgovor | Das ist bei jedem anders. Es hängt davon ab, wie wohl Sie sich im Wasser fühlen und wie oft Sie üben. Erste Fortschritte merken die meisten schon nach wenigen Stunden. Im Privatunterricht geht es oft schneller, weil ich die ganze Zeit nur für Sie da bin. |
| 15 | FAQ 7 odgovor | Das hängt davon ab, ob Sie allein oder in einer Gruppe lernen und wie viele Stunden Sie möchten. Schreiben Sie mir kurz, dann bekommen Sie ein klares, persönliches Angebot. |
| 16 | FAQ 9 odgovor | Badesachen, ein Handtuch und, wenn Sie eine haben, eine Schwimmbrille. Mehr brauchen Sie nicht. |
| 17 | Footer, Trainingszeiten (na **svim** stranicama s tim footerom) | „Montag bis Samstag“ i „16:00 bis 22:00 Uhr“ |
| 18 | HTML komentar uz hero sliku | „Pexels-Lizenz – blau eingefärbt“ → „Pexels-Lizenz, blau eingefärbt“ |

## B) `sr/index.html` (srpski)

| # | Gdje | Novi tekst |
|---|---|---|
| 1 | meta description + og:description + twitter:description | Kurs plivanja u Ingolštatu za decu i odrasle, uz pripremu za Seepferdchen. Bez pritiska i vašim tempom. Uz to kraul, privatni časovi i personalni trening. |
| 2 | Hero `.hero__kurz` | Za decu i odrasle, čak i ako nikada niste plivali. Bez pritiska, vašim tempom. Sa Stevanom Stefanovićem, trenerom plivanja sa više od 15 godina iskustva. |
| 3 | Hero kartica, termini | „Ponedeljak do subote“ i „16:00 do 22:00“ |
| 4 | H2 Usluge | Kurs plivanja u Ingolštatu: šta vam odgovara? |
| 5 | Odlomak ispod H2 | Želite da vaše dete sigurno nauči da pliva i osvoji značku Seepferdchen? Kao odrasla osoba više ne želite da se plašite vode? Ili želite lakši i brži kraul? Držim časove plivanja u Ingolštatu, samo sa vama ili u maloj grupi. |
| 6 | Svi `aria-label` na karticama | „Saznaj više – …“ → „Saznaj više: …“ |
| 7 | Kartica Personalni trening | Vaš personalni trener u Ingolštatu: u boljoj formi, jači i pokretljiviji, uz plan koji odgovara vašoj svakodnevici. |
| 8 | Kartica Masaža i regeneracija | Opuštajuća masaža u Ingolštatu posle sporta ili dugog dana. Po želji dolazim kod vas kući. |
| 9 | Kartica Gimnastika i koordinacija za decu | Gimnastika za decu: trčanje, skakanje, ravnoteža. Tako deca postaju sigurnija u svom telu. |
| 10 | O meni, odlomak | …sa više od 15 godina iskustva. Strah od vode je sasvim normalan. Kod mene nema pritiska. Prvo kratko porazgovaramo, a onda nađemo termin koji vam odgovara. |
| 11 | Lista „Zašto“ | 1. stavka: „Sami ili u maloj grupi, vi birate“. 2. stavku („Diplomirani sportski naučnik sa puno iskustva“) zamijeni s: „Mirno i strpljivo, i kada postoji strah od vode“ |
| 12 | Kontakt, H2 + odlomak | H2: „Radujem se vašoj poruci“. Odlomak: „Pišite mi ili me pozovite. Odgovor dobijate u roku od 24 sata, lično od mene.“ |
| 12b | FAQ 4 pitanje + odgovor | Pitanje: „Šta ako se ja ili moje dete plašimo vode?“ Odgovor: „To je sasvim normalno i nije problem. Ne radimo ništa što ne želite. Tek kada se osećate sigurno, idemo na sledeći korak. Na privatnim časovima posvećen sam samo vama ili vašem detetu.“ |
| 12c | FAQ 5 pitanje | „Koliko vremena treba da naučim da plivam?“ (odgovor iz reda 14) |
| 13 | FAQ 2 odgovor | Niste. Plivanje se kao odrasla osoba može naučiti u svakom uzrastu, i sa 50 ili 60 godina, pa i kraul. Idemo onoliko polako koliko vam prija: na individualnim časovima ili u maloj grupi. |
| 14 | FAQ 5 odgovor | To je kod svakoga drugačije. Zavisi od toga koliko se prijatno osećate u vodi i koliko često vežbate. Prvi napredak većina primeti već posle nekoliko časova. Na privatnim časovima često ide brže, jer sam sve vreme samo uz vas. |
| 15 | FAQ 7 odgovor | Zavisi od toga da li učite sami ili u grupi i koliko časova želite. Pišite mi ukratko i dobićete jasnu, ličnu ponudu. |
| 16 | FAQ 9 odgovor | Kupaći, peškir i, ako imate, naočare za plivanje. Ništa više vam ne treba. |
| 17 | Footer, radno vreme (na **svim** srpskim stranicama s tim footerom) | „Ponedeljak do subote“ i „16:00 do 22:00“ |
| 18 | HTML komentar uz hero sliku | isto kao DE |

## Provjera

- Na `index.html` i `sr/index.html` više nema nijedne crtice „–“ (ni `&ndash;`) u vidljivom tekstu, meta opisima ni JSON-LD-u. U `<title>` ostaje „|“.
- Ako sam neku crticu propustio u popisu, zamijeni je zarezom, dvotočkom ili točkom, kako se rečenica najprirodnije čita, i javi mi koje si sam promijenio.
- `FAQPage` JSON-LD je identičan vidljivom FAQ-u i validan je JSON.
- Na 390 px nema horizontalnog scrolla.
- Commit: „Texte DE/SR ohne Gedankenstriche, neue Meta-Beschreibung“ i push.
