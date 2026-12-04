# Prompt za Cursor – nova početna stranica (DE + SR)

Kopiraj sve ispod crte u Cursor (Agent mode). Prije toga ubaci datoteke iz ovog paketa u projekt:
- `referenz/index.html` → u root projekta kao `_referenz/index.html` (samo za čitanje, poslije se briše)
- `img/*` → u postojeći `img/`
- `js/gsap.min.js`, `js/ScrollTrigger.min.js` → u postojeći `js/`
- `LICENSE-phosphor-icons.txt` → u root

---

## Kontekst

Ovo je statična HTML stranica (bez frameworka) za **Stevan Sport Coaching**, trenera plivanja i sporta u Ingolstadtu. Hosting je Vercel (`vercel.json` u rootu), a kontakt forma šalje na `/api/contact`.

- Njemačka verzija je u rootu: `index.html`, `leistungen.html`, `ueber-mich.html`, `galerie.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`, `teilnahmebedingungen.html`.
- Srpska verzija (latinica, ekavica) je u `/sr/`: `index.html`, `usluge.html`, `o-meni.html`, `galerija.html`, `kontakt.html`, `impressum.html`, `zastita-podataka.html`, `uslovi-prijave.html`.
- Sve stranice dijele `css/style.css?v=10`.

U `_referenz/index.html` je **gotov novi dizajn početne stranice** (njemački): CSS je inline u `<style>`, a JS je inline na dnu. Tvoj zadatak je prebaciti ga u pravi projekt, tako da njemačka i srpska početna izgledaju i rade identično.

## Zadatak 1 – Njemačka početna (`/index.html`)

1. Zamijeni sadržaj `index.html` dizajnom i sadržajem iz `_referenz/index.html`. Raspored sekcija, tekstovi, klase i animacije moraju ostati **identični referenci**:
   header s dropdown menijem → hero s podvodnom slikom → Leistungen (slika + 6 kartica) → Über mich → Warum → Ablauf → Kontakt s formom → FAQ → footer → plutajući WhatsApp gumb / mobilna traka Anrufen + WhatsApp.
2. **CSS:** inline `<style>` iz reference premjesti u novu datoteku `css/home.css` i učitaj je kao `css/home.css?v=1`, **samo** na `index.html` i `sr/index.html`. `css/style.css` i ostale stranice ne diraj. Pazi da se pravila iz `style.css` i `home.css` ne sudaraju na početnoj. Ako `style.css` stilizira iste klase (`.btn`, `.kopf`, `.nav`, `.fuss` i sl.), početna mora izgledati točno kao referenca: ili na početnoj ne učitavaj `style.css`, ili ograniči `home.css` pravila. Odaberi čišće rješenje i objasni ga.
3. **JS:** inline skriptu premjesti u `js/home.js` (`defer`). Redoslijed učitavanja: `js/gsap.min.js`, `js/ScrollTrigger.min.js`, `js/home.js`. GSAP je self-hosted (zbog GDPR-a ne koristiti CDN). Mora raditi i bez GSAP-a, i poštivati `prefers-reduced-motion`.
4. **Header:** proziran preko hero sekcije, a kad se scrolla (`window.scrollY > 20`) dobije klasu `.gescrollt` i tamnu pozadinu. Kad je mobilni meni otvoren, header dobije `.menue-offen` (puna pozadina, bez `backdrop-filter`, inače se mobilni meni reže). To je već u referenci, samo provjeri da radi.
5. **`<head>` i SEO:**
   - `<title>Schwimmkurs Ingolstadt | Stevan Sport Coaching</title>`
   - meta description iz reference
   - `<link rel="canonical" href="https://stevansportcoaching.de/">`
   - hreflang `de`, `sr` i `x-default` (kao do sada)
   - preuzmi favicon, `apple-touch-icon`, `site.webmanifest`, OG/Twitter tagove i `og-image.jpg` iz postojećeg `index.html`
   - preload fonta `fonts/archivo-latin.woff2`
   - hero slika: `fetchpriority="high"` i `srcset` (`img/hero-unterwasser-720/1200/2000.webp`)
