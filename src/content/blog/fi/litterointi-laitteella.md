---
key: transcribir-en-el-dispositivo
title: "Mitä litterointi laitteella tarkoittaa"
description: "Kun ääni muuttuu tekstiksi puhelimesi sisällä, mikään palvelin ei vastaanota sitä. Mitä se muuttaa sinulle, mitkä ovat rajat ja milloin pilvi on järkevä."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Ihminen kirjoittaa pöydän ääressä jättiläismäisen puhelimen sisällä kahden puun välissä (tekoälyllä luotu kuva)."
category: "Yksityisyys"
tags: ["Laitteella toimiva tekoäly", "Litterointi", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Litterointi laitteella tarkoittaa, että puheen tekstiksi muuttava malli toimii iPhonessasi, iPadissasi tai Macissasi, eikä ääntä lähetetä millekään palvelimelle litteroitavaksi."
  - "Ainoa ladattava asia on kunkin kielen malli, kerran. Sen jälkeen kaikki toimii ilman yhteyttä."
  - "Ääni on henkilötieto. Jos se ei poistu laitteelta, sinun ei tarvitse miettiä, kuka sitä säilyttää, missä ja kuinka kauan."
  - "Pilvi on edelleen järkevä tehtäviin, jotka vaativat enemmän tehoa, kunhan tiedät, milloin sitä käytetään ja mitä takuita se antaa."
faq:
  - q: "Toimiiko litterointi laitteella ilman internetiä?"
    a: "Kyllä, kun kielen malli on ladattu. Lataus tehdään kerran ja järjestelmä päivittää sen itse; sen jälkeen voit litteroida lentokonetilassa."
  - q: "Onko se huonompi kuin litterointi pilvessä?"
    a: "Ei enää välttämättä. Applen vuonna 2025 esittelemä puhemalli on tehty pitkälle ja kaukaa tulevalle äänelle, kuten luennoille ja kokouksille. Erisnimet ja ammattisanasto litteroituvat edelleen huonoiten, niin laitteella kuin pilvessä."
  - q: "Kuluttaako se paljon akkua?"
    a: "Litterointi käyttää suoritinta nauhoituksen aikana tai heti sen jälkeen, joten se kuluttaa jonkin verran. Tunnin kokoukseen kannattaa lähteä täydellä akulla tai pistorasian läheltä."
  - q: "Käytetäänkö nauhoitteitani mallin kouluttamiseen?"
    a: "Jos ääni ei poistu laitteelta, sitä ei voi käyttää minkään kouluttamiseen palvelimella. Pilvipalvelun ehdot kannattaa lukea, sillä jotkut käyttävät ääntä uudelleen malliensa parantamiseen."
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
# focusKeyword: litterointi laitteella
# scope: global
---

Litterointi laitteella tarkoittaa, että **äänesi tekstiksi muuttava malli toimii omassa iPhonessasi, iPadissasi tai Macissasi**. Ääntä ei ladata millekään palvelimelle litteroitavaksi: se tulee sisään mikrofonista, muuttuu tekstiksi ja jää sinne, missä oli.

## Mitä äänellesi tapahtuu, kun se litteroidaan pilvessä?

Pilvilitteroinnissa nauhoite matkaa palveluntarjoajan palvelimille, käsitellään siellä ja teksti palautetaan sinulle. Se toimii hyvin, mutta herättää kysymyksiä, joihin ei aina ole selvää vastausta: missä ääntä säilytetään, kuinka kauan, kuka voi kuunnella sitä ja käytetäänkö sitä mallin kouluttamiseen.

Kysymykset eivät ole teoreettisia. Tammikuussa 2026 Espanjan tietosuojaviranomainen AEPD muistutti, että **ihmisen ääntä on pääsääntöisesti pidettävä henkilötietona**, ja varoitti, että palveluntarjoaja, joka käyttää ääntä uudelleen mallinsa jatkokouluttamiseen, käsittelee tietoja eri tarkoitukseen. Valvotussa jatkokoulutuksessa ihmiset voivat lisäksi kuunnella nauhoitteita ja lukea litterointeja.

## Mikä muuttuu, jos litterointi tehdään puhelimessa?

Nämä kysymykset katoavat. Jos ääni ei poistu laitteelta, palvelimella ei ole kopiota, jota pitäisi suojata, poistaa tai vaatia takaisin.

Viime aikoihin asti paikallinen litterointi tarkoitti huonompaa litterointia. Vuonna 2025 Apple esitteli järjestelmiinsä uuden puhemallin, joka toimii kokonaan laitteella. Esittelyssä se sanotaan suoraan: "litterointi tapahtuu kokonaan laitteella, mutta mallit on ladattava." Ja se suunniteltiin juuri vaikeaan tilanteeseen: **pitkään ääneen, jossa ihmiset ovat kaukana mikrofonista**, kuten luentoon, kokoukseen tai keskusteluun.

> Jos ääni ei poistu laitteelta, sinun ei tarvitse miettiä, kuka sitä säilyttää.

## Mitkä ovat sen rajat?

Paikallisella litteroinnilla on ehtoja, jotka kannattaa tuntea:

1. **Jokaisen kielen malli on ladattava.** Se tehdään kerran, vie tilaa järjestelmästä eikä jokaisesta sovelluksesta, ja päivittyy sen jälkeen itse. Sitten kaikki toimii ilman yhteyttä.
2. **Se riippuu laitteesta.** Kyvykkäimmät mallit vaativat uuden suorittimen; vanhemmilla laitteilla on yksinkertaisempia vaihtoehtoja.
3. **Erisnimet ovat yhä hankalia.** Lyhenteet, harvinaiset sukunimet ja alasi sanasto litteroituvat huonoiten, täällä ja pilvessä. Niiden kirjoittaminen käsin puhumisen aikana on edelleen hyvä ajatus, kuten kerromme artikkelissa [näin nauhoitat kokouksen menettämättä keskustelua](/fi/blog/kokouksen-nauhoittaminen-menettamatta-keskustelua/).
4. **Se kuluttaa akkua.** Työn tekee suorittimesi, ei palvelin.

## Milloin pilven käyttö on järkevää?

Jotkin tehtävät vaativat enemmän tehoa kuin puhelimeen mahtuu, kuten hyvin pitkän tekstin tiivistäminen tai päättely monesta muistiinpanosta kerralla. Silloin kysymys ei ole pilvi vai ei, vaan mikä pilvi ja millaisin takuin.

Apple esimerkiksi suunnitteli Private Cloud Computen niin, että tietoja käytetään **vain pyyntöön vastaamiseen eikä niitä säilytetä missään muodossa jälkeenpäin**, ilman pääsyä edes omalle henkilöstölle, ja julkaisee palvelinohjelmistonsa jokaisen version, jotta riippumattomat tutkijat voivat tarkastaa sen. Se on todennettavissa oleva sitoumus, ei tietosuojaselosteen lupaus.

Järkevää on, että jako näkyy: mitä laitteellasi tehdään ja mitä siltä lähtee, ja että voit valita.

## Mistä tiedät, litteroiko sovellus paikallisesti?

Laita puhelin lentokonetilaan ja nauhoita minuutti. Jos litterointi ilmestyy silti, se tehdään laitteella. Jos se jää odottamaan yhteyttä, se tehdään muualla. Hyvä testi ennen kuin [nauhoitat kokouksen iPhonella](/fi/blog/palaverin-nauhoitus-iphonella/).

Libretta litteroi iPhonessasi ja tallentaa jokaisen muistiinpanon tiedostona omaan kansioosi, joten kokoustesi äänen ei tarvitse poistua sieltä muuttuakseen tekstiksi.
