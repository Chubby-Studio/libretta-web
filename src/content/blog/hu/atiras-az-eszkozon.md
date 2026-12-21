---
key: transcribir-en-el-dispositivo
title: "Mit jelent az átírás az eszközön"
description: "Ha a hang a telefonodon belül lesz szöveggé, egyetlen szerver sem kapja meg. Mi változik számodra, mik a korlátai, és mikor éri meg a felhő."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Felülnézet egy asztalról két kávéscsészével, kezekkel és egy jegyzetfüzettel; középen egy narancssárga iPhone."
category: "Adatvédelem"
tags: ["Eszközön futó MI", "Átírás", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Az átírás az eszközön azt jelenti, hogy a beszédet szöveggé alakító modell az iPhone-odon, iPadeden vagy Maceden fut, és a hang az átíráshoz nem jut el semmilyen szerverre."
  - "Csak az egyes nyelvek modelljét kell letölteni, egyszer. Utána kapcsolat nélkül is működik."
  - "A hang személyes adat. Ha nem hagyja el az eszközt, nem kell azon gondolkodnod, ki tárolja, hol és meddig."
  - "A felhőnek továbbra is van értelme a nagyobb teljesítményt igénylő feladatoknál, ha tudod, mikor használják, és milyen garanciákat ad."
faq:
  - q: "Működik az eszközön történő átírás internet nélkül?"
    a: "Igen, ha a nyelv modellje már le van töltve. A letöltés egyszer történik meg, és a rendszer magától frissíti; utána repülőgép üzemmódban is átírhatsz."
  - q: "Rosszabb, mint a felhőben történő átírás?"
    a: "Már nem feltétlenül. Az Apple által 2025-ben bemutatott beszédmodellt hosszú, távoli hanganyagra tervezték, például előadásokra és megbeszélésekre. A tulajdonnevek és a szakzsargon továbbra is a leggyengébben átírt részek, az eszközön és a felhőben is."
  - q: "Sok akkumulátort fogyaszt?"
    a: "Az átírás a felvétel alatt vagy közvetlenül utána használja a processzort, így fogyaszt valamennyit. Egy egyórás megbeszéléshez okos feltöltött akkumulátorral vagy konnektor közelében kezdeni."
  - q: "A felvételeimet a modell tanítására használják?"
    a: "Ha a hang nem hagyja el az eszközt, semmilyen szerveren nem lehet tanításra használni. Felhőszolgáltatásnál érdemes elolvasni a szabályzatot, mert egyesek újrahasznosítják a hangot a modelljeik javítására."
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
# focusKeyword: átírás az eszközön
# scope: global
---

Az átírás az eszközön azt jelenti, hogy **a hangodat szöveggé alakító modell a saját iPhone-odon, iPadeden vagy Maceden fut**. A hangot az átíráshoz nem töltik fel semmilyen szerverre: bejön a mikrofonon, szöveggé válik, és ott marad, ahol volt.

## Mi történik a hangoddal, ha a felhőben írják át?

Felhőalapú átírásnál a felvétel egy szolgáltató szervereire utazik, ott feldolgozzák, és visszakapod a szöveget. Jól működik, de olyan kérdéseket vet fel, amelyekre nincs mindig egyértelmű válasz: hol tárolják a hangot, meddig, ki hallgathatja meg, és felhasználják-e a modell tanítására.

Ezek nem elméleti kérdések. 2026 januárjában a spanyol adatvédelmi hatóság, az AEPD emlékeztetett, hogy **egy ember hangját főszabály szerint személyes adatnak kell tekinteni**, és figyelmeztetett, hogy az a szolgáltató, amely a hangot a modellje újratanítására használja fel, más célra kezeli ezeket az adatokat. Felügyelt újratanításnál ráadásul emberek is meghallgathatják a felvételeket és elolvashatják az átiratokat.

## Mi változik, ha a telefonod ír át?

Ezek a kérdések eltűnnek. Ha a hang nem hagyja el az eszközt, nincs a szerveren másolat, amit védeni, törölni vagy visszakövetelni kellene.

Egészen a közelmúltig a helyi átírás rosszabb átírást jelentett. 2025-ben az Apple egy új beszédmodellt mutatott be a rendszereihez, amely teljes egészében az eszközön fut. A bemutatón kertelés nélkül mondják: „az átírás teljesen az eszközön történik, de a modelleket le kell tölteni.” És éppen a nehéz esetre tervezték: **hosszú hanganyagra, ahol az emberek messze vannak a mikrofontól**, például előadásra, megbeszélésre vagy beszélgetésre.

> Ha a hang nem hagyja el az eszközt, nem kell azon gondolkodnod, ki tárolja.

## Mik a korlátai?

A helyi átírásnak vannak feltételei, amelyeket érdemes ismerni:

1. **Minden nyelv modelljét le kell tölteni.** Ez egyszer történik meg, a rendszerben foglal helyet, nem minden alkalmazásban, és utána magától frissül. Ezt követően kapcsolat nélkül is működik.
2. **A készüléktől függ.** A legjobb modellekhez újabb processzor kell; régebbi eszközökön egyszerűbb alternatívák vannak.
3. **A tulajdonnevek továbbra is nehezek.** A rövidítéseket, a ritka vezetékneveket és a szakmád zsargonját írja át a legrosszabbul, itt és a felhőben is. Továbbra is jó ötlet kézzel feljegyezni őket beszélgetés közben, ahogy [a megbeszélés felvételéről szóló cikkünkben](/hu/blog/hogyan-vegyunk-fel-egy-megbeszelest/) írjuk.
4. **Fogyasztja az akkumulátort.** A munkát a processzorod végzi, nem egy szerver.

## Mikor van értelme a felhőt használni?

Vannak feladatok, amelyekhez több teljesítmény kell, mint ami egy telefonba belefér, például egy nagyon hosszú szöveg összefoglalása vagy sok jegyzet egyidejű átgondolása. Ilyenkor nem az a kérdés, hogy felhő igen vagy nem, hanem hogy melyik felhő, és milyen garanciákkal.

Az Apple például úgy tervezte a Private Cloud Compute-ot, hogy az adatokat **csak a kérés megválaszolására használják, és utána semmilyen formában nem őrzik meg**, még a saját munkatársai sem férnek hozzájuk, és a szervereinek minden szoftververzióját közzéteszi, hogy független kutatók ellenőrizhessék. Ez ellenőrizhető vállalás, nem adatvédelmi tájékoztatóban tett ígéret.

Az az észszerű, ha a felosztás látható: mi történik az eszközödön, és mi hagyja el, és hogy te választhass.

## Honnan tudod, hogy egy alkalmazás helyben ír-e át?

Kapcsold a telefont repülőgép üzemmódba, és vegyél fel egy percet. Ha az átirat így is megjelenik, az eszközön készül. Ha kapcsolatra vár, máshol készül. Jó próba, mielőtt [megbeszélést veszel fel iPhone-nal](/hu/blog/megbeszeles-felvetele-iphone-nal/).

A Libretta az iPhone-odon ír át, és minden jegyzetet fájlként ment a saját mappádba, így a megbeszéléseid hangjának nem kell elhagynia ahhoz, hogy szöveg legyen belőle.
