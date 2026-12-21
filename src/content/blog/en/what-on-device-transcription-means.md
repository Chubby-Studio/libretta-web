---
key: transcribir-en-el-dispositivo
title: "What on-device transcription means"
description: "When audio becomes text inside your phone, no server receives it. What changes for you, what its limits are and when the cloud makes sense."
date: 2026-11-09
image: ../../../assets/blog/mesa-iphone-cenital.png
imageAlt: "Overhead view of a table with two coffee cups, hands and a notebook; in the middle, an iPhone in orange."
category: "Privacy"
tags: ["On-device AI", "Transcription", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "On-device transcription means the model that turns speech into text runs on your iPhone, iPad or Mac, and the audio doesn't travel to any server to be transcribed."
  - "The only thing downloaded is the model for each language, once. After that it works offline."
  - "Your voice is personal data. If it doesn't leave the device, you don't have to wonder who keeps it, where or for how long."
  - "The cloud still makes sense for tasks that need more power, as long as you know when it's used and what guarantees it offers."
faq:
  - q: "Does on-device transcription work without the internet?"
    a: "Yes, once the language model is downloaded. That download happens once and the system keeps it up to date; after that you can transcribe in airplane mode."
  - q: "Is it worse than transcribing in the cloud?"
    a: "Not necessarily any more. The speech model Apple introduced in 2025 is built for long, distant audio, such as lectures and meetings. Proper names and jargon are still what transcribes worst, on the device and in the cloud."
  - q: "Does it use a lot of battery?"
    a: "Transcribing uses the processor during or right after recording, so it does use some. For an hour-long meeting, it's wise to start with a charged battery or near a plug."
  - q: "Are my recordings used to train the model?"
    a: "If the audio doesn't leave the device, it can't be used to train anything on a server. With a cloud service, read its policy, because some reuse audio to improve their models."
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
# focusKeyword: on-device transcription
# scope: global
---

On-device transcription means that **the model that turns your voice into text runs on your own iPhone, iPad or Mac**. The audio isn't uploaded to any server to be transcribed: it comes in through the microphone, becomes text and stays where it was.

## What happens to your audio when it's transcribed in the cloud?

With cloud transcription, the recording travels to a provider's servers, is processed there and the text comes back to you. It works well, but it raises questions that don't always have a clear answer: where the audio is stored, for how long, who can listen to it and whether it's used to train the model.

These aren't theoretical questions. In January 2026, the Spanish Data Protection Agency (AEPD) pointed out that **a person's voice should, as a general rule, be treated as personal data**, and warned that a provider that reuses audio to retrain its model is processing that data for a different purpose. In supervised retraining, people may also listen to the recordings and read the transcripts.

## What changes if it's transcribed on your phone?

Those questions go away. If the audio doesn't leave the device, there's no copy on a server to protect, delete or claim back.

Until recently, transcribing locally meant transcribing worse. In 2025, Apple introduced a new speech model for its operating systems that runs entirely on the device. Their presentation puts it plainly: "the transcription is completely on-device, but the models need to be downloaded". And they designed it for the hard part: **long audio, with people far from the microphone**, like a lecture, a meeting or a conversation.

> If the audio doesn't leave the device, you don't have to wonder who keeps it.

## What are its limits?

Transcribing locally comes with conditions worth knowing:

1. **You need to download the model for each language.** It happens once, takes up space in the system rather than in each app, and then updates itself. After that it works offline.
2. **It depends on the device.** The most capable models need a recent processor; on older devices there are simpler alternatives.
3. **Proper names are still hard.** Acronyms, unusual surnames and the jargon of your field are what transcribes worst, here and in the cloud. Jotting them down by hand while you talk is still a good idea, as we explain in [how to record a meeting without missing the conversation](/blog/how-to-record-a-meeting-without-missing-the-conversation/).
4. **It uses battery.** Your processor does the work, not a server.

## When does it make sense to use the cloud?

Some tasks need more power than fits in a phone, like summarizing a very long text or reasoning over many notes at once. There the question isn't cloud or no cloud, but which cloud and with what guarantees.

Apple, for example, designed Private Cloud Compute so that data is used **only to answer the request and isn't kept in any form afterwards**, with no access even for its own staff, and it publishes every version of its server software so that independent researchers can inspect it. It's a verifiable commitment, not a privacy policy promise.

What's reasonable is for the split to be visible: what happens on your device and what leaves it, and for you to be able to choose.

## How can you tell if an app transcribes locally?

Put your phone in airplane mode and record for a minute. If the transcript still appears, it's happening on the device. If it sits waiting for a connection, it's happening elsewhere. It's a good test before you [record a meeting on your iPhone](/blog/how-to-record-a-meeting-on-iphone/).

Libretta transcribes on your iPhone and saves each note as a file in your own folder, so the audio of your meetings doesn't have to leave it to become text.
