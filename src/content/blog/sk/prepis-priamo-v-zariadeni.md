---
key: transcribir-en-el-dispositivo
title: "Čo znamená prepis priamo v zariadení"
description: "Keď sa zvuk mení na text vo vašom telefóne, žiadny server ho neprijíma. Čo sa pre vás mení, aké to má limity a kedy dáva zmysel cloud."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Človek píše pri stole vnútri obrovského telefónu medzi dvoma stromami (obrázok vytvorený pomocou AI)."
category: "Súkromie"
tags: ["AI v zariadení", "Prepis", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Prepis v zariadení znamená, že model, ktorý premieňa reč na text, beží vo vašom iPhone, iPade alebo Macu a zvuk kvôli prepisu necestuje na žiadny server."
  - "Sťahuje sa len model pre každý jazyk, a to raz. Potom všetko funguje bez pripojenia."
  - "Hlas je osobný údaj. Keď neopustí zariadenie, nemusíte riešiť, kto ho uchováva, kde a ako dlho."
  - "Cloud má ďalej zmysel pre úlohy, ktoré potrebujú viac výkonu, ak viete, kedy sa používa a aké záruky ponúka."
faq:
  - q: "Funguje prepis v zariadení bez internetu?"
    a: "Áno, keď je stiahnutý model jazyka. Sťahuje sa raz a systém ho sám aktualizuje; potom môžete prepisovať aj v režime lietadlo."
  - q: "Je horší ako prepis v cloude?"
    a: "Už nie nutne. Model reči, ktorý Apple predstavil v roku 2025, je navrhnutý pre dlhý a vzdialený zvuk, ako sú prednášky a stretnutia. Vlastné mená a odborný žargón sa stále prepisujú najhoršie, v zariadení aj v cloude."
  - q: "Spotrebuje veľa batérie?"
    a: "Prepis využíva procesor počas nahrávania alebo hneď po ňom, takže niečo spotrebuje. Na hodinové stretnutie je rozumné prísť s nabitou batériou alebo si sadnúť k zásuvke."
  - q: "Používajú sa moje nahrávky na trénovanie modelu?"
    a: "Ak zvuk neopustí zariadenie, nemôže poslúžiť na trénovanie ničoho na serveri. Pri cloudovej službe sa oplatí prečítať si jej zásady, pretože niektoré zvuk opätovne využívajú na zlepšovanie svojich modelov."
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
# focusKeyword: prepis v zariadení
# scope: global
---

Prepis v zariadení znamená, že **model, ktorý premieňa váš hlas na text, beží priamo vo vašom iPhone, iPade alebo Macu**. Zvuk sa kvôli prepisu nenahráva na žiadny server: vojde mikrofónom, zmení sa na text a zostane, kde bol.

## Čo sa deje s vaším zvukom, keď sa prepisuje v cloude?

Pri prepise v cloude putuje nahrávka na servery poskytovateľa, tam sa spracuje a vám sa vráti text. Funguje to dobre, ale otvára to otázky, na ktoré nie je vždy jasná odpoveď: kde sa zvuk ukladá, ako dlho, kto ho môže počúvať a či sa používa na trénovanie modelu.

Nie sú to teoretické otázky. V januári 2026 španielsky úrad na ochranu osobných údajov AEPD pripomenul, že **hlas človeka treba spravidla považovať za osobný údaj**, a upozornil, že poskytovateľ, ktorý zvuk opätovne používa na pretrénovanie svojho modelu, spracúva tieto údaje na iný účel. Pri riadenom pretrénovaní môžu navyše nahrávky počúvať a prepisy čítať ľudia.

## Čo sa zmení, keď prepisuje váš telefón?

Tie otázky zmiznú. Keď zvuk neopustí zariadenie, neexistuje na serveri žiadna kópia, ktorú by bolo treba chrániť, mazať alebo vymáhať späť.

Ešte nedávno znamenal miestny prepis horší prepis. V roku 2025 Apple predstavil pre svoje systémy nový model reči, ktorý beží celý v zariadení. V prezentácii to hovoria bez obalu: „prepis prebieha úplne v zariadení, ale modely treba stiahnuť.“ A navrhli ho práve na to najťažšie: **dlhý zvuk s ľuďmi ďaleko od mikrofónu**, ako je prednáška, stretnutie alebo rozhovor.

> Keď zvuk neopustí zariadenie, nemusíte riešiť, kto ho uchováva.

## Aké má limity?

Miestny prepis má podmienky, ktoré sa oplatí poznať:

1. **Pre každý jazyk treba stiahnuť model.** Sťahuje sa raz, zaberá miesto v systéme, nie v každej aplikácii, a potom sa aktualizuje sám. Potom funguje bez pripojenia.
2. **Závisí od zariadenia.** Najschopnejšie modely vyžadujú nový procesor; na starších zariadeniach sú jednoduchšie alternatívy.
3. **Vlastné mená sú stále oriešok.** Skratky, nezvyčajné priezviská a žargón vášho odboru sa prepisujú najhoršie, tu aj v cloude. Zapisovať si ich ručne počas rozhovoru je stále dobrý nápad, ako píšeme v článku [ako nahrať stretnutie a neprísť pritom o rozhovor](/sk/blog/ako-nahrat-stretnutie-a-neprist-o-rozhovor/).
4. **Spotrebúva batériu.** Prácu robí váš procesor, nie server.

## Kedy dáva zmysel použiť cloud?

Niektoré úlohy potrebujú viac výkonu, než sa zmestí do telefónu, napríklad zhrnúť veľmi dlhý text alebo uvažovať nad mnohými poznámkami naraz. Vtedy otázka neznie cloud áno, alebo nie, ale aký cloud a s akými zárukami.

Apple napríklad navrhol Private Cloud Compute tak, aby sa údaje používali **len na vybavenie požiadavky a potom sa v žiadnej podobe neuchovávali**, bez prístupu aj pre vlastných zamestnancov, a zverejňuje každú verziu softvéru svojich serverov, aby ju nezávislí výskumníci mohli preveriť. Je to overiteľný záväzok, nie sľub v zásadách ochrany súkromia.

Rozumné je, aby rozdelenie bolo vidieť: čo sa deje vo vašom zariadení a čo ho opúšťa, a aby ste si mohli vybrať.

## Ako zistiť, či aplikácia prepisuje lokálne?

Zapnite v telefóne režim lietadlo a minútu nahrávajte. Ak sa prepis aj tak objaví, vzniká v zariadení. Ak čaká na pripojenie, vzniká inde. Je to dobrý test predtým, než [nahráte stretnutie na iPhone](/sk/blog/ako-nahrat-stretnutie-na-iphone/).

Libretta prepisuje vo vašom iPhone a každú poznámku ukladá ako súbor vo vašom vlastnom priečinku, takže zvuk z vašich stretnutí ho nemusí opustiť, aby sa z neho stal text.
