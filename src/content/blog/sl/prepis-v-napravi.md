---
key: transcribir-en-el-dispositivo
title: "Kaj pomeni prepis v napravi"
description: "Ko zvok postane besedilo v tvojem telefonu, ga ne prejme noben strežnik. Kaj se zate spremeni, kakšne so omejitve in kdaj ima oblak smisel."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Oseba piše za mizo v velikanskem telefonu med dvema drevesoma (slika, ustvarjena z UI)."
category: "Zasebnost"
tags: ["UI v napravi", "Prepis", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Prepis v napravi pomeni, da model, ki govor pretvarja v besedilo, teče v tvojem iPhonu, iPadu ali Macu, zvok pa za prepis ne potuje na noben strežnik."
  - "Prenese se le model za vsak jezik, enkrat. Potem deluje brez povezave."
  - "Glas je osebni podatek. Če ne zapusti naprave, se ti ni treba spraševati, kdo ga hrani, kje in kako dolgo."
  - "Oblak ima še vedno smisel za naloge, ki zahtevajo več moči, če veš, kdaj se uporablja in kakšna jamstva daje."
faq:
  - q: "Ali prepis v napravi deluje brez interneta?"
    a: "Da, ko je model jezika prenesen. Prenos se izvede enkrat, sistem pa ga posodablja sam; potem lahko prepisuješ tudi v načinu letenja."
  - q: "Ali je slabši od prepisa v oblaku?"
    a: "Ne nujno več. Govorni model, ki ga je Apple predstavil leta 2025, je zasnovan za dolg in oddaljen zvok, kot so predavanja in sestanki. Lastna imena in strokovni žargon se še vedno prepišejo najslabše, v napravi in v oblaku."
  - q: "Ali porabi veliko baterije?"
    a: "Prepis uporablja procesor med snemanjem ali takoj po njem, zato nekaj porabi. Za enourni sestanek je pametno začeti s polno baterijo ali blizu vtičnice."
  - q: "Ali se moji posnetki uporabljajo za učenje modela?"
    a: "Če zvok ne zapusti naprave, ga ni mogoče uporabiti za učenje česar koli na strežniku. Pri storitvi v oblaku se splača prebrati njeno politiko, ker nekatere zvok ponovno uporabijo za izboljšanje svojih modelov."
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
# focusKeyword: prepis v napravi
# scope: global
---

Prepis v napravi pomeni, da **model, ki tvoj glas pretvarja v besedilo, teče v tvojem lastnem iPhonu, iPadu ali Macu**. Zvok se za prepis ne naloži na noben strežnik: vstopi skozi mikrofon, postane besedilo in ostane, kjer je bil.

## Kaj se zgodi z zvokom, ko se prepisuje v oblaku?

Pri prepisu v oblaku posnetek potuje na strežnike ponudnika, tam se obdela, ti pa dobiš nazaj besedilo. Deluje dobro, a odpira vprašanja, na katera ni vedno jasnega odgovora: kje se zvok hrani, kako dolgo, kdo ga lahko posluša in ali se uporablja za učenje modela.

To niso teoretična vprašanja. Januarja 2026 je španski organ za varstvo podatkov AEPD opozoril, da je treba **glas osebe praviloma šteti za osebni podatek**, in posvaril, da ponudnik, ki zvok ponovno uporabi za ponovno učenje svojega modela, te podatke obdeluje za drug namen. Pri nadzorovanem ponovnem učenju lahko poleg tega ljudje poslušajo posnetke in berejo prepise.

## Kaj se spremeni, če prepisuje tvoj telefon?

Ta vprašanja izginejo. Če zvok ne zapusti naprave, na strežniku ni kopije, ki bi jo bilo treba varovati, brisati ali zahtevati nazaj.

Do nedavnega je lokalni prepis pomenil slabši prepis. Leta 2025 je Apple za svoje sisteme predstavil nov govorni model, ki v celoti teče v napravi. V predstavitvi to povedo naravnost: »prepis poteka v celoti v napravi, vendar je treba modele prenesti.« In zasnovali so ga prav za težji del: **dolg zvok, z ljudmi daleč od mikrofona**, kot so predavanje, sestanek ali pogovor.

> Če zvok ne zapusti naprave, se ti ni treba spraševati, kdo ga hrani.

## Kakšne so omejitve?

Lokalni prepis ima pogoje, ki jih je dobro poznati:

1. **Za vsak jezik je treba prenesti model.** To se naredi enkrat, zasede prostor v sistemu in ne v vsaki aplikaciji, potem pa se posodablja samo. Nato deluje brez povezave.
2. **Odvisno je od naprave.** Najzmogljivejši modeli zahtevajo nov procesor; za starejše naprave obstajajo preprostejše možnosti.
3. **Lastna imena so še vedno težava.** Kratice, redki priimki in žargon tvoje stroke se prepišejo najslabše, tu in v oblaku. Zapisovati jih na roko med pogovorom je še vedno dobra ideja, kot pišemo v članku [kako posneti sestanek in ne zamuditi pogovora](/sl/blog/kako-posneti-sestanek-in-ne-zamuditi-pogovora/).
4. **Porablja baterijo.** Delo opravlja tvoj procesor, ne strežnik.

## Kdaj je smiselno uporabiti oblak?

Nekatere naloge zahtevajo več moči, kot je gre v telefon, na primer povzemanje zelo dolgega besedila ali sklepanje iz veliko zapiskov hkrati. Takrat vprašanje ni oblak da ali ne, ampak kateri oblak in s kakšnimi jamstvi.

Apple je na primer zasnoval Private Cloud Compute tako, da se podatki uporabijo **samo za odgovor na zahtevo in se potem ne hranijo v nobeni obliki**, brez dostopa celo za lastno osebje, in objavi vsako različico programske opreme svojih strežnikov, da jo lahko preverijo neodvisni raziskovalci. To je preverljiva zaveza, ne obljuba iz pravilnika o zasebnosti.

Razumno je, da je razdelitev vidna: kaj se zgodi v tvoji napravi in kaj jo zapusti, in da lahko izbiraš.

## Kako ugotoviti, ali aplikacija prepisuje lokalno?

Telefon preklopi v način letenja in snemaj eno minuto. Če se prepis vseeno pojavi, nastaja v napravi. Če čaka na povezavo, nastaja drugje. To je dober preizkus, preden [posnameš sestanek z iPhonom](/sl/blog/kako-posneti-sestanek-z-iphonom/).

Libretta prepisuje v tvojem iPhonu in vsak zapis shrani kot datoteko v tvojo lastno mapo, zato zvoku tvojih sestankov ni treba zapustiti naprave, da postane besedilo.
