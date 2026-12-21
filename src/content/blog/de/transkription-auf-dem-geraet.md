---
key: transcribir-en-el-dispositivo
title: "Was Transkription auf dem Gerät bedeutet"
description: "Wird Audio in deinem Handy zu Text, empfängt es kein Server. Was sich für dich ändert, wo die Grenzen liegen und wann die Cloud sinnvoll ist."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Blick von oben auf einen Tisch mit zwei Kaffeetassen, Händen und einem Notizbuch; in der Mitte ein iPhone in Orange."
category: "Datenschutz"
tags: ["KI auf dem Gerät", "Transkription", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkription auf dem Gerät heißt, dass das Modell, das Sprache in Text verwandelt, auf deinem iPhone, iPad oder Mac läuft und das Audio zum Transkribieren an keinen Server geht."
  - "Heruntergeladen wird nur das Modell jeder Sprache, einmal. Danach funktioniert es offline."
  - "Die Stimme ist ein personenbezogenes Datum. Verlässt sie das Gerät nicht, musst du dich nicht fragen, wer sie speichert, wo und wie lange."
  - "Die Cloud ist weiter sinnvoll für Aufgaben, die mehr Rechenleistung brauchen, solange du weißt, wann sie genutzt wird und welche Garantien sie bietet."
faq:
  - q: "Funktioniert die Transkription auf dem Gerät ohne Internet?"
    a: "Ja, sobald das Sprachmodell heruntergeladen ist. Dieser Download passiert einmal, das System hält ihn aktuell; danach kannst du im Flugmodus transkribieren."
  - q: "Ist sie schlechter als die Transkription in der Cloud?"
    a: "Nicht mehr unbedingt. Das Sprachmodell, das Apple 2025 vorgestellt hat, ist für langes Audio mit Abstand zum Mikrofon gedacht, etwa Vorlesungen und Meetings. Eigennamen und Fachjargon werden weiter am schlechtesten erkannt, auf dem Gerät wie in der Cloud."
  - q: "Verbraucht sie viel Akku?"
    a: "Transkribieren beansprucht den Prozessor während der Aufnahme oder direkt danach, also kostet es etwas. Für ein einstündiges Meeting startest du am besten mit vollem Akku oder in der Nähe einer Steckdose."
  - q: "Werden meine Aufnahmen zum Trainieren des Modells verwendet?"
    a: "Wenn das Audio das Gerät nicht verlässt, kann es auf keinem Server zum Trainieren dienen. Bei einem Cloud-Dienst lohnt sich ein Blick in die Datenschutzerklärung, denn manche verwenden Audio weiter, um ihre Modelle zu verbessern."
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
# focusKeyword: transkription auf dem gerät
# scope: global
---

Transkription auf dem Gerät bedeutet, dass **das Modell, das deine Stimme in Text verwandelt, auf deinem eigenen iPhone, iPad oder Mac läuft**. Das Audio wird zum Transkribieren auf keinen Server hochgeladen: Es kommt durchs Mikrofon herein, wird zu Text und bleibt, wo es war.

## Was passiert mit deinem Audio, wenn es in der Cloud transkribiert wird?

Bei einer Cloud-Transkription reist die Aufnahme zu den Servern eines Anbieters, wird dort verarbeitet, und du bekommst den Text zurück. Das funktioniert gut, wirft aber Fragen auf, die nicht immer klar beantwortet werden: wo das Audio gespeichert wird, wie lange, wer es anhören kann und ob es zum Trainieren des Modells dient.

Das sind keine theoretischen Fragen. Im Januar 2026 erinnerte die spanische Datenschutzbehörde AEPD daran, dass **die Stimme eines Menschen in der Regel als personenbezogenes Datum gelten muss**, und warnte, dass ein Anbieter, der das Audio zum Nachtrainieren seines Modells weiterverwendet, diese Daten zu einem anderen Zweck verarbeitet. Bei einem überwachten Nachtraining können außerdem Menschen die Aufnahmen anhören und die Transkripte lesen.

## Was ändert sich, wenn auf deinem Handy transkribiert wird?

Diese Fragen fallen weg. Wenn das Audio das Gerät nicht verlässt, gibt es keine Kopie auf einem Server, die geschützt, gelöscht oder zurückgefordert werden müsste.

Bis vor Kurzem hieß lokal transkribieren schlechter transkribieren. 2025 stellte Apple ein neues Sprachmodell für seine Systeme vor, das komplett auf dem Gerät läuft. In der Präsentation heißt es ohne Umschweife: „Die Transkription läuft vollständig auf dem Gerät, aber die Modelle müssen heruntergeladen werden.“ Und es wurde genau für das Schwierige entworfen: **langes Audio, bei dem Menschen weit vom Mikrofon entfernt sind**, wie eine Vorlesung, ein Meeting oder ein Gespräch.

> Wenn das Audio das Gerät nicht verlässt, musst du dich nicht fragen, wer es speichert.

## Wo liegen die Grenzen?

Lokales Transkribieren hat Bedingungen, die man kennen sollte:

1. **Für jede Sprache muss das Modell heruntergeladen werden.** Das passiert einmal, belegt Platz im System und nicht in jeder App, und danach aktualisiert es sich selbst. Anschließend funktioniert es offline.
2. **Es hängt vom Gerät ab.** Die leistungsfähigsten Modelle brauchen einen aktuellen Prozessor; auf älteren Geräten gibt es einfachere Alternativen.
3. **Eigennamen bleiben schwierig.** Abkürzungen, seltene Nachnamen und der Jargon deiner Branche werden am schlechtesten erkannt, hier wie in der Cloud. Sie beim Sprechen von Hand zu notieren, ist weiter eine gute Idee, wie wir in [Ein Meeting aufnehmen, ohne das Gespräch zu verpassen](/de/blog/meeting-aufnehmen-ohne-das-gespraech-zu-verpassen/) erklären.
4. **Es braucht Akku.** Die Arbeit macht dein Prozessor, kein Server.

## Wann ist die Cloud sinnvoll?

Manche Aufgaben brauchen mehr Rechenleistung, als in ein Handy passt, etwa einen sehr langen Text zusammenfassen oder über viele Notizen gleichzeitig nachdenken. Dann lautet die Frage nicht Cloud ja oder nein, sondern welche Cloud und mit welchen Garantien.

Apple hat zum Beispiel Private Cloud Compute so gebaut, dass Daten **nur zur Beantwortung der Anfrage genutzt und danach in keiner Form aufbewahrt werden**, ohne Zugriff selbst für das eigene Personal, und veröffentlicht jede Version der Server-Software, damit unabhängige Forschende sie prüfen können. Das ist eine überprüfbare Zusage, kein Versprechen in einer Datenschutzerklärung.

Vernünftig ist, wenn die Aufteilung sichtbar ist: was auf deinem Gerät passiert und was es verlässt, und dass du es wählen kannst.

## Wie erkennst du, ob eine App lokal transkribiert?

Schalt das Handy in den Flugmodus und nimm eine Minute auf. Erscheint das Transkript trotzdem, passiert es auf dem Gerät. Wartet es auf eine Verbindung, passiert es woanders. Ein guter Test, bevor du [ein Meeting mit dem iPhone aufnimmst](/de/blog/meeting-mit-iphone-aufnehmen/).

Libretta transkribiert auf deinem iPhone und speichert jede Notiz als Datei in deinem eigenen Ordner, damit das Audio deiner Meetings es nicht verlassen muss, um zu Text zu werden.
