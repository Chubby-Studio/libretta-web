---
key: transcribir-en-el-dispositivo
title: "Apa arti transkripsi di perangkat"
description: "Saat audio menjadi teks di dalam ponselmu, tidak ada server yang menerimanya. Apa yang berubah untukmu, apa batasannya, dan kapan cloud masuk akal."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Tampak atas meja dengan dua cangkir kopi, tangan, dan buku catatan; di tengahnya, sebuah iPhone berwarna oranye."
category: "Privasi"
tags: ["AI di perangkat", "Transkripsi", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transkripsi di perangkat berarti model yang mengubah suara menjadi teks berjalan di iPhone, iPad, atau Mac kamu, dan audio tidak dikirim ke server mana pun untuk ditranskripsi."
  - "Yang diunduh hanya model untuk tiap bahasa, sekali saja. Setelah itu berjalan tanpa koneksi."
  - "Suara adalah data pribadi. Kalau tidak keluar dari perangkat, kamu tidak perlu bertanya siapa yang menyimpannya, di mana, dan berapa lama."
  - "Cloud tetap masuk akal untuk tugas yang butuh tenaga lebih, asalkan kamu tahu kapan cloud dipakai dan jaminan apa yang diberikan."
faq:
  - q: "Apakah transkripsi di perangkat bisa tanpa internet?"
    a: "Bisa, setelah model bahasanya diunduh. Unduhan itu dilakukan sekali dan sistem memperbaruinya sendiri; setelah itu kamu bisa mentranskripsi dalam mode pesawat."
  - q: "Apakah lebih buruk daripada transkripsi di cloud?"
    a: "Tidak lagi selalu begitu. Model suara yang diperkenalkan Apple pada 2025 dirancang untuk audio panjang dan jarak jauh, seperti kuliah dan rapat. Nama diri dan istilah khusus tetap yang paling buruk ditranskripsi, di perangkat maupun di cloud."
  - q: "Apakah boros baterai?"
    a: "Transkripsi memakai prosesor selama atau tepat setelah perekaman, jadi tetap ada konsumsi. Untuk rapat satu jam, sebaiknya mulai dengan baterai penuh atau dekat colokan."
  - q: "Apakah rekamanku dipakai untuk melatih model?"
    a: "Kalau audio tidak keluar dari perangkat, audio itu tidak bisa dipakai untuk melatih apa pun di server. Untuk layanan cloud, sebaiknya baca kebijakannya, karena sebagian memakai ulang audio untuk menyempurnakan model mereka."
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
# focusKeyword: transkripsi di perangkat
# scope: global
---

Transkripsi di perangkat berarti **model yang mengubah suaramu menjadi teks berjalan di iPhone, iPad, atau Mac milikmu sendiri**. Audio tidak diunggah ke server mana pun untuk ditranskripsi: masuk lewat mikrofon, berubah menjadi teks, dan tetap di tempatnya.

## Apa yang terjadi pada audiomu saat ditranskripsi di cloud?

Pada transkripsi di cloud, rekaman dikirim ke server penyedia, diproses di sana, lalu teksnya dikembalikan kepadamu. Hasilnya bagus, tetapi memunculkan pertanyaan yang tidak selalu punya jawaban jelas: di mana audio disimpan, berapa lama, siapa yang bisa mendengarkannya, dan apakah dipakai untuk melatih model.

Ini bukan pertanyaan teoretis. Pada Januari 2026, otoritas perlindungan data Spanyol (AEPD) mengingatkan bahwa **suara seseorang, sebagai aturan umum, harus dianggap data pribadi**, dan memperingatkan bahwa penyedia yang memakai ulang audio untuk melatih ulang modelnya berarti memproses data itu untuk tujuan lain. Dalam pelatihan ulang yang diawasi, bisa juga ada orang yang mendengarkan rekaman dan membaca transkripnya.

## Apa yang berubah jika ditranskripsi di ponselmu?

Pertanyaan-pertanyaan itu hilang. Kalau audio tidak keluar dari perangkat, tidak ada salinan di server yang harus dilindungi, dihapus, atau diminta kembali.

Sampai belum lama ini, transkripsi lokal identik dengan transkripsi yang lebih buruk. Pada 2025, Apple memperkenalkan model suara baru untuk sistemnya yang berjalan sepenuhnya di perangkat. Dalam presentasinya mereka berkata terus terang: "transkripsi sepenuhnya di perangkat, tetapi modelnya perlu diunduh." Dan model itu dirancang justru untuk bagian yang sulit: **audio panjang, dengan orang yang jauh dari mikrofon**, seperti kuliah, rapat, atau percakapan.

> Kalau audio tidak keluar dari perangkat, kamu tidak perlu bertanya siapa yang menyimpannya.

## Apa batasannya?

Transkripsi lokal punya syarat yang sebaiknya kamu ketahui:

1. **Model tiap bahasa harus diunduh.** Dilakukan sekali, memakan ruang di sistem dan bukan di setiap aplikasi, lalu diperbarui sendiri. Setelah itu berjalan tanpa koneksi.
2. **Tergantung perangkatnya.** Model yang paling mumpuni butuh prosesor terbaru; untuk perangkat lama ada alternatif yang lebih sederhana.
3. **Nama diri masih sulit.** Singkatan, nama keluarga yang jarang, dan istilah di bidangmu paling buruk ditranskripsi, di sini maupun di cloud. Mencatatnya dengan tangan sambil berbicara tetap ide bagus, seperti yang kami jelaskan di [cara merekam rapat tanpa kehilangan percakapan](/id/blog/cara-merekam-rapat-tanpa-kehilangan-percakapan/).
4. **Memakan baterai.** Pekerjaannya dilakukan prosesormu, bukan server.

## Kapan masuk akal memakai cloud?

Ada tugas yang butuh tenaga lebih dari yang muat di ponsel, seperti merangkum teks yang sangat panjang atau menalar banyak catatan sekaligus. Di situ pertanyaannya bukan cloud atau tidak, melainkan cloud yang mana dan dengan jaminan apa.

Apple, misalnya, merancang Private Cloud Compute agar data **hanya dipakai untuk menjawab permintaan dan tidak disimpan dalam bentuk apa pun setelahnya**, tanpa akses bahkan bagi stafnya sendiri, dan menerbitkan setiap versi perangkat lunak servernya agar peneliti independen bisa memeriksanya. Itu komitmen yang bisa diverifikasi, bukan janji kebijakan privasi.

Yang masuk akal adalah pembagiannya terlihat: apa yang dikerjakan di perangkatmu dan apa yang keluar darinya, dan kamu bisa memilih.

## Bagaimana tahu apakah aplikasi mentranskripsi secara lokal?

Aktifkan mode pesawat di ponsel dan rekam satu menit. Kalau transkrip tetap muncul, prosesnya di perangkat. Kalau menunggu koneksi, prosesnya di tempat lain. Ini tes yang bagus sebelum [merekam rapat di iPhone](/id/blog/cara-merekam-rapat-di-iphone/).

Libretta mentranskripsi di iPhone kamu dan menyimpan setiap catatan sebagai file di foldermu sendiri, jadi audio rapatmu tidak perlu keluar dari sana untuk menjadi teks.
