# Prompt za Cursor – novi tekstovi početne stranice (DE + SR)
Jednostavno, prijateljski, odgovara na pitanja iz glave + SEO. Ovaj prompt zamjenjuje prethodni.

Kopiraj sve ispod crte u Cursor (Agent mode).

---

## Način rada – VAŽNO

Pročitaj cijeli dokument, ali **radi korak po korak**. Nakon svakog koraka stani, napiši kratko što si promijenio i čekaj da ti kažem „dalje“.

1. **Korak 1 – dio A (njemačka stranica `index.html`):** svi tekstovi, 10 FAQ pitanja i `FAQPage` JSON-LD. Ništa na srpskoj stranici.
2. **Korak 2 – dio B (srpska stranica `sr/index.html`):** isto kao korak 1, prema srpskom tekstu.
3. **Korak 3 – dio C:** meta/OG/Twitter opisi, Seepferdchen u schemi, adresa u footeru (obje stranice). Zatim cijela „Provjera na kraju“.

**Ne commitaj i ne pushaj** dok ne završiš korak 3 i dok ti ne potvrdim. Kreni sada s korakom 1.


Na `index.html` i `sr/index.html` zamijeni tekstove prema ovom dokumentu. **Dizajn, klase, linkove i gumbe ne mijenjaj.** Jedina promjena strukture: FAQ sada ima **10 pitanja** umjesto 6. Dodatna pitanja napravi istim HTML-om kao postojeća.

Ne diraj: H1, `<title>`, slogan, tekst na gumbima, formu (osim teksta iznad nje), footer.

Nakon zamjene:
1. `FAQPage` JSON-LD na obje stranice mora biti **identičan** novom vidljivom FAQ-u (10 pitanja, isti tekst).
2. Ako neki tekst postoji i u JSON-LD `description` polju, uskladi ga.
3. Provjeri da se na 390 px i 1440 px nijedna kartica ne lomi ružno.
4. Commit (tek nakon koraka 3 i moje potvrde): „Homepage DE/SR: einfache Texte mit Keywords“.

---

## A) NJEMAČKA – `index.html`

### Hero
**Kratki tekst ispod slogana (`.hero__kurz`):**
> Schwimmkurs in Ingolstadt für Kinder und Erwachsene – auch wenn Sie noch nie geschwommen sind. Ohne Druck, in Ihrem Tempo. Mit Stevan Stefanović – Schwimmtrainer mit über 15 Jahren Erfahrung.

### Leistungen
**H2:**
> Schwimmkurs in Ingolstadt – was passt zu Ihnen?

**Odlomak ispod H2:**
> Ihr Kind soll sicher schwimmen lernen – vielleicht bis zum Seepferdchen? Sie möchten als Erwachsener keine Angst mehr im Wasser haben? Oder leichter und schneller kraulen? Ich gebe Schwimmunterricht in Ingolstadt – allein mit Ihnen oder in einer kleinen Gruppe.

**Kartice** (naslovi ostaju isti, mijenja se samo tekst):

| Kartica | Novi tekst |
|---|---|
| Kraulkurs & Technik | Sie können schon schwimmen, aber es ist anstrengend? Ich zeige Ihnen Schritt für Schritt, wie Kraulen leicht wird. |
| Privatunterricht | Nur Sie und ich. Ideal, wenn Sie nervös sind oder schnell vorankommen möchten. |
| Triathlon-Schwimmtraining | Für Ihren ersten oder nächsten Triathlon: ruhiger atmen, kraftsparend kraulen, entspannt im See. |
| Personal Training | Ihr Personal Trainer in Ingolstadt: fitter, stärker und beweglicher – mit einem Plan, der zu Ihrem Alltag passt. |
| Massage & Regeneration | Entspannende Massage in Ingolstadt – nach dem Sport oder einem langen Tag. Auf Wunsch komme ich zu Ihnen nach Hause. |
| Kinderturnen & Koordination | Kinderturnen in Ingolstadt: laufen, springen, balancieren – so werden Kinder sicherer in ihrem Körper. |

### Über mich
**H2 ostaje:** „Suchen Sie einen zuverlässigen Schwimmtrainer in Ingolstadt?“

**Odlomak:**
> Ich bin Stevan Stefanović, Schwimmtrainer und Sportwissenschaftler mit über 15 Jahren Erfahrung. Angst vor dem Wasser ist ganz normal – bei mir gibt es keinen Druck. Wir sprechen zuerst kurz miteinander, dann finden wir den passenden Termin.

