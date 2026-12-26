---
key: transcribir-en-el-dispositivo
title: "Ce que signifie la transcription sur l'appareil"
description: "Quand l'audio devient texte dans votre téléphone, aucun serveur ne le reçoit. Ce qui change pour vous, ses limites et quand le cloud a du sens."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Une personne écrit à une table dans un téléphone géant, entre deux arbres (image générée par IA)."
category: "Confidentialité"
tags: ["IA sur l'appareil", "Transcription", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "La transcription sur l'appareil signifie que le modèle qui transforme la voix en texte tourne sur votre iPhone, iPad ou Mac, et que l'audio n'est envoyé à aucun serveur pour être transcrit."
  - "La seule chose téléchargée est le modèle de chaque langue, une fois. Ensuite, tout fonctionne hors connexion."
  - "La voix est une donnée personnelle. Si elle ne quitte pas l'appareil, inutile de se demander qui la conserve, où et combien de temps."
  - "Le cloud reste utile pour les tâches qui demandent plus de puissance, à condition de savoir quand il est utilisé et quelles garanties il offre."
faq:
  - q: "La transcription sur l'appareil fonctionne-t-elle sans internet ?"
    a: "Oui, une fois le modèle de la langue téléchargé. Ce téléchargement se fait une fois et le système le met à jour tout seul ; ensuite, vous pouvez transcrire en mode avion."
  - q: "Est-ce moins bon que la transcription dans le cloud ?"
    a: "Plus forcément. Le modèle vocal présenté par Apple en 2025 est conçu pour l'audio long et lointain, comme les cours et les réunions. Les noms propres et le jargon restent ce qui se transcrit le plus mal, sur l'appareil comme dans le cloud."
  - q: "Est-ce que ça consomme beaucoup de batterie ?"
    a: "Transcrire sollicite le processeur pendant l'enregistrement ou juste après, donc cela consomme un peu. Pour une réunion d'une heure, mieux vaut commencer avec la batterie chargée ou près d'une prise."
  - q: "Mes enregistrements servent-ils à entraîner le modèle ?"
    a: "Si l'audio ne quitte pas l'appareil, il ne peut servir à entraîner quoi que ce soit sur un serveur. Avec un service dans le cloud, lisez sa politique, car certains réutilisent l'audio pour améliorer leurs modèles."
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
# focusKeyword: transcription sur l'appareil
# scope: global
---

La transcription sur l'appareil signifie que **le modèle qui transforme votre voix en texte tourne sur votre propre iPhone, iPad ou Mac**. L'audio n'est envoyé à aucun serveur pour être transcrit : il entre par le micro, devient du texte et reste là où il était.

## Que devient votre audio quand il est transcrit dans le cloud ?

Avec une transcription dans le cloud, l'enregistrement part vers les serveurs d'un fournisseur, y est traité, puis on vous renvoie le texte. Cela fonctionne bien, mais soulève des questions qui n'ont pas toujours de réponse claire : où l'audio est stocké, combien de temps, qui peut l'écouter et s'il sert à entraîner le modèle.

Ce ne sont pas des questions théoriques. En janvier 2026, l'autorité espagnole de protection des données (AEPD) rappelait que **la voix d'une personne doit, en règle générale, être considérée comme une donnée personnelle**, et avertissait qu'un fournisseur qui réutilise l'audio pour réentraîner son modèle traite ces données pour une autre finalité. Lors d'un réentraînement supervisé, des personnes peuvent en outre écouter les enregistrements et lire les transcriptions.

## Qu'est-ce qui change si la transcription se fait sur votre téléphone ?

Ces questions disparaissent. Si l'audio ne quitte pas l'appareil, il n'y a pas de copie sur un serveur à protéger, effacer ou réclamer.

Jusqu'à récemment, transcrire en local voulait dire transcrire moins bien. En 2025, Apple a présenté pour ses systèmes un nouveau modèle vocal qui s'exécute entièrement sur l'appareil. Sa présentation le dit sans détour : « la transcription se fait entièrement sur l'appareil, mais il faut télécharger les modèles ». Et il a été conçu précisément pour le plus difficile : **l'audio long, avec des personnes loin du micro**, comme un cours, une réunion ou une conversation.

> Si l'audio ne quitte pas l'appareil, inutile de se demander qui le conserve.

## Quelles sont ses limites ?

Transcrire en local s'accompagne de conditions qu'il vaut mieux connaître :

1. **Il faut télécharger le modèle de chaque langue.** Cela se fait une fois, occupe de l'espace dans le système et non dans chaque app, puis se met à jour tout seul. Ensuite, tout fonctionne hors connexion.
2. **Cela dépend de l'appareil.** Les modèles les plus performants demandent un processeur récent ; sur les appareils plus anciens, il existe des alternatives plus simples.
3. **Les noms propres restent difficiles.** Sigles, noms de famille rares et jargon de votre métier sont ce qui se transcrit le plus mal, ici comme dans le cloud. Les noter à la main pendant que vous parlez reste une bonne idée, comme nous l'expliquons dans [enregistrer une réunion sans perdre le fil de la conversation](/fr/blog/enregistrer-une-reunion-sans-perdre-le-fil/).
4. **Cela consomme de la batterie.** C'est votre processeur qui travaille, pas un serveur.

## Quand le cloud a-t-il du sens ?

Certaines tâches demandent plus de puissance qu'un téléphone n'en a, comme résumer un texte très long ou raisonner sur de nombreuses notes à la fois. La question n'est alors pas cloud ou pas cloud, mais quel cloud et avec quelles garanties.

Apple, par exemple, a conçu Private Cloud Compute pour que les données servent **uniquement à répondre à la demande et ne soient conservées sous aucune forme ensuite**, sans accès même pour son personnel, et publie chaque version du logiciel de ses serveurs pour que des chercheurs indépendants puissent l'examiner. C'est un engagement vérifiable, pas une promesse de politique de confidentialité.

Le raisonnable est que la répartition soit visible : ce qui se fait sur votre appareil et ce qui en sort, et que vous puissiez choisir.

## Comment savoir si une app transcrit en local ?

Mettez le téléphone en mode avion et enregistrez une minute. Si la transcription apparaît quand même, elle se fait sur l'appareil. Si elle attend une connexion, elle se fait ailleurs. C'est un bon test avant d'[enregistrer une réunion avec l'iPhone](/fr/blog/enregistrer-une-reunion-avec-son-iphone/).

Libretta transcrit sur votre iPhone et enregistre chaque note comme un fichier dans votre propre dossier, pour que l'audio de vos réunions n'ait pas à en sortir pour devenir du texte.
