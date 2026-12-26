---
key: transcribir-en-el-dispositivo
title: "Co oznacza transkrypcja na urządzeniu"
description: "Gdy dźwięk zamienia się w tekst w Twoim telefonie, żaden serwer go nie odbiera. Co to zmienia dla Ciebie, jakie ma ograniczenia i kiedy warto sięgnąć po chmurę."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Osoba pisze przy stole wewnątrz ogromnego telefonu, między dwoma drzewami (obraz wygenerowany przez AI)."
category: "Prywatność"
tags: ["AI na urządzeniu", "Transkrypcja", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkrypcja na urządzeniu oznacza, że model zamieniający mowę na tekst działa na Twoim iPhonie, iPadzie lub Macu, a dźwięk nie trafia na żaden serwer, żeby zostać przetranskrybowanym."
  - "Pobiera się tylko model dla każdego języka, jeden raz. Potem wszystko działa bez połączenia."
  - "Głos to dane osobowe. Jeśli nie opuszcza urządzenia, nie musisz się zastanawiać, kto go przechowuje, gdzie i jak długo."
  - "Chmura nadal ma sens przy zadaniach wymagających większej mocy, pod warunkiem że wiesz, kiedy jest używana i jakie daje gwarancje."
faq:
  - q: "Czy transkrypcja na urządzeniu działa bez internetu?"
    a: "Tak, po pobraniu modelu języka. To pobranie odbywa się raz, a system sam je aktualizuje; potem możesz transkrybować w trybie samolotowym."
  - q: "Czy jest gorsza niż transkrypcja w chmurze?"
    a: "Już niekoniecznie. Model mowy, który Apple zaprezentowało w 2025 roku, powstał z myślą o długim, odległym dźwięku, takim jak wykłady i spotkania. Nazwy własne i żargon nadal transkrybują się najgorzej, na urządzeniu i w chmurze."
  - q: "Czy zużywa dużo baterii?"
    a: "Transkrypcja korzysta z procesora w trakcie nagrywania lub tuż po nim, więc trochę zużywa. Na godzinne spotkanie najlepiej przyjść z naładowaną baterią albo usiąść blisko gniazdka."
  - q: "Czy moje nagrania służą do trenowania modelu?"
    a: "Jeśli dźwięk nie opuszcza urządzenia, nie może posłużyć do trenowania czegokolwiek na serwerze. W przypadku usługi w chmurze warto przeczytać jej politykę, bo niektóre wykorzystują nagrania do ulepszania swoich modeli."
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
# focusKeyword: transkrypcja na urządzeniu
# scope: global
---

Transkrypcja na urządzeniu oznacza, że **model zamieniający Twój głos na tekst działa na Twoim własnym iPhonie, iPadzie lub Macu**. Dźwięk nie jest wysyłany na żaden serwer w celu transkrypcji: wchodzi przez mikrofon, zamienia się w tekst i zostaje tam, gdzie był.

## Co dzieje się z Twoim nagraniem, gdy jest transkrybowane w chmurze?

Przy transkrypcji w chmurze nagranie trafia na serwery dostawcy, jest tam przetwarzane, a Ty dostajesz z powrotem tekst. Działa to dobrze, ale rodzi pytania, na które nie zawsze jest jasna odpowiedź: gdzie przechowywany jest dźwięk, jak długo, kto może go odsłuchać i czy służy do trenowania modelu.

To nie są pytania teoretyczne. W styczniu 2026 roku hiszpański organ ochrony danych AEPD przypomniał, że **głos człowieka należy co do zasady uznawać za dane osobowe**, i ostrzegł, że dostawca, który wykorzystuje nagrania do ponownego trenowania modelu, przetwarza te dane w innym celu. Przy nadzorowanym ponownym trenowaniu mogą też być osoby, które słuchają nagrań i czytają transkrypcje.

## Co się zmienia, jeśli transkrypcja odbywa się w telefonie?

Te pytania znikają. Jeśli dźwięk nie opuszcza urządzenia, nie ma na serwerze kopii, którą trzeba chronić, usuwać lub o którą trzeba się upominać.

Jeszcze niedawno lokalna transkrypcja oznaczała gorszą transkrypcję. W 2025 roku Apple zaprezentowało dla swoich systemów nowy model mowy, który działa w całości na urządzeniu. W prezentacji mówią to wprost: „transkrypcja odbywa się całkowicie na urządzeniu, ale modele trzeba pobrać”. I zaprojektowali go właśnie z myślą o tym, co trudne: **długim nagraniu, z ludźmi daleko od mikrofonu**, jak wykład, spotkanie czy rozmowa.

> Jeśli dźwięk nie opuszcza urządzenia, nie musisz się zastanawiać, kto go przechowuje.

## Jakie ma ograniczenia?

Lokalna transkrypcja ma warunki, które warto znać:

1. **Trzeba pobrać model dla każdego języka.** Robi się to raz, zajmuje miejsce w systemie, a nie w każdej aplikacji, i potem aktualizuje się samo. Następnie działa bez połączenia.
2. **Zależy od sprzętu.** Najbardziej zaawansowane modele wymagają nowego procesora; na starszych urządzeniach są prostsze alternatywy.
3. **Nazwy własne wciąż sprawiają trudność.** Skróty, rzadkie nazwiska i żargon Twojej branży transkrybują się najgorzej, tu i w chmurze. Zapisywanie ich ręcznie w trakcie rozmowy to nadal dobry pomysł, o czym piszemy w artykule [jak nagrać spotkanie i nie stracić wątku rozmowy](/pl/blog/jak-nagrac-spotkanie-i-nie-stracic-watku-rozmowy/).
4. **Zużywa baterię.** Pracę wykonuje Twój procesor, a nie serwer.

## Kiedy warto korzystać z chmury?

Niektóre zadania wymagają więcej mocy, niż mieści się w telefonie, na przykład streszczenie bardzo długiego tekstu albo wnioskowanie na podstawie wielu notatek naraz. Wtedy pytanie nie brzmi: chmura czy nie, tylko jaka chmura i z jakimi gwarancjami.

Apple na przykład zaprojektowało Private Cloud Compute tak, by dane były wykorzystywane **wyłącznie do odpowiedzi na zapytanie i nie były potem przechowywane w żadnej formie**, bez dostępu nawet dla własnych pracowników, i publikuje każdą wersję oprogramowania swoich serwerów, żeby niezależni badacze mogli ją sprawdzić. To zobowiązanie, które da się zweryfikować, a nie obietnica z polityki prywatności.

Rozsądne jest, by podział był widoczny: co dzieje się na Twoim urządzeniu, a co je opuszcza, i żebyś mógł o tym decydować.

## Jak sprawdzić, czy aplikacja transkrybuje lokalnie?

Włącz w telefonie tryb samolotowy i nagraj minutę. Jeśli transkrypcja i tak się pojawi, powstaje na urządzeniu. Jeśli czeka na połączenie, powstaje gdzie indziej. To dobry test, zanim [nagrasz spotkanie iPhonem](/pl/blog/jak-nagrac-spotkanie-na-iphonie/).

Libretta transkrybuje na Twoim iPhonie i zapisuje każdą notatkę jako plik w Twoim własnym folderze, więc dźwięk z Twoich spotkań nie musi go opuszczać, żeby stać się tekstem.