**Kratka lista (3 stavke):**
- Studierter Sportwissenschaftler (Master)
- Über 15 Jahre Erfahrung
- Ich spreche Deutsch und Serbisch

### Warum
**H2:**
> Warum Schwimmen lernen mit Stevan?

**Lista (5 stavki):**
- Allein oder in einer kleinen Gruppe – Sie entscheiden
- Studierter Sportwissenschaftler mit viel Erfahrung
- Für Kinder, Erwachsene und Triathleten
- Auf Deutsch oder Serbisch
- Abends in Hallenbädern in Ingolstadt

### So einfach geht's (3 koraka: naslov + kratki tekst)
1. **Schreiben Sie mir** – per WhatsApp oder Formular. Fragen kostet nichts.
2. **Kurz sprechen** – Sie erzählen mir, was Sie möchten.
3. **Ab ins Wasser** – ich bin die ganze Zeit bei Ihnen.

### Kontakt
**H2:**
> Schwimmkurs in Ingolstadt anfragen

**Odlomak:**
> Fragen kostet nichts. Sie bekommen innerhalb von 24 Stunden eine Antwort – persönlich von mir.

### FAQ
**H2 ostaje:** „Häufige Fragen“

**Uvodni tekst:**
> Hier sind die Fragen, die mir am häufigsten gestellt werden. Ihre Frage fehlt? Rufen Sie einfach an oder schreiben Sie mir.

**10 pitanja i odgovora:**

1. **Ich kann gar nicht schwimmen. Geht das trotzdem?**
   Ja, genau dafür ist der Schwimmkurs da. Wir fangen ganz von vorne an: erst ans Wasser gewöhnen, dann die ersten Bewegungen. Sie müssen nichts können.

2. **Bin ich zu alt, um schwimmen zu lernen?**
   Nein. Schwimmen lernen als Erwachsener geht in jedem Alter – auch mit 50 oder 60, und auch das Kraulen. Wir gehen so langsam vor, wie es für Sie angenehm ist – im Einzelunterricht oder in einer kleinen Gruppe.

3. **Ab welchem Alter kann mein Kind mitmachen?**
   Meist sind Kinder mit 5 bis 6 Jahren bereit für einen richtigen Schwimmkurs. Wichtiger als das Alter ist aber, was Ihr Kind schon kann. In einem kurzen Gespräch klären wir, ob es bereit ist. Auf Wunsch bereite ich Ihr Kind auch auf das Seepferdchen vor.

4. **Ich habe (oder mein Kind hat) Angst vor Wasser. Was nun?**
   Das ist ganz normal und kein Problem. Wir machen nichts, was Sie nicht wollen. Erst wenn Sie sich sicher fühlen, kommt der nächste Schritt. Im Privatunterricht sind Sie dabei ganz allein mit mir.

5. **Wie lange dauert es, bis ich schwimmen kann?**
   Das ist bei jedem anders – es hängt davon ab, wie wohl Sie sich im Wasser fühlen und wie oft Sie üben. Erste Fortschritte merken die meisten schon nach wenigen Stunden. Im Privatunterricht geht es oft schneller, weil ich die ganze Zeit nur für Sie da bin.

6. **Mein Kind war schon im Schwimmkurs und kann es immer noch nicht. Warum?**
   Das passiert öfter, als man denkt, und ist kein Grund zur Sorge. Jedes Kind lernt in seinem eigenen Tempo, und in großen Gruppen bleibt für das einzelne Kind oft wenig Zeit. In kleinen Gruppen oder im Einzelunterricht kann ich genau dort weitermachen, wo Ihr Kind gerade steht.

7. **Was kostet ein Schwimmkurs in Ingolstadt?**
   Das hängt davon ab, ob Sie allein oder in einer Gruppe lernen und wie viele Stunden Sie möchten. Schreiben Sie mir kurz – Sie bekommen ein klares, persönliches Angebot.

8. **Wo und wann ist das Training?**
   Montag bis Samstag zwischen 16 und 22 Uhr, in Hallenbädern in Ingolstadt. Auch aus Gaimersheim, Kösching oder Manching sind Sie schnell da. Den genauen Ort sage ich Ihnen bei der Terminbestätigung.

9. **Was muss ich mitbringen?**
   Badesachen, ein Handtuch und – wenn Sie eine haben – eine Schwimmbrille. Mehr brauchen Sie nicht.

10. **Muss ich mich sofort festlegen?**
    Nein. Ihre Anfrage ist nur eine Anfrage. Fest wird es erst, wenn wir zusammen einen Termin ausgemacht haben.