6. **JSON-LD:** zadrži iz reference `SportsActivityLocation` (s `openingHoursSpecification` Mo–Sa 16:00–22:00) i `FAQPage` (pitanja moraju biti identična vidljivom FAQ-u na stranici). Adresu u schemi (`Mendelssohnstraße 15`) preuzmi iz starog `index.html` ako je tamo. **Ne dodavaj** `aggregateRating` ni recenzije.
7. **Jedan H1:** `Schwimmkurs & Sportcoaching in Ingolstadt`, vidljiv. Slogan „Bewegung. Technik. Fortschritt.“ je `<p>`. **Nikakav skriveni tekst** (bez `sr-only` kopija naslova, bez teksta iste boje kao pozadina i bez skrivenih ocjena).
8. **Linkovi:** svi linkovi u referenci već vode na postojeće stranice (`leistungen.html#kinder`, `#erwachsene`, `#technik`, `#schwimmen`, `#triathlon`, `#personal-training`, `#regeneration`, `#gymnastik`, `ueber-mich.html`, `galerie.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`, `teilnahmebedingungen.html`). Provjeri da svaki postoji i da svako sidro postoji u `leistungen.html`. Nijedan link ne smije voditi na 404.
9. **Forma:** mora raditi s postojećim `/api/contact`. Otvori `api/contact` i provjeri imena polja: `name`, `email`, `telefon`, `programm` (vrijednosti `kinder|erwachsene|technik|triathlon|personal|gymnastik|wellness|sonstiges`), `nachricht`, honeypot `website`, `zustimmung`, `lang`. Ako API očekuje nešto drugačije, prilagodi formu, ne API. Na DE stranici je `lang=de`.
10. **Slike:** koristi samo datoteke koje postoje u `img/`. Svaka `<img>` mora imati `width`, `height` i smislen `alt` (hero pozadina je dekorativna, `alt=""`). Ispod hero sekcije koristi `loading="lazy"`.

## Zadatak 2 – Srpska početna (`/sr/index.html`)

Napravi `/sr/index.html` kao **točnu kopiju nove njemačke početne**: isti HTML, iste klase, isti `css/home.css` i `js/home.js`. Razlikuju se samo tekst i linkovi. Putanje u `/sr/` počinju s `../` (`../css/`, `../img/`, `../js/`, `../fonts/`).

**Jezik:** srpski, **latinica, ekavica**, prirodno i jednostavno, ne doslovan prijevod. Grad se piše **Ingolštat**. Persiranje: „vi“ malim slovom, kao na postojećoj srpskoj stranici. Uskladi stil s postojećim `/sr/index.html` i `/sr/usluge.html`.

**Obavezni prijevodi (glosar):**

| DE | SR |
|---|---|
| Schwimmkurs & Sportcoaching in Ingolstadt (H1) | Kurs plivanja i sportski treninzi u Ingolštatu |
| Bewegung. Technik. Fortschritt. | Pokret. Tehnika. Napredak. |
| Schwimmkurse / Training / Massage / Kontakt / Über mich | Kursevi plivanja / Trening / Masaža / Kontakt / O meni |
| Kinder / Erwachsene / Kraulkurs & Technik / Privatunterricht | Deca / Odrasli / Kraul i tehnika / Privatni časovi |
| Triathlon-Schwimmtraining | Plivanje za triatlon |
| Personal Training | Personalni trening |
| Massage & Regeneration | Masaža i regeneracija |
| Kinderturnen & Koordination | Gimnastika i koordinacija za decu |
| Jetzt anfragen | Pošalji upit |
| Anrufen | Pozovi |
| Mehr erfahren | Saznaj više |
| Montag – Samstag, 16:00 – 22:00 Uhr | Ponedeljak – subota, 16:00 – 22:00 |
| Hallenbäder in Ingolstadt und Umgebung | Zatvoreni bazeni u Ingolštatu i okolini |
| 15+ Jahre Erfahrung, Sportwissenschaft (Uni Niš) | 15+ godina iskustva, sportske nauke (Univerzitet u Nišu) |
| Häufige Fragen | Česta pitanja |
| Anfrage senden | Pošalji upit |
| Datenschutz / Impressum / Teilnahmebedingungen | Zaštita podataka / Impressum / Uslovi prijave |

