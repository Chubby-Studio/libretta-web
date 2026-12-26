---
key: transcribir-en-el-dispositivo
title: "Ko nozīmē transkripcija ierīcē"
description: "Kad skaņa kļūst par tekstu tavā tālrunī, to nesaņem neviens serveris. Kas tev mainās, kādi ir ierobežojumi un kad mākonis ir jēgpilns."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Cilvēks raksta pie galda milzīga telefona iekšpusē, starp diviem kokiem (ar MI ģenerēts attēls)."
category: "Privātums"
tags: ["MI ierīcē", "Transkripcija", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkripcija ierīcē nozīmē, ka modelis, kas runu pārvērš tekstā, darbojas tavā iPhone, iPad vai Mac, un skaņa transkripcijai neceļo uz nevienu serveri."
  - "Lejupielādē tikai katras valodas modeli, vienreiz. Pēc tam viss darbojas bez savienojuma."
  - "Balss ir personas dati. Ja tā neatstāj ierīci, nav jādomā, kas to glabā, kur un cik ilgi."
  - "Mākonis joprojām ir jēgpilns uzdevumiem, kam vajag vairāk jaudas, ja zini, kad to izmanto un kādas garantijas tas sniedz."
faq:
  - q: "Vai transkripcija ierīcē darbojas bez interneta?"
    a: "Jā, kad valodas modelis ir lejupielādēts. Lejupielāde notiek vienreiz, un sistēma to atjaunina pati; pēc tam vari transkribēt lidmašīnas režīmā."
  - q: "Vai tā ir sliktāka par transkripciju mākonī?"
    a: "Vairs ne obligāti. Apple 2025. gadā prezentētais runas modelis ir veidots garai un attālai skaņai, piemēram, lekcijām un sanāksmēm. Īpašvārdi un žargons joprojām tiek transkribēti vissliktāk, gan ierīcē, gan mākonī."
  - q: "Vai tā patērē daudz akumulatora?"
    a: "Transkripcija izmanto procesoru ierakstīšanas laikā vai tūlīt pēc tam, tāpēc kaut ko patērē. Stundu garai sanāksmei prātīgi ir sākt ar uzlādētu akumulatoru vai apsēsties pie kontaktligzdas."
  - q: "Vai mani ieraksti tiek izmantoti modeļa apmācībai?"
    a: "Ja skaņa neatstāj ierīci, to nevar izmantot nekā apmācībai serverī. Mākoņpakalpojumam vērts izlasīt noteikumus, jo daži atkārtoti izmanto audio, lai uzlabotu savus modeļus."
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
# focusKeyword: transkripcija ierīcē
# scope: global
---

Transkripcija ierīcē nozīmē, ka **modelis, kas tavu balsi pārvērš tekstā, darbojas tavā paša iPhone, iPad vai Mac**. Skaņa transkripcijai netiek augšupielādēta nevienā serverī: tā ienāk pa mikrofonu, kļūst par tekstu un paliek tur, kur bija.

## Kas notiek ar tavu skaņu, kad to transkribē mākonī?

Transkribējot mākonī, ieraksts ceļo uz pakalpojuma sniedzēja serveriem, tur tiek apstrādāts, un tev atgriež tekstu. Tas strādā labi, bet rada jautājumus, uz kuriem ne vienmēr ir skaidra atbilde: kur skaņa tiek glabāta, cik ilgi, kas to var noklausīties un vai to izmanto modeļa apmācībai.

Tie nav teorētiski jautājumi. 2026. gada janvārī Spānijas datu aizsardzības aģentūra AEPD atgādināja, ka **cilvēka balss parasti jāuzskata par personas datiem**, un brīdināja, ka pakalpojuma sniedzējs, kas atkārtoti izmanto audio sava modeļa pārapmācībai, šos datus apstrādā citam nolūkam. Uzraudzītas pārapmācības laikā turklāt ierakstus var klausīties un transkripcijas lasīt cilvēki.

## Kas mainās, ja transkribē tavs tālrunis?

Šie jautājumi pazūd. Ja skaņa neatstāj ierīci, serverī nav kopijas, kas būtu jāaizsargā, jādzēš vai jāpieprasa atpakaļ.

Vēl nesen vietēja transkripcija nozīmēja sliktāku transkripciju. 2025. gadā Apple savām sistēmām prezentēja jaunu runas modeli, kas pilnībā darbojas ierīcē. Prezentācijā tas pateikts tieši: „transkripcija notiek pilnībā ierīcē, bet modeļi ir jālejupielādē.” Un tas veidots tieši sarežģītajam gadījumam: **garai skaņai, kur cilvēki ir tālu no mikrofona**, piemēram, lekcijai, sanāksmei vai sarunai.

> Ja skaņa neatstāj ierīci, nav jādomā, kas to glabā.

## Kādi ir ierobežojumi?

Vietējai transkripcijai ir nosacījumi, kurus vērts zināt:

1. **Jālejupielādē katras valodas modelis.** To dara vienreiz, tas aizņem vietu sistēmā, nevis katrā lietotnē, un pēc tam atjauninās pats. Tad viss darbojas bez savienojuma.
2. **Atkarīgs no ierīces.** Jaudīgākajiem modeļiem vajag jaunu procesoru; vecākām ierīcēm ir vienkāršākas alternatīvas.
3. **Īpašvārdi joprojām sagādā grūtības.** Saīsinājumi, reti uzvārdi un tavas nozares žargons tiek transkribēti vissliktāk, šeit un mākonī. Pierakstīt tos ar roku sarunas laikā joprojām ir laba doma, kā stāstām rakstā [kā ierakstīt sanāksmi un nepalaist garām sarunu](/lv/blog/ka-ierakstit-sanaksmi-un-nepalaist-garam-sarunu/).
4. **Patērē akumulatoru.** Darbu veic tavs procesors, nevis serveris.

## Kad ir jēga izmantot mākoni?

Dažiem uzdevumiem vajag vairāk jaudas, nekā ietilpst tālrunī, piemēram, apkopot ļoti garu tekstu vai spriest par daudzām piezīmēm uzreiz. Tad jautājums nav mākonis vai ne, bet kurš mākonis un ar kādām garantijām.

Apple, piemēram, izveidoja Private Cloud Compute tā, lai dati tiktu izmantoti **tikai pieprasījuma izpildei un pēc tam netiktu glabāti nekādā veidā**, bez piekļuves pat saviem darbiniekiem, un publicē katru savu serveru programmatūras versiju, lai neatkarīgi pētnieki varētu to pārbaudīt. Tā ir pārbaudāma apņemšanās, nevis solījums privātuma politikā.

Saprātīgi, ja sadalījums ir redzams: kas notiek tavā ierīcē un kas to atstāj, un tu vari izvēlēties.

## Kā zināt, vai lietotne transkribē lokāli?

Ieslēdz tālrunī lidmašīnas režīmu un ieraksti minūti. Ja transkripcija tāpat parādās, tā tiek veikta ierīcē. Ja tā gaida savienojumu, tā tiek veikta citur. Labs tests, pirms [ieraksti sanāksmi ar iPhone](/lv/blog/ka-ierakstit-sanaksmi-ar-iphone/).

Libretta transkribē tavā iPhone un katru piezīmi saglabā kā failu tavā paša mapē, tāpēc tavu sanāksmju skaņai tā nav jāatstāj, lai kļūtu par tekstu.
