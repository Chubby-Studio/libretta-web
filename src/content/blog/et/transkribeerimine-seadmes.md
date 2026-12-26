---
key: transcribir-en-el-dispositivo
title: "Mida tähendab transkribeerimine seadmes"
description: "Kui heli muutub tekstiks sinu telefonis, ei saa seda ükski server. Mis sinu jaoks muutub, millised on piirangud ja millal on pilvel mõte."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Inimene kirjutab laua taga hiigelsuure telefoni sees kahe puu vahel (tehisintellektiga loodud pilt)."
category: "Privaatsus"
tags: ["Seadmesisene tehisaru", "Transkriptsioon", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkribeerimine seadmes tähendab, et mudel, mis muudab kõne tekstiks, töötab sinu iPhone'is, iPadis või Macis ja heli ei rända transkribeerimiseks ühtegi serverisse."
  - "Alla laaditakse ainult iga keele mudel, üks kord. Pärast seda töötab kõik ühenduseta."
  - "Hääl on isikuandmed. Kui see seadmest ei lahku, ei pea mõtlema, kes seda hoiab, kus ja kui kaua."
  - "Pilvel on endiselt mõte ülesannete puhul, mis vajavad rohkem jõudu, kui tead, millal seda kasutatakse ja milliseid tagatisi see annab."
faq:
  - q: "Kas seadmes transkribeerimine töötab ilma internetita?"
    a: "Jah, kui keele mudel on alla laaditud. Allalaadimine toimub üks kord ja süsteem uuendab seda ise; pärast seda saad transkribeerida ka lennukirežiimis."
  - q: "Kas see on halvem kui pilves transkribeerimine?"
    a: "Enam mitte tingimata. Apple'i 2025. aastal tutvustatud kõnemudel on loodud pika ja kauge heli jaoks, nagu loengud ja koosolekud. Pärisnimed ja erialane släng on endiselt see, mida transkribeeritakse kõige halvemini, nii seadmes kui ka pilves."
  - q: "Kas see kulutab palju akut?"
    a: "Transkribeerimine kasutab protsessorit salvestamise ajal või kohe pärast seda, nii et midagi see kulutab. Tunnise koosoleku jaoks on mõistlik alustada laetud akuga või istuda pistikupesa lähedale."
  - q: "Kas minu salvestisi kasutatakse mudeli treenimiseks?"
    a: "Kui heli seadmest ei lahku, ei saa seda serveris millegi treenimiseks kasutada. Pilveteenuse puhul tasub lugeda selle tingimusi, sest mõned kasutavad heli uuesti oma mudelite parandamiseks."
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
# focusKeyword: transkribeerimine seadmes
# scope: global
---

Transkribeerimine seadmes tähendab, et **mudel, mis sinu hääle tekstiks muudab, töötab sinu enda iPhone'is, iPadis või Macis**. Heli ei laadita transkribeerimiseks ühtegi serverisse: see tuleb sisse mikrofoni kaudu, muutub tekstiks ja jääb sinna, kus oli.

## Mis juhtub sinu heliga, kui seda pilves transkribeeritakse?

Pilves transkribeerimisel rändab salvestis teenusepakkuja serveritesse, töödeldakse seal ja sulle tagastatakse tekst. See töötab hästi, kuid tekitab küsimusi, millele pole alati selget vastust: kus heli hoitakse, kui kaua, kes saab seda kuulata ja kas seda kasutatakse mudeli treenimiseks.

Need pole teoreetilised küsimused. 2026. aasta jaanuaris tuletas Hispaania andmekaitseamet AEPD meelde, et **inimese häält tuleb üldjuhul pidada isikuandmeteks**, ja hoiatas, et teenusepakkuja, kes kasutab heli uuesti oma mudeli ümbertreenimiseks, töötleb neid andmeid teisel eesmärgil. Juhendatud ümbertreenimise korral võivad lisaks inimesed salvestisi kuulata ja transkriptsioone lugeda.

## Mis muutub, kui transkribeerib sinu telefon?

Need küsimused kaovad. Kui heli seadmest ei lahku, pole serveris koopiat, mida oleks vaja kaitsta, kustutada või tagasi nõuda.

Veel hiljuti tähendas kohalik transkribeerimine halvemat transkribeerimist. 2025. aastal tutvustas Apple oma süsteemidele uut kõnemudelit, mis töötab täielikult seadmes. Esitluses öeldakse otse: „transkribeerimine toimub täielikult seadmes, kuid mudelid tuleb alla laadida.” Ja see loodi just keerulise olukorra jaoks: **pikk heli, kus inimesed on mikrofonist kaugel**, nagu loeng, koosolek või vestlus.

> Kui heli seadmest ei lahku, ei pea mõtlema, kes seda hoiab.

## Millised on piirangud?

Kohalikul transkribeerimisel on tingimused, mida tasub teada:

1. **Iga keele mudel tuleb alla laadida.** Seda tehakse üks kord, see võtab ruumi süsteemis, mitte igas rakenduses, ja uueneb pärast ise. Seejärel töötab kõik ühenduseta.
2. **Sõltub seadmest.** Võimekaimad mudelid vajavad uut protsessorit; vanematele seadmetele on lihtsamaid alternatiive.
3. **Pärisnimed on endiselt keerulised.** Lühendeid, haruldasi perekonnanimesid ja sinu valdkonna slängi transkribeeritakse kõige halvemini, nii siin kui ka pilves. Nende käsitsi üleskirjutamine rääkimise ajal on endiselt hea mõte, nagu kirjutame artiklis [kuidas koosolekut salvestada nii, et vestlusest ilma ei jää](/et/blog/kuidas-koosolekut-salvestada-ja-vestlusest-mitte-ilma-jaada/).
4. **See kulutab akut.** Tööd teeb sinu protsessor, mitte server.

## Millal on pilve kasutamisel mõte?

Mõned ülesanded vajavad rohkem jõudu, kui telefoni mahub, näiteks väga pika teksti kokkuvõtmine või paljude märkmete põhjal arutlemine korraga. Siis pole küsimus selles, kas pilv või mitte, vaid milline pilv ja milliste tagatistega.

Apple ehitas näiteks Private Cloud Compute'i nii, et andmeid kasutatakse **ainult päringule vastamiseks ja hiljem neid mitte mingil kujul ei säilitata**, ilma juurdepääsuta isegi oma töötajatele, ning avaldab oma serverite tarkvara iga versiooni, et sõltumatud teadlased saaksid seda kontrollida. See on kontrollitav kohustus, mitte privaatsuspoliitika lubadus.

Mõistlik on, kui jaotus on nähtav: mis toimub sinu seadmes ja mis sealt lahkub, ning sa saad valida.

## Kuidas teada, kas rakendus transkribeerib kohapeal?

Lülita telefon lennukirežiimi ja salvesta üks minut. Kui transkriptsioon ilmub ikkagi, tehakse seda seadmes. Kui see ootab ühendust, tehakse seda mujal. Hea test enne, kui [salvestad koosoleku iPhone'iga](/et/blog/kuidas-koosolekut-iphonega-salvestada/).

Libretta transkribeerib sinu iPhone'is ja salvestab iga märkme failina sinu enda kausta, nii et sinu koosolekute heli ei pea sealt lahkuma, et saada tekstiks.
