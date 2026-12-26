---
key: transcribir-en-el-dispositivo
title: "什麼是設備端語音轉錄？"
description: "當音頻在你的手機裏變成文字，就沒有任何伺服器會收到它。這對你意味着什麼、有哪些局限，以及什麼時候用雲端仍然合理。"
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "一個人在兩棵樹之間的巨大手機裏伏案書寫（AI 生成圖片）。"
category: "私隱"
tags: ["裝置端 AI", "轉錄", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "設備端轉錄是指把語音變成文字的模型在你的 iPhone、iPad 或 Mac 上運行，音頻不會為了轉錄而傳到任何伺服器。"
  - "唯一需要下載的是每種語言的模型，只下載一次。之後就能離線使用。"
  - "你的聲音是個人數據。如果它不離開設備，你就不必去想誰在保存它、存在哪裏、存多久。"
  - "對於需要更強運算能力的任務，雲端仍然有意義，前提是你知道它何時被使用、提供什麼保障。"
faq:
  - q: "設備端轉錄不上網也能用嗎？"
    a: "可以，只要語言模型已經下載好。下載只需要一次，系統會自動保持更新；之後在飛行模式下也能轉錄。"
  - q: "它比雲端轉錄差嗎？"
    a: "現在不一定了。Apple 在 2025 年推出的語音模型，專為講座、會議這類時間長、離麥克風遠的音頻設計。專有名詞和專業術語仍然是最容易轉錯的，無論在設備上還是在雲端。"
  - q: "會很耗電嗎？"
    a: "轉錄會在錄音時或剛錄完時用到處理器，所以確實會耗一些電。一小時的會議，最好滿電開始，或者靠近插座。"
  - q: "我的錄音會被用來訓練模型嗎？"
    a: "如果音頻不離開設備，就不可能被用來在伺服器上訓練任何東西。如果用的是雲服務，請讀一下它的政策，因為有些服務會把音頻再拿去改進模型。"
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
# focusKeyword: 設備端轉錄
# scope: global
---

設備端轉錄是指，**把你的聲音變成文字的模型，就在你自己的 iPhone、iPad 或 Mac 上運行**。音頻不會為了轉錄而上傳到任何伺服器：它從麥克風進來，變成文字，然後留在原地。

## 在雲端轉錄時，你的音頻會怎樣？

用雲端轉錄，錄音會被傳到服務商的伺服器，在那裏處理，再把文字返回給你。效果不錯，但會帶來一些並不總有明確答案的問題：音頻存在哪裏、存多久、誰能聽到、會不會被用來訓練模型。

這些問題並非紙上談兵。2026 年 1 月，西班牙數據保護局（AEPD）指出，**一個人的聲音原則上應被視為個人數據**，並提醒説，把音頻再拿去重新訓練模型的服務商，是在出於另一個目的處理這些數據。在有人參與的重新訓練中，還可能有人去聽錄音、讀轉錄文字。

## 在手機上轉錄，有什麼不同？

這些問題就不存在了。音頻不離開設備，伺服器上就沒有需要保護、刪除或要回來的副本。

直到不久前，本地轉錄還意味着轉得更差。2025 年，Apple 為其操作系統推出了一個完全在設備上運行的新語音模型。他們的發表講得很直白：「轉錄完全在設備上進行，但模型需要下載。」而且它是為最難的部分設計的：**時間長、説話人離麥克風遠的音頻**，比如講座、會議或對話。

> 如果音頻不離開設備，你就不必去想誰在保存它。

## 它有哪些局限？

本地轉錄有幾個值得了解的條件：

1. **每種語言都要下載模型**。只需一次，佔用的是系統空間而不是每個 App 的空間，之後會自動更新。從此可以離線使用。
2. **取決於設備**。能力最強的模型需要較新的處理器；在舊設備上有更簡單的替代方案。
3. **專有名詞仍然難**。縮寫、少見的姓氏和你所在行業的術語，無論在本地還是在雲端都最容易轉錯。説話時順手記下來仍然是個好主意，我們在[如何錄下會議，又不錯過對話](/zh-hk/blog/jyu-ho-luk-haa-wui-ji-bat-co-gwo-deoi-waa/)裏講過。
4. **會耗電**。幹活的是你的處理器，而不是伺服器。

## 什麼時候用雲端才合理？

有些任務需要的運算能力超出了手機的容量，比如總結一篇很長的文字，或同時基於大量筆記進行推理。這時的問題不是用不用雲端，而是用哪種雲端、有什麼保障。

比如 Apple 設計的 Private Cloud Compute，讓數據**只用於回應請求，之後不以任何形式保留**，連 Apple 自己的員工也無法存取；它還公開每一個版本的伺服器軟件，供獨立研究人員檢查。這是可以驗證的承諾，而不是隱私政策裏的一句保證。

合理的做法是讓這種分工清晰可見：哪些在你的設備上完成，哪些會離開設備，而且由你來選擇。

## 怎麼判斷一個 App 是否在本地轉錄？

把手機切到飛行模式，錄一分鐘。如果轉錄文字照樣出現，就是在設備上完成的。如果一直在等網絡，那就是在別處完成的。在你[用 iPhone 錄製會議](/zh-hk/blog/iphone-wui-luk-yam/)之前，這是個不錯的測試。

Libretta 在你的 iPhone 上轉錄，並把每條筆記作為文件保存在你自己的文件夾裏，所以你的會議錄音不必離開設備就能變成文字。