### Alt tekst
Slika na startnom bloku: `Schwimmlehrer Stevan Stefanović auf dem Startblock im Hallenbad`

---

## B) SRPSKA – `sr/index.html`
Latinica, ekavica, „vi“ malim slovom, „Ingolštat“.

### Hero
**`.hero__kurz`:**
> Kurs plivanja u Ingolštatu za decu i odrasle – čak i ako nikada niste plivali. Bez pritiska, vašim tempom. Sa Stevanom Stefanovićem – trenerom plivanja sa više od 15 godina iskustva.

### Usluge
**H2:**
> Kurs plivanja u Ingolštatu – šta vam odgovara?

**Odlomak:**
> Želite da vaše dete sigurno nauči da pliva – možda i do značke Seepferdchen? Kao odrasla osoba više ne želite da se plašite vode? Ili želite lakši i brži kraul? Držim časove plivanja u Ingolštatu – samo sa vama ili u maloj grupi.

**Kartice:**

| Kartica | Novi tekst |
|---|---|
| Kraul i tehnika | Već plivate, ali vam je naporno? Korak po korak vam pokazujem kako kraul postaje lak. |
| Privatni časovi | Samo vi i ja. Idealno ako ste nervozni ili želite brže da napredujete. |
| Plivanje za triatlon | Za vaš prvi ili sledeći triatlon: mirnije disanje, kraul bez trošenja snage, opušteno u jezeru. |
| Personalni trening | Vaš personalni trener u Ingolštatu: u boljoj formi, jači i pokretljiviji – uz plan koji odgovara vašoj svakodnevici. |
| Masaža i regeneracija | Opuštajuća masaža u Ingolštatu – posle sporta ili dugog dana. Po želji dolazim kod vas kući. |
| Gimnastika i koordinacija za decu | Gimnastika za decu u Ingolštatu: trčanje, skakanje, ravnoteža – tako deca postaju sigurnija u svom telu. |

### O meni
**H2 ostaje:** „Tražite pouzdanog trenera plivanja u Ingolštatu?“

**Odlomak:**
> Ja sam Stevan Stefanović, trener plivanja i sportski naučnik sa više od 15 godina iskustva. Strah od vode je sasvim normalan – kod mene nema pritiska. Prvo kratko porazgovaramo, a onda nađemo termin koji vam odgovara.

**Lista:**
- Diplomirani sportski naučnik (master)
- Više od 15 godina iskustva
- Govorim nemački i srpski

### Zašto
**H2:**
> Zašto da učite plivanje sa Stevanom?

**Lista:**
- Sami ili u maloj grupi – vi birate
- Diplomirani sportski naučnik sa puno iskustva
- Za decu, odrasle i triatlonce
- Na nemačkom ili srpskom
- Uveče u zatvorenim bazenima u Ingolštatu

### Ovako je jednostavno
1. **Pišite mi** – preko WhatsAppa ili formulara. Pitanje ništa ne košta.
2. **Kratko porazgovaramo** – kažete mi šta želite.
3. **U vodu** – sve vreme sam uz vas.

### Kontakt
**H2:**
> Pošaljite upit za kurs plivanja u Ingolštatu

**Odlomak:**
> Pitanje ništa ne košta. Odgovor dobijate u roku od 24 sata – lično od mene.

### Česta pitanja
**Uvodni tekst:**
> Ovo su pitanja koja mi ljudi najčešće postavljaju. Nema vašeg pitanja? Samo me pozovite ili mi pišite.

1. **Uopšte ne znam da plivam. Mogu li ipak da dođem?**
   Da, upravo za to je kurs plivanja. Počinjemo od samog početka: prvo se navikavamo na vodu, zatim prvi pokreti. Ne morate ništa da znate.

2. **Da li sam prestar da naučim da plivam?**
   Niste. Plivanje se kao odrasla osoba može naučiti u svakom uzrastu – i sa 50 ili 60 godina, pa i kraul. Idemo onoliko polako koliko vam prija – na individualnim časovima ili u maloj grupi.

3. **Od kog uzrasta moje dete može da krene?**
   Najčešće su deca sa 5 do 6 godina spremna za pravi kurs plivanja. Ipak, važnije od godina je šta dete već zna. U kratkom razgovoru dogovaramo da li je spremno. Po želji pripremam dete i za Seepferdchen, nemačku značku za plivanje.

