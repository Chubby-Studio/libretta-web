---
key: voice-memos-max-length
title: "아이폰 음성 메모 녹음 시간 제한과 녹음이 끊기는 이유"
description: "Apple은 음성 메모에 시간 제한을 두지 않으며, 남은 저장 공간이 한도를 정합니다. 1시간 녹음의 용량, 녹음이 끊기는 이유, 긴 녹음 준비법을 정리했습니다."
date: 2026-12-25
image: ../es/cuanto-graba-notas-de-voz-iphone.png
imageAlt: "긴 테이블 앞쪽에 화면을 아래로 하고 놓인 주황색 아이폰. 뒤쪽에는 역광 속에 흐릿하게 여러 사람이 양쪽에 앉아 있다(AI 생성 이미지)."
category: "Apple 가이드"
tags: ["음성 메모", "iPhone", "텍스트 변환"]
author: asier
translatedFrom: es
takeaways:
  - "Apple은 음성 메모의 최대 녹음 시간을 밝히지 않습니다. 실제 한도는 아이폰의 남은 저장 공간과 배터리입니다."
  - "Notebookcheck의 측정에 따르면 1시간 녹음은 압축 음질로 약 30MB, 무손실로 약 100MB를 차지합니다."
  - "다른 앱이 오디오를 재생하기 시작하면 음성 메모는 녹음을 멈춥니다. 소리만 나지 않으면 녹음 중에 다른 앱을 써도 됩니다."
  - "방해 금지 모드는 전화와 알림을 무음으로 하지만 알람은 그대로 울립니다. 긴 녹음을 하기 전에 울릴 예정인 알람을 꺼 두세요."
faq:
  - q: "음성 메모로 2시간짜리 수업이나 회의를 녹음할 수 있나요?"
    a: "네. 2시간은 압축 음질로 약 60MB입니다. 저장 공간과 배터리를 확인하고, 방해 금지 모드를 켜고, 녹음하는 동안 아이폰에서 아무것도 재생하지 마세요."
  - q: "화면을 잠가도 음성 메모가 계속 녹음하나요?"
    a: "Apple 설명서에는 나와 있지 않습니다. Apple 포럼에는 녹음이 계속되고 잠금을 풀지 않은 채 화면을 탭해 일시 정지할 수 있다는 사용자가 있습니다. 중요한 녹음을 하기 전에 내 아이폰으로 몇 분 시험해 보세요."
  - q: "녹음 중에 전화가 오면 어떻게 되나요?"
    a: "Apple은 음성 메모에 대해 자세히 설명하지 않지만, 개발자에게는 따로 요청하지 않은 앱의 오디오가 걸려 온 전화로 중단된다고 안내합니다. 시작하기 전에 방해 금지 모드를 켜 두는 편이 안전합니다."
  - q: "음성 메모가 한국어를 텍스트로 변환하나요?"
    a: "네, iPhone 12 이상에서 됩니다. 다만 Apple은 모든 국가나 지역에서 텍스트 변환을 쓸 수 있는 것은 아니라고 안내합니다."
sources:
  - title: "Apple, iPhone User Guide: Make a recording in Voice Memos"
    url: https://support.apple.com/en-qa/guide/iphone/iph4d2a39a3b/ios
  - title: "Apple, iPhone User Guide: View a Voice Memos transcription"
    url: https://support.apple.com/en-qa/guide/iphone/iph00953a982/26/ios/26
  - title: "Apple, Voice Memos User Guide for Mac: Change settings (audio quality)"
    url: https://support.apple.com/en-qa/guide/voice-memos/vm0ba246ff3e/mac
  - title: "Apple Support: How to set and change alarms on your iPhone"
    url: https://support.apple.com/en-us/118444
  - title: "Apple Support: How to turn Do Not Disturb on or off on your iPhone"
    url: https://support.apple.com/105112
  - title: "Apple Developer: Handling audio interruptions"
    url: https://developer.apple.com/documentation/avfaudio/handling-audio-interruptions
  - title: "Notebookcheck (2026): This iPhone setting ate up 7GB of my storage"
    url: https://www.notebookcheck.net/This-iPhone-setting-ate-up-7GB-of-my-storage-it-s-a-one-click-fix.1256334.0.html
draft: false
# focusKeyword: 아이폰 음성 메모 녹음 시간 제한
# scope: global
# coverPrompt: Figma «Libretta, Imagery», página Blog, marco cuanto-graba-notas-de-voz-iphone
# related: [record-meeting-iphone, notas-de-voz, transcribir-en-el-dispositivo]
---

음성 메모에는 공개된 최대 녹음 시간이 없습니다. **Apple 설명서에는 한도가 나와 있지 않으니, 결국 아이폰의 남은 저장 공간이 정합니다**. 수업이든 인터뷰든 몇 시간짜리 회의든 녹음할 수 있습니다. 긴 녹음을 망치는 것은 대개 다른 이유이고, 거의 모두 버튼을 누르기 전에 막을 수 있습니다.

## 1시간 녹음은 용량이 얼마나 될까요?

생각보다 적습니다. Notebookcheck는 앱이 제공하는 두 가지 음질로 1분짜리 녹음을 비교했습니다. 압축은 약 500KB, 무손실은 1.7MB였습니다. 이 비율로 계산하면 이렇습니다.

