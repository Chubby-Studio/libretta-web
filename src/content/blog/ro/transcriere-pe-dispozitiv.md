---
key: transcribir-en-el-dispositivo
title: "Ce înseamnă transcrierea pe dispozitiv"
description: "Când sunetul devine text în telefonul tău, niciun server nu îl primește. Ce se schimbă pentru tine, ce limite are și când merită cloudul."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "O persoană scrie la o masă în interiorul unui telefon uriaș, între doi copaci (imagine generată cu IA)."
category: "Confidențialitate"
tags: ["IA pe dispozitiv", "Transcriere", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transcrierea pe dispozitiv înseamnă că modelul care transformă vocea în text rulează pe iPhone-ul, iPad-ul sau Mac-ul tău, iar sunetul nu călătorește spre niciun server ca să fie transcris."
  - "Singurul lucru descărcat e modelul fiecărei limbi, o singură dată. Apoi funcționează fără conexiune."
  - "Vocea e o dată personală. Dacă nu părăsește dispozitivul, nu trebuie să te întrebi cine o păstrează, unde și cât timp."
  - "Cloudul are în continuare sens pentru sarcini care cer mai multă putere, cu condiția să știi când e folosit și ce garanții oferă."
faq:
  - q: "Funcționează transcrierea pe dispozitiv fără internet?"
    a: "Da, după ce ai descărcat modelul limbii. Descărcarea se face o dată și sistemul o actualizează singur; apoi poți transcrie în modul avion."
  - q: "E mai slabă decât transcrierea în cloud?"
    a: "Nu neapărat. Modelul de vorbire prezentat de Apple în 2025 e gândit pentru audio lung și îndepărtat, cum sunt cursurile și ședințele. Numele proprii și jargonul rămân ce se transcrie cel mai prost, pe dispozitiv și în cloud."
  - q: "Consumă multă baterie?"
    a: "Transcrierea folosește procesorul în timpul înregistrării sau imediat după, deci consumă ceva. Pentru o ședință de o oră, e prudent să pornești cu bateria încărcată sau aproape de o priză."
  - q: "Înregistrările mele sunt folosite pentru antrenarea modelului?"
    a: "Dacă sunetul nu părăsește dispozitivul, nu poate fi folosit pentru a antrena nimic pe un server. La un serviciu în cloud merită să-i citești politica, pentru că unele refolosesc sunetul ca să-și îmbunătățească modelele."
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
# focusKeyword: transcriere pe dispozitiv
# scope: global
---

Transcrierea pe dispozitiv înseamnă că **modelul care îți transformă vocea în text rulează pe propriul tău iPhone, iPad sau Mac**. Sunetul nu e încărcat pe niciun server ca să fie transcris: intră prin microfon, devine text și rămâne unde era.

## Ce se întâmplă cu sunetul tău când e transcris în cloud?

La o transcriere în cloud, înregistrarea ajunge pe serverele unui furnizor, e procesată acolo și primești înapoi textul. Funcționează bine, dar ridică întrebări care nu au mereu un răspuns clar: unde e păstrat sunetul, cât timp, cine îl poate asculta și dacă e folosit pentru a antrena modelul.

Nu sunt întrebări teoretice. În ianuarie 2026, autoritatea spaniolă pentru protecția datelor (AEPD) amintea că **vocea unei persoane trebuie considerată, ca regulă generală, o dată cu caracter personal**, și avertiza că un furnizor care refolosește sunetul pentru a-și reantrena modelul prelucrează acele date într-un alt scop. Într-o reantrenare supervizată pot exista, în plus, oameni care ascultă înregistrările și citesc transcrierile.

## Ce se schimbă dacă transcrierea se face pe telefonul tău?

Întrebările acestea dispar. Dacă sunetul nu părăsește dispozitivul, nu există nicio copie pe un server care să trebuiască protejată, ștearsă sau revendicată.

Până de curând, transcrierea locală însemna o transcriere mai slabă. În 2025, Apple a prezentat pentru sistemele sale un model de vorbire nou care rulează în întregime pe dispozitiv. În prezentare o spun direct: „transcrierea se face complet pe dispozitiv, dar modelele trebuie descărcate.” Și l-au conceput tocmai pentru partea grea: **audio lung, cu oameni departe de microfon**, cum ar fi un curs, o ședință sau o conversație.

> Dacă sunetul nu părăsește dispozitivul, nu trebuie să te întrebi cine îl păstrează.

## Ce limite are?

Transcrierea locală are condiții pe care e bine să le cunoști:

1. **Trebuie descărcat modelul fiecărei limbi.** Se face o dată, ocupă spațiu în sistem și nu în fiecare aplicație, apoi se actualizează singur. După aceea funcționează fără conexiune.
2. **Depinde de aparat.** Cele mai capabile modele cer un procesor recent; pe dispozitivele mai vechi există alternative mai simple.
3. **Numele proprii rămân dificile.** Acronimele, numele de familie rare și jargonul domeniului tău se transcriu cel mai prost, aici și în cloud. Să le notezi de mână în timp ce vorbiți rămâne o idee bună, cum spunem în [cum să înregistrezi o ședință fără să pierzi conversația](/ro/blog/cum-sa-inregistrezi-o-sedinta-fara-sa-pierzi-conversatia/).
4. **Consumă baterie.** Munca o face procesorul tău, nu un server.

## Când are sens să folosești cloudul?

Unele sarcini cer mai multă putere decât încape într-un telefon, cum ar fi rezumarea unui text foarte lung sau raționamentul pe multe notițe deodată. Acolo întrebarea nu e cloud sau nu, ci ce cloud și cu ce garanții.

Apple, de exemplu, a conceput Private Cloud Compute astfel încât datele să fie folosite **doar pentru a răspunde cererii și să nu fie păstrate sub nicio formă după aceea**, fără acces nici măcar pentru propriul personal, și publică fiecare versiune a software-ului serverelor sale ca cercetători independenți să o poată verifica. E un angajament verificabil, nu o promisiune dintr-o politică de confidențialitate.

Rezonabil e ca împărțirea să fie vizibilă: ce se face pe dispozitivul tău și ce iese din el, și să poți alege.

## Cum îți dai seama dacă o aplicație transcrie local?

Pune telefonul în modul avion și înregistrează un minut. Dacă transcrierea apare oricum, se face pe dispozitiv. Dacă rămâne în așteptarea conexiunii, se face în altă parte. E un test bun înainte să [înregistrezi o ședință cu iPhone-ul](/ro/blog/cum-inregistrezi-o-sedinta-pe-iphone/).

Libretta transcrie pe iPhone-ul tău și salvează fiecare notă ca fișier în propriul tău dosar, așa că sunetul ședințelor tale nu trebuie să-l părăsească pentru a deveni text.
