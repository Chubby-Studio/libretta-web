---
key: transcribir-en-el-dispositivo
title: "Hva transkribering på enheten betyr"
description: "Når lyd blir til tekst inne i telefonen din, er det ingen server som tar imot den. Hva det endrer for deg, hvilke grenser det har og når skyen gir mening."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "En person skriver ved et bord inne i en gigantisk telefon, mellom to trær (KI-generert bilde)."
category: "Personvern"
tags: ["KI på enheten", "Transkripsjon", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkribering på enheten betyr at modellen som gjør tale om til tekst, kjører på iPhone, iPad eller Mac, og at lyden ikke sendes til noen server for å transkriberes."
  - "Det eneste som lastes ned, er modellen for hvert språk, én gang. Etterpå fungerer det uten nett."
  - "Stemmen er en personopplysning. Hvis den ikke forlater enheten, trenger du ikke lure på hvem som lagrer den, hvor eller hvor lenge."
  - "Skyen gir fortsatt mening for oppgaver som krever mer kraft, så lenge du vet når den brukes og hvilke garantier den gir."
faq:
  - q: "Fungerer transkribering på enheten uten internett?"
    a: "Ja, når språkmodellen er lastet ned. Nedlastingen skjer én gang, og systemet holder den oppdatert; etterpå kan du transkribere i flymodus."
  - q: "Er det dårligere enn å transkribere i skyen?"
    a: "Ikke nødvendigvis lenger. Talemodellen Apple presenterte i 2025, er laget for lang lyd på avstand, som forelesninger og møter. Egennavn og fagsjargong er fortsatt det som transkriberes dårligst, på enheten og i skyen."
  - q: "Bruker det mye batteri?"
    a: "Transkribering bruker prosessoren under opptaket eller rett etter, så det koster litt. Før et møte på en time er det lurt å starte med fullt batteri eller i nærheten av en stikkontakt."
  - q: "Blir opptakene mine brukt til å trene modellen?"
    a: "Hvis lyden ikke forlater enheten, kan den ikke brukes til å trene noe på en server. Hos en skytjeneste lønner det seg å lese vilkårene, for noen gjenbruker lyd for å forbedre modellene sine."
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

Transkribering på enheten betyr at **modellen som gjør stemmen din om til tekst, kjører på din egen iPhone, iPad eller Mac**. Lyden lastes ikke opp til noen server for å transkriberes: den kommer inn gjennom mikrofonen, blir tekst og blir værende der den var.

## Hva skjer med lyden din når den transkriberes i skyen?

Ved transkribering i skyen reiser opptaket til en leverandørs servere, behandles der, og du får teksten tilbake. Det fungerer godt, men reiser spørsmål som ikke alltid har et klart svar: hvor lyden lagres, hvor lenge, hvem som kan høre på den, og om den brukes til å trene modellen.

Dette er ikke teoretiske spørsmål. I januar 2026 minnet det spanske datatilsynet AEPD om at **en persons stemme som hovedregel skal regnes som en personopplysning**, og advarte om at en leverandør som gjenbruker lyd for å trene modellen sin på nytt, behandler opplysningene for et annet formål. Ved overvåket ny trening kan det dessuten være mennesker som hører på opptakene og leser transkripsjonene.

## Hva endres hvis telefonen transkriberer?

Spørsmålene forsvinner. Hvis lyden ikke forlater enheten, finnes det ingen kopi på en server som må beskyttes, slettes eller kreves tilbake.

Inntil nylig betydde lokal transkribering dårligere transkribering. I 2025 presenterte Apple en ny talemodell for systemene sine som kjører helt på enheten. I presentasjonen sier de det rett ut: «transkripsjonen skjer helt på enheten, men modellene må lastes ned.» Og den er laget nettopp for det vanskelige: **lang lyd, med folk langt fra mikrofonen**, som en forelesning, et møte eller en samtale.

> Hvis lyden ikke forlater enheten, trenger du ikke lure på hvem som lagrer den.

## Hvilke grenser har det?

Lokal transkribering har vilkår som er greie å kjenne til:

1. **Modellen for hvert språk må lastes ned.** Det skjer én gang, tar plass i systemet og ikke i hver app, og oppdaterer seg selv etterpå. Deretter fungerer det uten nett.
2. **Det avhenger av enheten.** De mest kapable modellene krever en ny prosessor; på eldre enheter finnes det enklere alternativer.
3. **Egennavn er fortsatt vanskelige.** Forkortelser, uvanlige etternavn og sjargongen i bransjen din er det som transkriberes dårligst, her og i skyen. Å skrive dem ned for hånd mens dere snakker, er fortsatt lurt, som vi forteller i [slik tar du opp et møte uten å miste samtalen](/no/blog/ta-opp-et-mote-uten-a-miste-samtalen/).
4. **Det bruker batteri.** Det er prosessoren din som gjør jobben, ikke en server.

## Når gir det mening å bruke skyen?

Noen oppgaver krever mer kraft enn det er plass til i en telefon, som å oppsummere en veldig lang tekst eller resonnere over mange notater samtidig. Da er spørsmålet ikke sky eller ikke, men hvilken sky og med hvilke garantier.

Apple har for eksempel laget Private Cloud Compute slik at data **bare brukes til å svare på forespørselen og ikke lagres i noen form etterpå**, uten tilgang selv for de ansatte, og publiserer hver versjon av serverprogramvaren slik at uavhengige forskere kan kontrollere den. Det er et løfte som kan etterprøves, ikke et løfte i en personvernerklæring.

Det rimelige er at fordelingen er synlig: hva som skjer på enheten din og hva som forlater den, og at du kan velge.

## Hvordan vet du om en app transkriberer lokalt?

Sett telefonen i flymodus, og ta opp i ett minutt. Dukker transkripsjonen opp likevel, skjer det på enheten. Venter den på nett, skjer det et annet sted. En god test før du [tar opp et møte med iPhone](/no/blog/ta-opp-mote-pa-iphone/).

Libretta transkriberer på iPhone og lagrer hvert notat som en fil i din egen mappe, så lyden fra møtene dine ikke trenger å forlate den for å bli tekst.