| 녹음 | 압축 | 무손실 |
|---|---|---|
| 1시간 | 약 30MB | 약 100MB |
| 2시간 | 약 60MB | 약 200MB |
| 1GB가 남았을 때 | 약 33시간 | 약 10시간 |

대략적인 수치지만 결정하기에는 충분합니다. 목소리는 보통 압축 음질이면 되고, 나중에 오디오를 편집할 생각이라면 무손실이 알맞습니다. 바꾸려면 **설정** 앱을 열고 **음성 메모** 항목을 찾아 **오디오 음질** 메뉴로 들어가세요.

남은 공간은 **설정 > 일반 > iPhone 저장 공간** 메뉴에서 볼 수 있습니다. 빠듯하다면 회의 도중이 아니라 시작하기 전에 비워 두세요.

## 긴 녹음은 왜 끊길까요?

Apple 설명서에는 많은 사람이 놓치는 점이 분명히 적혀 있습니다. **다른 앱이 오디오를 재생하기 시작하면 음성 메모는 녹음을 멈춥니다**. 소리만 나지 않으면 녹음하는 동안 메일을 보거나 다른 앱에서 메모해도 됩니다.

| 생기는 일 | 막는 방법 |
|---|---|
| 동영상, WhatsApp 음성 메시지, 소리 나는 게임을 연다 | 끝날 때까지 아무것도 재생하지 않기 |
| 전화가 온다 | 방해 금지 모드 켜기 |
| 알람이 울린다 | 시작하기 전에 끄기 |
| 저장 공간이 모자란다 | 저장 공간 확인하기 |
| 배터리가 떨어진다 | 충전한 상태나 전원을 연결한 채 시작하기 |

이 중 두 줄에는 함정이 있습니다. 전화가 올 때 음성 메모가 어떻게 하는지 Apple은 설명하지 않습니다. 다만 개발자 문서에는 따로 요청하지 않은 앱의 오디오가 전화로 중단된다고 나와 있습니다. 그리고 **방해 금지 모드는 알람을 무음으로 하지 않습니다**. Apple은 알람이 그대로 울린다고 분명히 밝힙니다. 회의 중간에 맞춰 둔 알람이 있다면 꺼 두세요.

## 몇 시간짜리 녹음은 어떻게 준비할까요?

1. **저장 공간과 배터리를 확인하세요.** 가능하면 아이폰을 전원에 연결해 두세요.
2. **방해 금지 모드를 켜세요.** 그 시간에 울릴 알람도 꺼 둡니다.
3. **10초만 시험 녹음을 해 보세요.** 들어 보면 휴대폰이 너무 먼지 가장 빨리 알 수 있습니다. 어디에 두면 좋은지는 [아이폰으로 회의 녹음하는 방법](/ko/blog/iphone-hoeui-nokeum-bangbeop/)에서 설명합니다.
4. **화면을 잠글 생각이라면 전날 시험해 보세요.** 설명서에 나오지 않는 부분이니, 중요하지 않은 녹음으로 미리 알아 두는 편이 낫습니다.
5. **일시 정지를 활용하세요.** 쉬는 시간에 일시 정지를 탭하고 나중에 재개를 탭하면 모두 한 녹음에 담깁니다. 끝나면 완료를 탭해 저장하세요.

다시 녹음할 수 없는 내용이라면 기기를 하나 더 쓰세요. 어떤 설정도 사본을 대신하지 못합니다.

## 2시간 녹음에서 원하는 부분은 어떻게 찾을까요?

텍스트 변환을 쓰면 됩니다. **iPhone 12 이상** 모델에서는 음성 메모가 녹음을 텍스트로 바꿔 줍니다. 한국어를 포함해 약 10개 언어를 지원하지만 모든 국가에서 되는 것은 아닙니다.

- **읽으려면** 녹음을 열고 더 보기 메뉴를 탭한 다음 텍스트 변환 보기를 선택하세요. 전체를 복사할 수도 있습니다.
- **검색하려면** 녹음 목록을 아래로 쓸어내리고 단어를 입력하세요. 제목이나 텍스트에 그 단어가 있는 녹음이 나옵니다.
- **정확한 순간으로 가려면** 텍스트에서 단어를 선택하세요. 오디오가 그 지점으로 이동합니다.

iOS 17 이하에서 만든 예전 녹음도 말소리가 있으면 텍스트로 변환됩니다.

3초면 되는 요령이 있습니다. 무엇에 관한 녹음인지 먼저 말하고 시작하세요. [음성 메모를 정말로 다시 읽게](/ko/blog/dasi-ikge-doeneun-eumseong-memo/) 만드는 습관 가운데 하나입니다.

## 음성 메모로는 부족해지는 때는 언제일까요?

오디오는 이 앱에, 메모는 저 앱에 있을 때입니다. 한 번 하고 마는 녹음이라면 상관없지만, 매주 수업이나 회의를 녹음하면 결국 두 곳을 뒤지게 됩니다.

그래서 우리는 Libretta를 만들고 있습니다. 같은 노트에 쓰고 녹음하며, 오디오는 [내 기기에서 텍스트로 변환되고](/ko/blog/on-dibaiseu-badasseugiran/), 모든 것이 내 폴더에 Markdown 파일로 남습니다. 그때까지는 음성 메모와 핵심 세 가지를 적은 메모만으로도 충분히 잘됩니다.
