---
key: transcribir-en-el-dispositivo
title: "Hvad transskription på enheden betyder"
description: "Når lyd bliver til tekst inde i din telefon, modtager ingen server den. Hvad det ændrer for dig, hvilke grænser det har, og hvornår skyen giver mening."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "En person skriver ved et bord inde i en kæmpe telefon mellem to træer (AI-genereret billede)."
category: "Privatliv"
tags: ["AI på enheden", "Transskription", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transskription på enheden betyder, at modellen, der gør tale til tekst, kører på din iPhone, iPad eller Mac, og at lyden ikke sendes til nogen server for at blive transskriberet."
  - "Det eneste, der hentes, er modellen til hvert sprog, én gang. Bagefter virker det uden forbindelse."
  - "Stemmen er en personoplysning. Hvis den ikke forlader enheden, behøver du ikke spekulere på, hvem der gemmer den, hvor eller hvor længe."
  - "Skyen giver stadig mening til opgaver, der kræver mere kraft, så længe du ved, hvornår den bruges, og hvilke garantier den giver."
faq:
  - q: "Virker transskription på enheden uden internet?"
    a: "Ja, når sprogmodellen først er hentet. Den hentes én gang, og systemet holder den opdateret; derefter kan du transskribere i flytilstand."
  - q: "Er det dårligere end at transskribere i skyen?"
    a: "Ikke nødvendigvis længere. Talemodellen, som Apple præsenterede i 2025, er bygget til lang lyd på afstand, som forelæsninger og møder. Egennavne og fagsprog er stadig det, der transskriberes dårligst, på enheden og i skyen."
  - q: "Bruger det meget strøm?"
    a: "Transskription bruger processoren under optagelsen eller lige efter, så det koster noget. Til et møde på en time er det klogt at starte med fuldt batteri eller i nærheden af en stikkontakt."
  - q: "Bliver mine optagelser brugt til at træne modellen?"
    a: "Hvis lyden ikke forlader enheden, kan den ikke bruges til at træne noget på en server. Hos en skytjeneste er det værd at læse betingelserne, for nogle genbruger lyd til at forbedre deres modeller."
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
# focusKeyword: transskription på enheden
# scope: global
---

Transskription på enheden betyder, at **modellen, der gør din stemme til tekst, kører på din egen iPhone, iPad eller Mac**. Lyden uploades ikke til nogen server for at blive transskriberet: den kommer ind gennem mikrofonen, bliver til tekst og bliver, hvor den var.

## Hvad sker der med din lyd, når den transskriberes i skyen?

Ved transskription i skyen rejser optagelsen til en udbyders servere, bliver behandlet der, og du får teksten tilbage. Det fungerer godt, men rejser spørgsmål, der ikke altid har et klart svar: hvor lyden gemmes, hvor længe, hvem der kan lytte til den, og om den bruges til at træne modellen.

Det er ikke teoretiske spørgsmål. I januar 2026 mindede det spanske datatilsyn AEPD om, at **en persons stemme som hovedregel skal betragtes som en personoplysning**, og advarede om, at en udbyder, der genbruger lyd til at gentræne sin model, behandler oplysningerne til et andet formål. Ved en overvåget gentræning kan der desuden være mennesker, der lytter til optagelserne og læser transskriptionerne.

## Hvad ændrer sig, hvis din telefon transskriberer?

Spørgsmålene forsvinder. Hvis lyden ikke forlader enheden, er der ingen kopi på en server, der skal beskyttes, slettes eller kræves tilbage.

Indtil for nylig betød lokal transskription dårligere transskription. I 2025 præsenterede Apple en ny talemodel til sine systemer, som kører helt på enheden. I præsentationen siger de det ligeud: "transskriptionen foregår helt på enheden, men modellerne skal hentes." Og den er bygget netop til det svære: **lang lyd, med folk langt fra mikrofonen**, som en forelæsning, et møde eller en samtale.

> Hvis lyden ikke forlader enheden, behøver du ikke spekulere på, hvem der gemmer den.

## Hvilke grænser har det?

Lokal transskription har betingelser, som er gode at kende:

1. **Modellen til hvert sprog skal hentes.** Det sker én gang, fylder i systemet og ikke i hver app, og opdaterer sig selv bagefter. Derefter virker det uden forbindelse.
2. **Det afhænger af enheden.** De mest kapable modeller kræver en nyere processor; på ældre enheder findes der enklere alternativer.
3. **Egennavne er stadig svære.** Forkortelser, sjældne efternavne og fagsproget i din branche er det, der transskriberes dårligst, her og i skyen. At skrive dem ned i hånden, mens I taler, er stadig en god idé, som vi fortæller i [sådan optager du et møde uden at miste samtalen](/da/blog/optag-et-mode-uden-at-miste-samtalen/).
4. **Det bruger strøm.** Det er din processor, der gør arbejdet, ikke en server.

## Hvornår giver det mening at bruge skyen?

Nogle opgaver kræver mere kraft, end der er plads til i en telefon, som at opsummere en meget lang tekst eller ræsonnere over mange noter på én gang. Så er spørgsmålet ikke sky eller ej, men hvilken sky og med hvilke garantier.

Apple har for eksempel bygget Private Cloud Compute, så data **kun bruges til at besvare forespørgslen og ikke gemmes i nogen form bagefter**, uden adgang selv for virksomhedens egne medarbejdere, og offentliggør hver version af serversoftwaren, så uafhængige forskere kan efterprøve den. Det er et løfte, der kan kontrolleres, ikke et løfte i en privatlivspolitik.

Det rimelige er, at fordelingen er synlig: hvad der sker på din enhed, og hvad der forlader den, og at du kan vælge.

## Hvordan ved du, om en app transskriberer lokalt?

Sæt telefonen i flytilstand, og optag et minut. Dukker transskriptionen alligevel op, sker det på enheden. Venter den på forbindelse, sker det et andet sted. En god test, før du [optager et møde med iPhone](/da/blog/optag-mode-pa-iphone/).

Libretta transskriberer på din iPhone og gemmer hver note som en fil i din egen mappe, så lyden fra dine møder ikke behøver at forlade den for at blive til tekst.
