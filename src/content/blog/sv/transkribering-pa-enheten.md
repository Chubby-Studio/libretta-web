---
key: transcribir-en-el-dispositivo
title: "Vad transkribering på enheten betyder"
description: "När ljud blir text inuti din telefon tar ingen server emot det. Vad det ändrar för dig, vilka gränser det har och när molnet är vettigt."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Ett bord sett ovanifrån med två kaffekoppar, händer och ett anteckningsblock; i mitten en iPhone i orange."
category: "Integritet"
tags: ["AI på enheten", "Transkribering", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkribering på enheten betyder att modellen som gör tal till text körs på din iPhone, iPad eller Mac, och att ljudet inte skickas till någon server för att transkriberas."
  - "Det enda som laddas ner är modellen för varje språk, en gång. Sedan fungerar det utan uppkoppling."
  - "Rösten är en personuppgift. Om den inte lämnar enheten behöver du inte undra vem som sparar den, var eller hur länge."
  - "Molnet är fortfarande vettigt för uppgifter som kräver mer kraft, så länge du vet när det används och vilka garantier det ger."
faq:
  - q: "Fungerar transkribering på enheten utan internet?"
    a: "Ja, när språkmodellen väl är nedladdad. Nedladdningen görs en gång och systemet håller den uppdaterad; sedan kan du transkribera i flygplansläge."
  - q: "Är det sämre än att transkribera i molnet?"
    a: "Inte längre nödvändigtvis. Talmodellen som Apple presenterade 2025 är byggd för långt ljud på avstånd, som föreläsningar och möten. Egennamn och fackjargong är fortfarande det som transkriberas sämst, på enheten och i molnet."
  - q: "Drar det mycket batteri?"
    a: "Transkribering använder processorn under inspelningen eller strax efter, så det drar en del. Inför ett möte på en timme är det klokt att börja med laddat batteri eller nära ett uttag."
  - q: "Används mina inspelningar för att träna modellen?"
    a: "Om ljudet inte lämnar enheten kan det inte användas för att träna något på en server. Med en molntjänst är det värt att läsa dess villkor, eftersom vissa återanvänder ljud för att förbättra sina modeller."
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
# focusKeyword: transkribering på enheten
# scope: global
---

Transkribering på enheten betyder att **modellen som gör din röst till text körs på din egen iPhone, iPad eller Mac**. Ljudet laddas inte upp till någon server för att transkriberas: det kommer in genom mikrofonen, blir text och stannar där det var.

## Vad händer med ditt ljud när det transkriberas i molnet?

Vid transkribering i molnet skickas inspelningen till en leverantörs servrar, bearbetas där och du får tillbaka texten. Det fungerar bra, men väcker frågor som inte alltid har ett tydligt svar: var ljudet lagras, hur länge, vem som kan lyssna på det och om det används för att träna modellen.

Det är inga teoretiska frågor. I januari 2026 påminde den spanska dataskyddsmyndigheten AEPD om att **en persons röst som regel ska betraktas som en personuppgift**, och varnade för att en leverantör som återanvänder ljud för att träna om sin modell behandlar uppgifterna för ett annat ändamål. Vid en övervakad omträning kan dessutom människor lyssna på inspelningarna och läsa transkriptionerna.

## Vad ändras om telefonen transkriberar?

De frågorna försvinner. Om ljudet inte lämnar enheten finns det ingen kopia på en server som behöver skyddas, raderas eller krävas tillbaka.

Fram till nyligen betydde lokal transkribering sämre transkribering. År 2025 presenterade Apple en ny talmodell för sina system som körs helt på enheten. I presentationen säger de det rakt ut: "transkriberingen sker helt på enheten, men modellerna måste laddas ner". Och den är byggd just för det svåra: **långt ljud, med människor långt från mikrofonen**, som en föreläsning, ett möte eller ett samtal.

> Om ljudet inte lämnar enheten behöver du inte undra vem som sparar det.

## Vilka gränser finns det?

Lokal transkribering har villkor som är bra att känna till:

1. **Modellen för varje språk måste laddas ner.** Det görs en gång, tar plats i systemet och inte i varje app, och uppdateras sedan av sig själv. Därefter fungerar det utan uppkoppling.
2. **Det beror på enheten.** De mest kapabla modellerna kräver en ny processor; på äldre enheter finns enklare alternativ.
3. **Egennamn är fortfarande svåra.** Förkortningar, ovanliga efternamn och jargongen i din bransch är det som transkriberas sämst, här och i molnet. Att skriva ner dem för hand medan ni pratar är fortfarande en bra idé, som vi berättar i [så spelar du in ett möte utan att missa samtalet](/sv/blog/spela-in-ett-mote-utan-att-missa-samtalet/).
4. **Det drar batteri.** Det är din processor som gör jobbet, inte en server.

## När är det vettigt att använda molnet?

Vissa uppgifter kräver mer kraft än vad som ryms i en telefon, som att sammanfatta en mycket lång text eller resonera över många anteckningar på en gång. Då är frågan inte moln eller inte, utan vilket moln och med vilka garantier.

Apple har till exempel byggt Private Cloud Compute så att data **bara används för att svara på förfrågan och inte sparas i någon form efteråt**, utan åtkomst ens för den egna personalen, och publicerar varje version av serverprogramvaran så att oberoende forskare kan granska den. Det är ett åtagande som går att kontrollera, inte ett löfte i en integritetspolicy.

Det rimliga är att fördelningen syns: vad som görs på din enhet och vad som lämnar den, och att du kan välja.

## Hur vet du om en app transkriberar lokalt?

Sätt telefonen i flygplansläge och spela in en minut. Om transkriptionen ändå dyker upp sker den på enheten. Om den väntar på uppkoppling sker den någon annanstans. Ett bra test innan du [spelar in ett möte med iPhone](/sv/blog/spela-in-mote-med-iphone/).

Libretta transkriberar på din iPhone och sparar varje anteckning som en fil i din egen mapp, så ljudet från dina möten behöver inte lämna den för att bli text.
