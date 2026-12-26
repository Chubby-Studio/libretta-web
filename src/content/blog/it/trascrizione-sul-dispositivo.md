---
key: transcribir-en-el-dispositivo
title: "Trascrizione sul dispositivo: cosa significa"
description: "Quando l'audio diventa testo dentro il telefono, nessun server lo riceve. Cosa cambia per te, che limiti ha e quando conviene il cloud."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Una persona scrive a un tavolo dentro un telefono gigante, tra due alberi (immagine generata con IA)."
category: "Privacy"
tags: ["IA sul dispositivo", "Trascrizione", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Trascrivere sul dispositivo significa che il modello che trasforma la voce in testo gira sul tuo iPhone, iPad o Mac, e l'audio non viaggia verso nessun server per essere trascritto."
  - "L'unica cosa che si scarica è il modello di ogni lingua, una volta. Poi funziona senza connessione."
  - "La voce è un dato personale. Se non esce dal dispositivo, non serve chiedersi chi la conserva, dove e per quanto tempo."
  - "Il cloud ha ancora senso per compiti che richiedono più potenza, purché tu sappia quando viene usato e che garanzie offre."
faq:
  - q: "La trascrizione sul dispositivo funziona senza internet?"
    a: "Sì, una volta scaricato il modello della lingua. Quel download si fa una volta e il sistema lo aggiorna da solo; dopo puoi trascrivere in modalità aereo."
  - q: "È peggio della trascrizione nel cloud?"
    a: "Non più necessariamente. Il modello vocale presentato da Apple nel 2025 è pensato per audio lungo e lontano, come lezioni e riunioni. Nomi propri e gergo restano ciò che si trascrive peggio, sul dispositivo e nel cloud."
  - q: "Consuma molta batteria?"
    a: "Trascrivere usa il processore durante la registrazione o subito dopo, quindi qualcosa consuma. Per una riunione di un'ora, conviene iniziare con la batteria carica o vicino a una presa."
  - q: "Le mie registrazioni servono ad addestrare il modello?"
    a: "Se l'audio non esce dal dispositivo, non può servire ad addestrare nulla su un server. Con un servizio nel cloud conviene leggere la sua informativa, perché alcuni riutilizzano l'audio per migliorare i propri modelli."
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
# focusKeyword: trascrizione sul dispositivo
# scope: global
---

Trascrivere sul dispositivo vuol dire che **il modello che trasforma la tua voce in testo gira sul tuo iPhone, iPad o Mac**. L'audio non viene caricato su nessun server per essere trascritto: entra dal microfono, diventa testo e resta dov'era.

## Cosa succede al tuo audio quando viene trascritto nel cloud?

In una trascrizione nel cloud, la registrazione viaggia verso i server di un fornitore, viene elaborata lì e ti restituiscono il testo. Funziona bene, ma apre domande che non sempre hanno una risposta chiara: dove viene conservato l'audio, per quanto tempo, chi può ascoltarlo e se viene usato per addestrare il modello.

Non sono domande teoriche. Nel gennaio 2026 l'autorità spagnola per la protezione dei dati (AEPD) ricordava che **la voce di una persona va considerata, di regola, un dato personale**, e avvertiva che un fornitore che riutilizza l'audio per riaddestrare il proprio modello tratta quei dati per una finalità diversa. In un riaddestramento supervisionato, inoltre, possono esserci persone che ascoltano le registrazioni e leggono le trascrizioni.

## Cosa cambia se la trascrizione avviene sul telefono?

Quelle domande spariscono. Se l'audio non esce dal dispositivo, non c'è nessuna copia su un server da proteggere, cancellare o reclamare.

Fino a poco tempo fa, trascrivere in locale significava trascrivere peggio. Nel 2025 Apple ha presentato per i suoi sistemi un nuovo modello vocale che gira interamente sul dispositivo. Nella presentazione lo dicono chiaramente: «la trascrizione avviene completamente sul dispositivo, ma i modelli vanno scaricati». E lo hanno progettato proprio per la parte difficile: **audio lungo e con persone lontane dal microfono**, come una lezione, una riunione o una conversazione.

> Se l'audio non esce dal dispositivo, non serve chiedersi chi lo conserva.

## Che limiti ha?

Trascrivere in locale ha delle condizioni che conviene conoscere:

1. **Bisogna scaricare il modello di ogni lingua.** Si fa una volta, occupa spazio nel sistema e non in ogni app, e poi si aggiorna da solo. Dopo funziona senza connessione.
2. **Dipende dall'apparecchio.** I modelli più capaci richiedono un processore recente; sui dispositivi più vecchi ci sono alternative più semplici.
3. **I nomi propri restano difficili.** Sigle, cognomi poco comuni e gergo del tuo settore sono ciò che si trascrive peggio, qui e nel cloud. Annotarli a mano mentre parli resta una buona idea, come raccontiamo in [come registrare una riunione senza perdere la conversazione](/it/blog/registrare-una-riunione-senza-perdere-la-conversazione/).
4. **Consuma batteria.** Il lavoro lo fa il tuo processore, non un server.

## Quando ha senso usare il cloud?

Ci sono compiti che richiedono più potenza di quanta ne stia in un telefono, come riassumere un testo molto lungo o ragionare su molte note insieme. Lì la domanda non è cloud sì o no, ma quale cloud e con quali garanzie.

Apple, per esempio, ha progettato Private Cloud Compute perché i dati vengano usati **solo per rispondere alla richiesta e non vengano conservati in alcuna forma dopo**, senza accesso nemmeno per il suo personale, e pubblica ogni versione del software dei suoi server perché ricercatori indipendenti possano esaminarla. È un impegno verificabile, non una promessa da informativa sulla privacy.

La cosa ragionevole è che la divisione sia visibile: cosa si fa sul tuo dispositivo e cosa ne esce, e che tu possa sceglierlo.

## Come capire se un'app trascrive in locale?

Metti il telefono in modalità aereo e registra un minuto. Se la trascrizione compare lo stesso, avviene sul dispositivo. Se resta in attesa di connessione, avviene altrove. È una buona prova prima di [registrare una riunione con l'iPhone](/it/blog/come-registrare-una-riunione-con-iphone/).

Libretta trascrive sul tuo iPhone e salva ogni nota come file nella tua cartella, così l'audio delle tue riunioni non deve uscirne per diventare testo.