4. **Plašim se vode (ili se moje dete plaši). Šta sad?**
   To je sasvim normalno i nije problem. Ne radimo ništa što ne želite. Tek kada se osećate sigurno, idemo na sledeći korak. Na privatnim časovima ste sami sa mnom.

5. **Koliko treba da naučim da plivam?**
   To je kod svakoga drugačije – zavisi od toga koliko se prijatno osećate u vodi i koliko često vežbate. Prvi napredak većina primeti već posle nekoliko časova. Na privatnim časovima često ide brže, jer sam sve vreme samo uz vas.

6. **Moje dete je već bilo na kursu plivanja i još uvek ne zna da pliva. Zašto?**
   To se dešava češće nego što mislite i nije razlog za brigu. Svako dete uči svojim tempom, a u velikim grupama za jedno dete često ostaje malo vremena. U maloj grupi ili na individualnim časovima nastavljam tačno tamo gde je vaše dete sada.

7. **Koliko košta kurs plivanja u Ingolštatu?**
   Zavisi od toga da li učite sami ili u grupi i koliko časova želite. Pišite mi ukratko – dobićete jasnu, ličnu ponudu.

8. **Gde i kada je trening?**
   Od ponedeljka do subote, između 16 i 22 časa, u zatvorenim bazenima u Ingolštatu. Brzo ste tu i iz Gaimersheima, Köschinga ili Manchinga. Tačno mesto vam javljam uz potvrdu termina.

9. **Šta treba da ponesem?**
   Kupaći, peškir i – ako imate – naočare za plivanje. Ništa više vam ne treba.

10. **Da li moram odmah da se obavežem?**
    Ne. Vaš upit je samo upit. Obavezno je tek kada zajedno dogovorimo termin.

### Alt tekst
Slika na startnom bloku: `Trener plivanja Stevan Stefanović na startnom bloku u zatvorenom bazenu`

---

## C) Seepferdchen, meta opis i adresa

Stevan je potvrdio: **nudi pripremu za Seepferdchen** i **adresa smije biti javna**.

**1. Meta description** (samo ovo, title ostaje):
- DE: `Schwimmkurs in Ingolstadt für Kinder (auch Seepferdchen) und Erwachsene – ohne Druck, in Ihrem Tempo. Kraulkurs, Privatunterricht und Personal Training. Fragen kostet nichts.`
- SR: `Kurs plivanja u Ingolštatu za decu (i priprema za Seepferdchen) i odrasle – bez pritiska, vašim tempom. Kraul, privatni časovi i personalni trening.`
- `og:description` i `twitter:description` uskladi s novim meta opisom.

**2. Kartica „Schwimmkurs für Kinder & Erwachsene“** (velika slika u Leistungen): ako ispod naslova ili u `alt`/`aria-label` gumba „Für Kinder“ postoji opis, dodaj „inkl. Seepferdchen“ (SR: „i Seepferdchen“). Ako tamo nema teksta, ništa ne dodaji (dizajn ostaje isti).

**3. JSON-LD:** u `SportsActivityLocation` → `makesOffer` uz uslugu za djecu dodaj ponudu:
`{"@type":"Offer","itemOffered":{"@type":"Service","name":"Seepferdchen-Vorbereitung","description":"Schwimmkurs für Kinder mit Vorbereitung auf das Seepferdchen in Ingolstadt"}}` (SR stranica: naziv „Priprema za Seepferdchen“).

**4. Adresa (NAP):**
- U schemi mora ostati `PostalAddress`: Mendelssohnstraße 15, 85057 Ingolstadt, Bayern, DE (to već postoji, samo provjeri).
- Dodaj adresu i **vidljivo** u footer, u prvi stupac ispod telefona i e-maila, na obje stranice (DE i SR), točno ovako i istim stilom kao telefon/e-mail:
  `Mendelssohnstraße 15, 85057 Ingolstadt`
- Ime, adresa i telefon moraju biti identični svugdje (footer, schema, `kontakt.html`, `sr/kontakt.html`). Ako se na kontakt stranicama adresa razlikuje, javi mi prije nego što je promijeniš.

---

## Provjera na kraju
- Na obje stranice nema grešaka u konzoli, a na 390 px nema horizontalnog scrolla.
- FAQ harmonika radi za svih 10 pitanja, a JSON-LD je validan i identičan vidljivom tekstu.
- Ispiši koliko se puta na DE stranici (vidljiv tekst) pojavljuju: „Schwimmkurs“, „Ingolstadt“, „Schwimmlehrer“, „Schwimmunterricht“, „Schwimmtrainer“.