**SR linkovi:**
- `leistungen.html#kinder` → `usluge.html#deca`, `#erwachsene` → `#odrasli`, `#technik` → `#tehnika`, `#schwimmen` → `#plivanje`, `#triathlon` → `#triatlon`, `#personal-training` → `#personalni-trening`, `#regeneration` → `#regeneracija`, `#gymnastik` → `#gimnastika`
- `ueber-mich.html` → `o-meni.html`, `galerie.html` → `galerija.html`, `kontakt.html` → `kontakt.html`, `impressum.html` → `impressum.html`, `datenschutz.html` → `zastita-podataka.html`, `teilnahmebedingungen.html` → `uslovi-prijave.html`
- Logo vodi na `./`, a prekidač jezika DE vodi na `../`

**SR `<head>`:**
- `<html lang="sr">`
- `<title>Kurs plivanja Ingolštat | Stevan Sport Coaching</title>`
- meta description: „Kursevi plivanja za decu i odrasle, kraul tehnika, privatni časovi i personalni trening u Ingolštatu. Pošaljite upit bez obaveze.“
- canonical `https://stevansportcoaching.de/sr/`, isti hreflang blok kao na DE
- `og:locale` `sr_RS`

**SR forma:**
- `lang=sr`, labele i poruke greške/uspjeha na srpskom
- **vrijednosti** u `<select name="programm">` ostaju njemački ključevi (`kinder`, `erwachsene`…), a samo vidljivi tekst opcija je srpski

**SR JSON-LD:** `FAQPage` na srpskom (identičan vidljivom FAQ-u). `SportsActivityLocation` ima isto ime i podatke, s opisom na srpskom.

**DE ↔ SR sinkronizacija:** obje stranice imaju isti broj sekcija, kartica, FAQ pitanja i gumba. Ako nešto mijenjaš na jednoj, promijeni i na drugoj.

## Zadatak 3 – Sitemap i čišćenje

1. U `sitemap.xml` ažuriraj `<lastmod>` za `/` i `/sr/` na današnji datum. Ostalo ne diraj.
2. Obriši mapu `_referenz/` kad završiš.
3. Ne mijenjaj nijednu drugu stranicu i ne diraj `vercel.json` ni `api/`, osim ako je to nužno za formu. Ako jest, prvo mi reci zašto.

## Provjera prije nego kažeš da je gotovo

- Otvori `/` i `/sr/` lokalno (npr. `npx serve .`) i provjeri:
  - nema grešaka u konzoli
  - na 390 px širine nema horizontalnog scrolla
  - header je proziran na vrhu i taman nakon scrolla
  - mobilni meni se otvara preko cijelog ekrana i dropdowni rade
  - FAQ harmonika radi
  - forma šalje (ili barem validira) na obje stranice
- Svi interni linkovi na obje stranice vode na postojeće stranice i sidra.
- Postoji točno jedan `<h1>` po stranici, a JSON-LD je validan JSON.
- Na kraju mi napiši **listu svih promijenjenih i novih datoteka** i sve što nisi mogao napraviti ili si morao odlučiti sam.

## Za kasnije (NE raditi sada)

Novi header i footer trebat će poslije prenijeti i na ostale stranice (`leistungen`, `ueber-mich`…), a planiraju se i posebne podstranice usluga. To će biti zaseban zadatak.
