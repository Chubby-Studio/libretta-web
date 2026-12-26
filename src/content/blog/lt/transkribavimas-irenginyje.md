---
key: transcribir-en-el-dispositivo
title: "Ką reiškia transkribavimas įrenginyje"
description: "Kai garsas tampa tekstu tavo telefone, jo negauna joks serveris. Kas tau pasikeičia, kokie yra apribojimai ir kada verta rinktis debesį."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Žmogus rašo prie stalo milžiniško telefono viduje, tarp dviejų medžių (DI sukurtas vaizdas)."
category: "Privatumas"
tags: ["DI įrenginyje", "Transkripcija", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkribavimas įrenginyje reiškia, kad modelis, verčiantis kalbą tekstu, veikia tavo iPhone, iPad ar Mac, o garsas transkribavimui nekeliauja į jokį serverį."
  - "Atsisiunčiamas tik kiekvienos kalbos modelis, vieną kartą. Paskui viskas veikia be ryšio."
  - "Balsas yra asmens duomenys. Jei jis nepalieka įrenginio, nereikia klausti, kas jį saugo, kur ir kiek laiko."
  - "Debesis vis dar prasmingas užduotims, kurioms reikia daugiau galios, jei žinai, kada jis naudojamas ir kokias garantijas suteikia."
faq:
  - q: "Ar transkribavimas įrenginyje veikia be interneto?"
    a: "Taip, kai kalbos modelis atsisiųstas. Atsisiuntimas atliekamas vieną kartą, o sistema jį atnaujina pati; paskui gali transkribuoti lėktuvo režimu."
  - q: "Ar jis prastesnis nei transkribavimas debesyje?"
    a: "Nebūtinai. Apple 2025 m. pristatytas kalbos modelis sukurtas ilgam ir toli sklindančiam garsui, pavyzdžiui, paskaitoms ir susitikimams. Tikriniai vardai ir žargonas vis dar transkribuojami prasčiausiai, tiek įrenginyje, tiek debesyje."
  - q: "Ar jis eikvoja daug baterijos?"
    a: "Transkribavimas naudoja procesorių įrašymo metu arba iškart po jo, tad šiek tiek eikvoja. Valandos susitikimui protinga ateiti su įkrauta baterija arba atsisėsti prie lizdo."
  - q: "Ar mano įrašai naudojami modeliui mokyti?"
    a: "Jei garsas nepalieka įrenginio, jo negalima panaudoti nieko mokyti serveryje. Naudojant debesijos paslaugą verta perskaityti jos taisykles, nes kai kurios pakartotinai naudoja garsą savo modeliams tobulinti."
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
# focusKeyword: transkribavimas įrenginyje
# scope: global
---

Transkribavimas įrenginyje reiškia, kad **modelis, verčiantis tavo balsą tekstu, veikia tavo paties iPhone, iPad ar Mac**. Garsas transkribavimui nekeliamas į jokį serverį: jis patenka per mikrofoną, tampa tekstu ir lieka ten, kur buvo.

## Kas nutinka tavo garsui, kai jis transkribuojamas debesyje?

Transkribuojant debesyje įrašas keliauja į tiekėjo serverius, ten apdorojamas, o tau grąžinamas tekstas. Tai veikia gerai, bet kelia klausimų, į kuriuos ne visada yra aiškus atsakymas: kur saugomas garsas, kiek laiko, kas gali jo klausytis ir ar jis naudojamas modeliui mokyti.

Tai ne teoriniai klausimai. 2026 m. sausį Ispanijos duomenų apsaugos agentūra AEPD priminė, kad **žmogaus balsas paprastai turi būti laikomas asmens duomenimis**, ir įspėjo, kad tiekėjas, pakartotinai naudojantis garsą savo modeliui permokyti, tuos duomenis tvarko kitu tikslu. Prižiūrimo permokymo metu įrašų gali klausytis ir transkripcijas skaityti žmonės.

## Kas pasikeičia, jei transkribuoja tavo telefonas?

Tie klausimai išnyksta. Jei garsas nepalieka įrenginio, serveryje nėra kopijos, kurią reikėtų saugoti, trinti ar reikalauti grąžinti.

Dar neseniai vietinis transkribavimas reiškė prastesnį transkribavimą. 2025 m. Apple pristatė savo sistemoms naują kalbos modelį, kuris visas veikia įrenginyje. Pristatyme tai sakoma tiesiai: „transkribavimas vyksta visiškai įrenginyje, bet modelius reikia atsisiųsti.“ Ir jis sukurtas būtent sudėtingiausiam atvejui: **ilgam garsui, kai žmonės toli nuo mikrofono**, pavyzdžiui, paskaitai, susitikimui ar pokalbiui.

> Jei garsas nepalieka įrenginio, nereikia klausti, kas jį saugo.

## Kokie yra apribojimai?

Vietinis transkribavimas turi sąlygų, kurias verta žinoti:

1. **Reikia atsisiųsti kiekvienos kalbos modelį.** Tai daroma vieną kartą, užima vietos sistemoje, o ne kiekvienoje programėlėje, ir paskui atsinaujina savaime. Tada viskas veikia be ryšio.
2. **Priklauso nuo įrenginio.** Pajėgiausiems modeliams reikia naujo procesoriaus; senesniems įrenginiams yra paprastesnių alternatyvų.
3. **Tikriniai vardai vis dar sunkūs.** Santrumpos, retos pavardės ir tavo srities žargonas transkribuojami prasčiausiai, čia ir debesyje. Užsirašyti juos ranka kalbantis vis dar gera mintis, kaip pasakojame straipsnyje [kaip įrašyti susitikimą ir nepraleisti pokalbio](/lt/blog/kaip-irasyti-susitikima-ir-nepraleisti-pokalbio/).
4. **Eikvoja bateriją.** Darbą atlieka tavo procesorius, ne serveris.

## Kada prasminga naudoti debesį?

Kai kurioms užduotims reikia daugiau galios, nei telpa telefone, pavyzdžiui, apibendrinti labai ilgą tekstą ar samprotauti remiantis daugybe užrašų iš karto. Tada klausimas ne debesis ar ne, o koks debesis ir su kokiomis garantijomis.

Pavyzdžiui, Apple sukūrė Private Cloud Compute taip, kad duomenys būtų naudojami **tik atsakyti į užklausą ir paskui jokia forma nesaugomi**, be prieigos net savo darbuotojams, ir skelbia kiekvieną savo serverių programinės įrangos versiją, kad nepriklausomi tyrėjai galėtų ją patikrinti. Tai patikrinamas įsipareigojimas, o ne pažadas privatumo politikoje.

Protinga, kai pasiskirstymas matomas: kas vyksta tavo įrenginyje ir kas iš jo išeina, ir kai gali rinktis.

## Kaip sužinoti, ar programėlė transkribuoja vietoje?

Įjunk telefone lėktuvo režimą ir įrašyk minutę. Jei transkripcija vis tiek atsiranda, ji daroma įrenginyje. Jei laukia ryšio, ji daroma kitur. Tai geras bandymas prieš [įrašant susitikimą su iPhone](/lt/blog/kaip-irasyti-susitikima-su-iphone/).

Libretta transkribuoja tavo iPhone ir kiekvieną užrašą išsaugo kaip failą tavo paties aplanke, todėl tavo susitikimų garsui nereikia jo palikti, kad taptų tekstu.
