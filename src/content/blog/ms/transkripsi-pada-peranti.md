---
key: transcribir-en-el-dispositivo
title: "Apa maksud transkripsi pada peranti"
description: "Apabila audio menjadi teks dalam telefon anda, tiada pelayan yang menerimanya. Apa yang berubah untuk anda, apa hadnya dan bila awan wajar digunakan."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Seseorang menulis di meja di dalam telefon gergasi, di antara dua pokok (imej dijana AI)."
category: "Privasi"
tags: ["AI pada peranti", "Transkripsi", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkripsi pada peranti bermaksud model yang menukar pertuturan kepada teks berjalan pada iPhone, iPad atau Mac anda, dan audio tidak dihantar ke mana-mana pelayan untuk ditranskripsi."
  - "Satu-satunya yang dimuat turun ialah model bagi setiap bahasa, sekali sahaja. Selepas itu ia berfungsi tanpa sambungan."
  - "Suara ialah data peribadi. Jika ia tidak keluar dari peranti, anda tidak perlu tertanya siapa yang menyimpannya, di mana dan berapa lama."
  - "Awan masih wajar untuk tugasan yang memerlukan lebih kuasa, asalkan anda tahu bila ia digunakan dan apa jaminannya."
faq:
  - q: "Adakah transkripsi pada peranti berfungsi tanpa internet?"
    a: "Ya, selepas model bahasa dimuat turun. Muat turun itu dibuat sekali dan sistem mengemas kininya sendiri; selepas itu anda boleh membuat transkripsi dalam mod pesawat."
  - q: "Adakah ia lebih teruk daripada transkripsi di awan?"
    a: "Tidak semestinya lagi. Model pertuturan yang diperkenalkan Apple pada 2025 direka untuk audio panjang dan jauh, seperti kuliah dan mesyuarat. Nama khas dan jargon masih paling teruk ditranskripsi, pada peranti dan di awan."
  - q: "Adakah ia menggunakan banyak bateri?"
    a: "Transkripsi menggunakan pemproses semasa atau sejurus selepas rakaman, jadi ia tetap menggunakan sedikit. Untuk mesyuarat sejam, bijak untuk bermula dengan bateri penuh atau dekat soket."
  - q: "Adakah rakaman saya digunakan untuk melatih model?"
    a: "Jika audio tidak keluar dari peranti, ia tidak boleh digunakan untuk melatih apa-apa di pelayan. Bagi perkhidmatan awan, baca polisinya, kerana ada yang menggunakan semula audio untuk menambah baik model mereka."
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
# focusKeyword: transkripsi pada peranti
# scope: global
---

Transkripsi pada peranti bermaksud **model yang menukar suara anda kepada teks berjalan pada iPhone, iPad atau Mac anda sendiri**. Audio tidak dimuat naik ke mana-mana pelayan untuk ditranskripsi: ia masuk melalui mikrofon, menjadi teks dan kekal di tempatnya.

## Apa yang berlaku kepada audio anda apabila ditranskripsi di awan?

Dalam transkripsi di awan, rakaman dihantar ke pelayan penyedia, diproses di sana dan teksnya dikembalikan kepada anda. Ia berfungsi dengan baik, tetapi menimbulkan soalan yang tidak selalu ada jawapan jelas: di mana audio disimpan, berapa lama, siapa yang boleh mendengarnya dan sama ada ia digunakan untuk melatih model.

Ini bukan soalan teori. Pada Januari 2026, pihak berkuasa perlindungan data Sepanyol (AEPD) mengingatkan bahawa **suara seseorang, sebagai peraturan umum, harus dianggap data peribadi**, dan memberi amaran bahawa penyedia yang menggunakan semula audio untuk melatih semula modelnya sedang memproses data itu untuk tujuan lain. Dalam latihan semula yang diselia, mungkin juga ada orang yang mendengar rakaman dan membaca transkrip.

## Apa yang berubah jika transkripsi dibuat dalam telefon anda?

Soalan-soalan itu hilang. Jika audio tidak keluar dari peranti, tiada salinan di pelayan yang perlu dilindungi, dipadam atau dituntut semula.

Sehingga baru-baru ini, transkripsi setempat bermaksud transkripsi yang lebih teruk. Pada 2025, Apple memperkenalkan model pertuturan baharu untuk sistemnya yang berjalan sepenuhnya pada peranti. Dalam pembentangan mereka berterus terang: "transkripsi dibuat sepenuhnya pada peranti, tetapi model perlu dimuat turun." Dan ia direka khusus untuk bahagian yang sukar: **audio panjang, dengan orang yang jauh dari mikrofon**, seperti kuliah, mesyuarat atau perbualan.

> Jika audio tidak keluar dari peranti, anda tidak perlu tertanya siapa yang menyimpannya.

## Apa hadnya?

Transkripsi setempat ada syarat yang wajar anda ketahui:

1. **Model setiap bahasa perlu dimuat turun.** Ia dibuat sekali, mengambil ruang dalam sistem dan bukan dalam setiap aplikasi, kemudian dikemas kini sendiri. Selepas itu ia berfungsi tanpa sambungan.
2. **Ia bergantung pada peranti.** Model yang paling berkebolehan memerlukan pemproses terkini; untuk peranti lama ada alternatif yang lebih ringkas.
3. **Nama khas masih sukar.** Akronim, nama keluarga yang jarang dan jargon bidang anda paling teruk ditranskripsi, di sini dan di awan. Mencatatnya dengan tangan semasa bercakap masih idea yang baik, seperti yang kami terangkan dalam [cara merakam mesyuarat tanpa terlepas perbualan](/ms/blog/cara-rakam-mesyuarat-tanpa-terlepas-perbualan/).
4. **Ia menggunakan bateri.** Kerja itu dibuat oleh pemproses anda, bukan pelayan.

## Bila wajar menggunakan awan?

Ada tugasan yang memerlukan lebih kuasa daripada yang muat dalam telefon, seperti meringkaskan teks yang sangat panjang atau menaakul banyak nota serentak. Di situ soalannya bukan awan atau tidak, tetapi awan yang mana dan dengan jaminan apa.

Apple, contohnya, mereka Private Cloud Compute supaya data digunakan **hanya untuk menjawab permintaan dan tidak disimpan dalam apa jua bentuk selepas itu**, tanpa akses walaupun untuk kakitangannya sendiri, dan menerbitkan setiap versi perisian pelayannya supaya penyelidik bebas boleh memeriksanya. Itu komitmen yang boleh disahkan, bukan janji dasar privasi.

Yang munasabah ialah pembahagiannya kelihatan: apa yang dibuat dalam peranti anda dan apa yang keluar daripadanya, dan anda boleh memilih.

## Bagaimana tahu sama ada aplikasi membuat transkripsi secara setempat?

Tukar telefon ke mod pesawat dan rakam selama seminit. Jika transkrip masih muncul, ia dibuat pada peranti. Jika ia menunggu sambungan, ia dibuat di tempat lain. Ujian yang baik sebelum anda [merakam mesyuarat di iPhone](/ms/blog/cara-rakam-mesyuarat-di-iphone/).

Libretta membuat transkripsi pada iPhone anda dan menyimpan setiap nota sebagai fail dalam folder anda sendiri, jadi audio mesyuarat anda tidak perlu keluar dari situ untuk menjadi teks.
