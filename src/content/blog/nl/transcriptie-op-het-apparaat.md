---
key: transcribir-en-el-dispositivo
title: "Wat transcriptie op het apparaat betekent"
description: "Als audio in je telefoon tekst wordt, ontvangt geen enkele server het. Wat er voor jou verandert, wat de grenzen zijn en wanneer de cloud zinvol is."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Iemand schrijft aan een tafel in een reusachtige telefoon, tussen twee bomen (met AI gemaakte afbeelding)."
category: "Privacy"
tags: ["AI op het apparaat", "Transcriptie", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transcriptie op het apparaat betekent dat het model dat spraak in tekst omzet op je iPhone, iPad of Mac draait, en dat de audio naar geen enkele server gaat om getranscribeerd te worden."
  - "Het enige wat je downloadt, is het model voor elke taal, één keer. Daarna werkt het offline."
  - "Je stem is een persoonsgegeven. Als hij het apparaat niet verlaat, hoef je je niet af te vragen wie hem bewaart, waar en hoe lang."
  - "De cloud blijft zinvol voor taken die meer rekenkracht vragen, zolang je weet wanneer hij gebruikt wordt en welke garanties hij biedt."
faq:
  - q: "Werkt transcriptie op het apparaat zonder internet?"
    a: "Ja, zodra het taalmodel gedownload is. Die download gebeurt één keer en het systeem houdt hem zelf bij; daarna kun je in vliegtuigmodus transcriberen."
  - q: "Is het slechter dan transcriberen in de cloud?"
    a: "Niet meer per se. Het spraakmodel dat Apple in 2025 presenteerde, is gemaakt voor lange audio van verderaf, zoals colleges en vergaderingen. Eigennamen en vakjargon worden nog steeds het slechtst herkend, op het apparaat en in de cloud."
  - q: "Kost het veel batterij?"
    a: "Transcriberen gebruikt de processor tijdens of vlak na de opname, dus het kost wel wat. Voor een vergadering van een uur begin je het best met een volle batterij of in de buurt van een stopcontact."
  - q: "Worden mijn opnames gebruikt om het model te trainen?"
    a: "Als de audio het apparaat niet verlaat, kan ze op geen enkele server voor training worden gebruikt. Lees bij een clouddienst het beleid, want sommige hergebruiken audio om hun modellen te verbeteren."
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
# focusKeyword: transcriptie op het apparaat
# scope: global
---

Transcriptie op het apparaat betekent dat **het model dat je stem in tekst omzet op je eigen iPhone, iPad of Mac draait**. De audio wordt naar geen enkele server geüpload om getranscribeerd te worden: ze komt binnen via de microfoon, wordt tekst en blijft waar ze was.

## Wat gebeurt er met je audio als die in de cloud wordt getranscribeerd?

Bij een transcriptie in de cloud reist de opname naar de servers van een aanbieder, wordt daar verwerkt en krijg je de tekst terug. Dat werkt goed, maar roept vragen op die niet altijd een duidelijk antwoord hebben: waar de audio wordt bewaard, hoe lang, wie ernaar kan luisteren en of ze gebruikt wordt om het model te trainen.

Dat zijn geen theoretische vragen. In januari 2026 bracht de Spaanse privacytoezichthouder AEPD in herinnering dat **de stem van een persoon in de regel als persoonsgegeven moet worden beschouwd**, en waarschuwde dat een aanbieder die audio hergebruikt om zijn model opnieuw te trainen, die gegevens voor een ander doel verwerkt. Bij een begeleide hertraining kunnen bovendien mensen de opnames beluisteren en de transcripties lezen.

## Wat verandert er als je telefoon transcribeert?

Die vragen verdwijnen. Als de audio het apparaat niet verlaat, is er geen kopie op een server die beschermd, verwijderd of teruggeëist moet worden.

Tot voor kort betekende lokaal transcriberen slechter transcriberen. In 2025 presenteerde Apple een nieuw spraakmodel voor zijn besturingssystemen dat volledig op het apparaat draait. In de presentatie zeggen ze het zonder omwegen: "de transcriptie gebeurt volledig op het apparaat, maar de modellen moeten worden gedownload." En het is juist gemaakt voor het moeilijke deel: **lange audio, met mensen ver van de microfoon**, zoals een college, een vergadering of een gesprek.

> Als de audio het apparaat niet verlaat, hoef je je niet af te vragen wie haar bewaart.

## Wat zijn de grenzen?

Lokaal transcriberen heeft voorwaarden die je goed kunt kennen:

1. **Je moet het model van elke taal downloaden.** Dat gebeurt één keer, neemt ruimte in in het systeem en niet in elke app, en werkt zichzelf daarna bij. Vervolgens werkt het offline.
2. **Het hangt af van het apparaat.** De krachtigste modellen vragen een recente processor; op oudere apparaten zijn er eenvoudigere alternatieven.
3. **Eigennamen blijven lastig.** Afkortingen, ongewone achternamen en het jargon van je vak worden het slechtst getranscribeerd, hier en in de cloud. Ze met de hand noteren terwijl je praat, blijft een goed idee, zoals we uitleggen in [een vergadering opnemen zonder het gesprek te missen](/nl/blog/vergadering-opnemen-zonder-het-gesprek-te-missen/).
4. **Het kost batterij.** Je processor doet het werk, geen server.

## Wanneer is de cloud zinvol?

Sommige taken vragen meer rekenkracht dan in een telefoon past, zoals een heel lange tekst samenvatten of over veel notities tegelijk redeneren. Dan is de vraag niet cloud of geen cloud, maar welke cloud en met welke garanties.

Apple heeft Private Cloud Compute bijvoorbeeld zo ontworpen dat gegevens **alleen worden gebruikt om het verzoek te beantwoorden en daarna in geen enkele vorm worden bewaard**, zonder toegang zelfs voor het eigen personeel, en publiceert elke versie van de serversoftware zodat onafhankelijke onderzoekers die kunnen controleren. Dat is een controleerbare toezegging, geen belofte in een privacybeleid.

Redelijk is dat de verdeling zichtbaar is: wat er op je apparaat gebeurt en wat het verlaat, en dat je zelf kunt kiezen.

## Hoe weet je of een app lokaal transcribeert?

Zet je telefoon in vliegtuigmodus en neem een minuut op. Verschijnt de transcriptie toch, dan gebeurt het op het apparaat. Blijft ze wachten op een verbinding, dan gebeurt het ergens anders. Een goede test voordat je [een vergadering opneemt met je iPhone](/nl/blog/vergadering-opnemen-met-iphone/).

Libretta transcribeert op je iPhone en bewaart elke notitie als bestand in je eigen map, zodat de audio van je vergaderingen die niet hoeft te verlaten om tekst te worden.
