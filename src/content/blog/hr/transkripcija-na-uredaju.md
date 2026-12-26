---
key: transcribir-en-el-dispositivo
title: "Što znači transkripcija na uređaju"
description: "Kad zvuk postane tekst unutar tvog mobitela, nijedan ga poslužitelj ne prima. Što se za tebe mijenja, koja su ograničenja i kad oblak ima smisla."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Osoba piše za stolom unutar golemog mobitela, između dva stabla (slika izrađena umjetnom inteligencijom)."
category: "Privatnost"
tags: ["UI na uređaju", "Transkripcija", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkripcija na uređaju znači da model koji govor pretvara u tekst radi na tvom iPhoneu, iPadu ili Macu, a zvuk radi transkripcije ne putuje ni na jedan poslužitelj."
  - "Preuzima se samo model za svaki jezik, jednom. Poslije radi bez veze."
  - "Glas je osobni podatak. Ako ne napusti uređaj, ne moraš se pitati tko ga čuva, gdje i koliko dugo."
  - "Oblak i dalje ima smisla za zadatke koji traže više snage, pod uvjetom da znaš kad se koristi i kakva jamstva daje."
faq:
  - q: "Radi li transkripcija na uređaju bez interneta?"
    a: "Da, nakon što se preuzme model jezika. To se preuzimanje obavi jednom i sustav ga sam ažurira; poslije možeš transkribirati u načinu rada u zrakoplovu."
  - q: "Je li lošija od transkripcije u oblaku?"
    a: "Ne nužno više. Govorni model koji je Apple predstavio 2025. zamišljen je za dug i udaljen zvuk, poput predavanja i sastanaka. Vlastita imena i žargon i dalje se najlošije transkribiraju, na uređaju i u oblaku."
  - q: "Troši li puno baterije?"
    a: "Transkripcija koristi procesor tijekom snimanja ili odmah nakon njega, pa nešto troši. Za sastanak od sat vremena pametno je krenuti s punom baterijom ili sjesti blizu utičnice."
  - q: "Koriste li se moje snimke za treniranje modela?"
    a: "Ako zvuk ne napusti uređaj, ne može poslužiti za treniranje ničega na poslužitelju. Kod usluge u oblaku isplati se pročitati njezina pravila, jer neke ponovno koriste zvuk kako bi poboljšale svoje modele."
sources:
  - title: "Apple, WWDC25: Bring advanced speech-to-text to your app with SpeechAnalyzer"
    url: https://developer.apple.com/videos/play/wwdc2025/277/
  - title: "Apple Developer: SpeechAnalyzer"
    url: https://developer.apple.com/documentation/speech/speechanalyzer
  - title: "AEPD, Spanish Data Protection Agency: AI voice transcription and data protection (January 2026)"
    url: https://www.aepd.es/prensa-y-comunicacion/blog/transcripcion-de-voz-con-ai
  - title: "Apple Security Research: Private Cloud Compute (June 2024)"
    url: https://security.apple.com/blog/private-cloud-compute/
draft: false
# focusKeyword: transkripcija na uređaju
# scope: global
---

Transkripcija na uređaju znači da **model koji tvoj glas pretvara u tekst radi na tvom vlastitom iPhoneu, iPadu ili Macu**. Zvuk se radi transkripcije ne šalje ni na jedan poslužitelj: ulazi kroz mikrofon, postaje tekst i ostaje gdje je bio.

## Što se događa sa zvukom kad se transkribira u oblaku?

Kod transkripcije u oblaku snimka putuje na poslužitelje pružatelja usluge, ondje se obrađuje, a tebi se vraća tekst. Radi dobro, ali otvara pitanja na koja nema uvijek jasnog odgovora: gdje se zvuk čuva, koliko dugo, tko ga može slušati i koristi li se za treniranje modela.

To nisu teorijska pitanja. U siječnju 2026. španjolsko tijelo za zaštitu podataka AEPD podsjetilo je da se **glas osobe u pravilu mora smatrati osobnim podatkom** i upozorilo da pružatelj koji ponovno koristi zvuk za ponovno treniranje svog modela te podatke obrađuje u drugu svrhu. Pri nadziranom ponovnom treniranju, osim toga, ljudi mogu slušati snimke i čitati transkripcije.

## Što se mijenja ako transkribira tvoj mobitel?

Ta pitanja nestaju. Ako zvuk ne napusti uređaj, na poslužitelju nema kopije koju treba štititi, brisati ili tražiti natrag.

Donedavno je lokalna transkripcija značila lošiju transkripciju. Apple je 2025. za svoje sustave predstavio novi govorni model koji u cijelosti radi na uređaju. U predstavljanju to kažu bez okolišanja: „transkripcija se odvija u potpunosti na uređaju, ali modele treba preuzeti.” I osmislili su ga upravo za ono teško: **dug zvuk, s ljudima daleko od mikrofona**, poput predavanja, sastanka ili razgovora.

> Ako zvuk ne napusti uređaj, ne moraš se pitati tko ga čuva.

## Koja su ograničenja?

Lokalna transkripcija ima uvjete koje je dobro znati:

1. **Za svaki jezik treba preuzeti model.** Radi se jednom, zauzima prostor u sustavu, a ne u svakoj aplikaciji, i poslije se sam ažurira. Nakon toga radi bez veze.
2. **Ovisi o uređaju.** Najsposobniji modeli traže noviji procesor; na starijim uređajima postoje jednostavnije alternative.
3. **Vlastita imena i dalje su problem.** Kratice, rijetka prezimena i žargon tvoje struke najlošije se transkribiraju, ovdje i u oblaku. Zapisivati ih rukom dok se razgovara i dalje je dobra ideja, kao što pišemo u članku [kako snimiti sastanak, a ne propustiti razgovor](/hr/blog/kako-snimiti-sastanak-a-ne-propustiti-razgovor/).
4. **Troši bateriju.** Posao obavlja tvoj procesor, ne poslužitelj.

## Kad ima smisla koristiti oblak?

Neki zadaci traže više snage nego što stane u mobitel, poput sažimanja vrlo dugog teksta ili zaključivanja na temelju mnogo bilješki odjednom. Tada pitanje nije oblak ili ne, nego koji oblak i s kakvim jamstvima.

Apple je, primjerice, osmislio Private Cloud Compute tako da se podaci koriste **samo za odgovor na zahtjev i poslije se ne čuvaju ni u kakvom obliku**, bez pristupa čak ni za vlastito osoblje, i objavljuje svaku verziju softvera svojih poslužitelja kako bi je neovisni istraživači mogli provjeriti. To je provjerljiva obveza, a ne obećanje iz pravila o privatnosti.

Razumno je da podjela bude vidljiva: što se radi na tvom uređaju, a što ga napušta, i da možeš birati.

## Kako znati transkribira li aplikacija lokalno?

Stavi mobitel u način rada u zrakoplovu i snimaj jednu minutu. Ako se transkripcija ipak pojavi, radi se na uređaju. Ako čeka vezu, radi se negdje drugdje. To je dobar test prije nego što [snimiš sastanak iPhoneom](/hr/blog/kako-snimiti-sastanak-na-iphoneu/).

Libretta transkribira na tvom iPhoneu i sprema svaku bilješku kao datoteku u tvoju vlastitu mapu, pa zvuk tvojih sastanaka ne mora napustiti uređaj da bi postao tekst.
