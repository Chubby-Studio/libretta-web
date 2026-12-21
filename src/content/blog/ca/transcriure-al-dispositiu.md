---
key: transcribir-en-el-dispositivo
title: "Què vol dir transcriure al dispositiu"
description: "Quan l'àudio es converteix en text dins del teu telèfon, no hi ha cap servidor que el rebi. Què canvia per a tu, quins límits té i quan convé el núvol."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Vista zenital d'una taula amb dues tasses de cafè, mans i una llibreta; al centre, un iPhone de color taronja."
category: "Privacitat"
tags: ["IA al dispositiu", "Transcripció", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transcriure al dispositiu vol dir que el model que converteix la veu en text s'executa al teu iPhone, iPad o Mac, i l'àudio no viatja a cap servidor per transcriure's."
  - "L'únic que es baixa és el model de cada idioma, una vegada. Després funciona sense connexió."
  - "La veu és una dada personal. Si no surt del dispositiu, no t'has de preguntar qui la guarda, on ni durant quant de temps."
  - "El núvol continua tenint sentit per a tasques que demanen més potència, sempre que sàpigues quan es fa servir i quines garanties ofereix."
faq:
  - q: "Transcriure al dispositiu funciona sense internet?"
    a: "Sí, un cop baixat el model de l'idioma. Aquesta baixada es fa una vegada i el sistema l'actualitza sol; després pots transcriure en mode avió."
  - q: "És pitjor que transcriure al núvol?"
    a: "Ja no necessàriament. El model de veu que Apple va presentar el 2025 està pensat per a àudio llarg i llunyà, com classes i reunions. Els noms propis i l'argot continuen sent el que pitjor es transcriu, al dispositiu i al núvol."
  - q: "Gasta molta bateria?"
    a: "Transcriure fa servir el processador durant la gravació o just després, així que alguna cosa gasta. Per a una reunió d'una hora, el prudent és començar amb la bateria carregada o a prop d'un endoll."
  - q: "Les meves gravacions serveixen per entrenar el model?"
    a: "Si l'àudio no surt del dispositiu, no pot servir per entrenar res en un servidor. Amb un servei al núvol convé llegir-ne la política, perquè alguns reutilitzen l'àudio per millorar els seus models."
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
# focusKeyword: transcriure al dispositiu
# scope: global
---

Transcriure al dispositiu vol dir que **el model que converteix la teva veu en text s'executa al teu propi iPhone, iPad o Mac**. L'àudio no es puja a cap servidor per transcriure's: entra pel micròfon, es converteix en text i es queda on era.

## Què passa amb el teu àudio quan es transcriu al núvol?

En una transcripció al núvol, la gravació viatja als servidors d'un proveïdor, s'hi processa i et tornen el text. Funciona bé, però obre preguntes que no sempre tenen una resposta clara: on es guarda l'àudio, durant quant de temps, qui el pot escoltar i si es fa servir per entrenar el model.

No són preguntes teòriques. El gener de 2026, l'Agència Espanyola de Protecció de Dades recordava que **la veu d'una persona s'ha de considerar, per regla general, una dada personal**, i advertia que un proveïdor que reutilitza l'àudio per reentrenar el seu model passa a tractar aquestes dades amb una altra finalitat. En un reentrenament supervisat, a més, hi pot haver persones que escoltin les gravacions i llegeixin les transcripcions.

## Què canvia si es transcriu al teu telèfon?

Que aquestes preguntes desapareixen. Si l'àudio no surt del dispositiu, no hi ha cap còpia en un servidor que calgui protegir, esborrar o reclamar.

Fins fa poc, transcriure en local era sinònim de transcriure pitjor. El 2025, Apple va presentar per als seus sistemes un model de veu nou que s'executa sencer al dispositiu. A la presentació ho diuen sense embuts: «la transcripció és completament al dispositiu, però cal baixar els models». I el van dissenyar justament per al que és difícil: **àudio llarg i amb gent lluny del micròfon**, com una classe, una reunió o una conversa.

> Si l'àudio no surt del dispositiu, no cal preguntar-se qui el guarda.

## Quins límits té?

Transcriure en local té condicions que convé conèixer:

1. **Cal baixar el model de cada idioma.** Es fa una vegada, ocupa espai al sistema i no a cada app, i després s'actualitza sol. Després funciona sense connexió.
2. **Depèn de l'aparell.** Els models més capaços demanen un processador recent; en dispositius antics hi ha alternatives més senzilles.
3. **Els noms propis continuen costant.** Sigles, cognoms poc comuns i l'argot del teu sector són el que pitjor es transcriu, aquí i al núvol. Apuntar-los a mà mentre parles continua sent bona idea, com expliquem a [com gravar una reunió sense perdre't la conversa](/ca/blog/com-gravar-una-reunio-sense-perdre-la-conversa/).
4. **Gasta bateria.** La feina la fa el teu processador, no un servidor.

## Quan té sentit fer servir el núvol?

Hi ha tasques que demanen més potència de la que cap en un telèfon, com resumir un text molt llarg o raonar sobre moltes notes alhora. Aquí la pregunta no és núvol sí o no, sinó quin núvol i amb quines garanties.

Apple, per exemple, va dissenyar Private Cloud Compute perquè les dades es facin servir **només per respondre la petició i no es guardin de cap manera després**, sense accés ni tan sols per al seu personal, i publica cada versió del programari dels seus servidors perquè investigadors independents la revisin. És un compromís verificable, no una promesa de política de privadesa.

El raonable és que el repartiment sigui visible: què es fa al teu dispositiu i què en surt, i que ho puguis triar.

## Com saber si una app transcriu en local?

Posa el telèfon en mode avió i grava un minut. Si la transcripció apareix igualment, es fa al dispositiu. Si es queda esperant connexió, es fa fora. És una bona prova abans de [gravar una reunió amb l'iPhone](/ca/blog/com-gravar-una-reunio-amb-iphone/).

Libretta transcriu al teu iPhone i desa cada nota com un fitxer a la teva pròpia carpeta, de manera que l'àudio de les teves reunions no n'ha de sortir per convertir-se en text.
