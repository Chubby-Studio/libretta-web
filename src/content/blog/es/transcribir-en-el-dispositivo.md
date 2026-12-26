---
key: transcribir-en-el-dispositivo
title: Qué significa transcribir en el dispositivo
description: Cuando el audio se convierte en texto dentro de tu teléfono, no hay servidor que lo reciba. Qué cambia para ti, qué límites tiene y cuándo conviene la nube.
date: 2026-11-09
category: Privacidad
author: asier
tags: [IA en el dispositivo, Transcripción, iPhone]
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Una persona escribe en una mesa dentro de un móvil gigante, entre dos árboles (imagen generada con IA)."
takeaways:
  - Transcribir en el dispositivo significa que el modelo que convierte la voz en texto se ejecuta en tu iPhone, iPad o Mac, y el audio no viaja a ningún servidor para transcribirse.
  - Lo único que se descarga es el modelo de cada idioma, una vez. Después funciona sin conexión.
  - La voz es un dato personal. Si no sale del dispositivo, no hay que preguntarse quién la guarda, dónde ni durante cuánto tiempo.
  - La nube sigue teniendo sentido para tareas que piden más potencia, siempre que sepas cuándo se usa y qué garantías ofrece.
faq:
  - q: ¿Transcribir en el dispositivo funciona sin internet?
    a: Sí, una vez descargado el modelo del idioma. Esa descarga se hace una vez y el sistema la actualiza solo; después puedes transcribir en modo avión.
  - q: ¿Es peor que transcribir en la nube?
    a: Ya no necesariamente. El modelo de voz que Apple presentó en 2025 está pensado para audio largo y lejano, como clases y reuniones. Los nombres propios y la jerga siguen siendo lo que peor se transcribe, en el dispositivo y en la nube.
  - q: ¿Gasta mucha batería?
    a: Transcribir usa el procesador durante la grabación o justo después, así que algo gasta. Para una reunión de una hora, lo prudente es empezar con la batería cargada o cerca de un enchufe.
  - q: ¿Mis grabaciones sirven para entrenar el modelo?
    a: Si el audio no sale del dispositivo, no puede usarse para entrenar nada en un servidor. Con un servicio en la nube conviene leer su política, porque algunos reutilizan el audio para mejorar sus modelos.
sources:
  - title: "Apple, WWDC25: Bring advanced speech-to-text to your app with SpeechAnalyzer"
    url: https://developer.apple.com/videos/play/wwdc2025/277/
  - title: "Apple Developer: SpeechAnalyzer"
    url: https://developer.apple.com/documentation/speech/speechanalyzer
  - title: "AEPD: Transcripción de voz con IA, implicaciones para la protección de datos (enero de 2026)"
    url: https://www.aepd.es/prensa-y-comunicacion/blog/transcripcion-de-voz-con-ai
  - title: "Apple Security Research: Private Cloud Compute (junio de 2024)"
    url: https://security.apple.com/blog/private-cloud-compute/
draft: false
# focusKeyword: transcribir en el dispositivo
# scope: global
---

Transcribir en el dispositivo quiere decir que **el modelo que convierte tu voz en texto se ejecuta en tu propio iPhone, iPad o Mac**. El audio no se sube a ningún servidor para transcribirse: entra por el micrófono, se convierte en texto y se queda donde estaba.

## ¿Qué pasa con tu audio cuando se transcribe en la nube?

En una transcripción en la nube, la grabación viaja a los servidores de un proveedor, se procesa allí y te devuelven el texto. Funciona bien, pero abre preguntas que no siempre tienen respuesta clara: dónde se guarda el audio, durante cuánto tiempo, quién puede escucharlo y si se usa para entrenar el modelo.

No son preguntas teóricas. En enero de 2026, la Agencia Española de Protección de Datos recordaba que **la voz de una persona debe considerarse, por regla general, un dato personal**, y advertía de que un proveedor que reutiliza el audio para reentrenar su modelo pasa a tratar esos datos con otra finalidad. En un reentrenamiento supervisado, además, puede haber personas que escuchen las grabaciones y lean las transcripciones.

## ¿Qué cambia si se transcribe en tu teléfono?

Que esas preguntas desaparecen. Si el audio no sale del dispositivo, no hay copia en un servidor que proteger, borrar o reclamar.

Hasta hace poco, transcribir en local era sinónimo de transcribir peor. En 2025, Apple presentó un modelo de voz nuevo para sus sistemas que se ejecuta entero en el dispositivo. En su presentación lo dicen sin rodeos: «la transcripción es completamente en el dispositivo, pero hay que descargar los modelos». Y lo diseñaron justo para lo difícil: **audio largo y con gente lejos del micrófono**, como una clase, una reunión o una conversación.

> Si el audio no sale del dispositivo, no hay que preguntarse quién lo guarda.

## ¿Qué límites tiene?

Transcribir en local tiene condiciones que conviene conocer:

1. **Hay que descargar el modelo de cada idioma.** Se hace una vez, ocupa espacio en el sistema y no en cada app, y luego se actualiza solo. Después funciona sin conexión.
2. **Depende del aparato.** Los modelos más capaces piden un procesador reciente; en dispositivos antiguos hay alternativas más sencillas.
3. **Los nombres propios siguen costando.** Siglas, apellidos poco comunes y jerga de tu sector son lo que peor se transcribe, aquí y en la nube. Apuntarlos a mano mientras hablas sigue siendo buena idea, como contamos en [cómo grabar una reunión sin perderte la conversación](/es/blog/grabar-una-reunion-sin-perderte-la-conversacion/).
4. **Gasta batería.** El trabajo lo hace tu procesador, no un servidor.

## ¿Cuándo tiene sentido usar la nube?

Hay tareas que piden más potencia de la que cabe en un teléfono, como resumir un texto muy largo o razonar sobre muchas notas a la vez. Ahí la pregunta no es nube sí o no, sino qué nube y con qué garantías.

Apple, por ejemplo, diseñó Private Cloud Compute para que los datos se usen **solo para responder a la petición y no se guarden en ninguna forma después**, sin acceso ni siquiera para su personal, y publica cada versión del software de sus servidores para que investigadores independientes la revisen. Es un compromiso verificable, no una promesa de política de privacidad.

Lo razonable es que el reparto sea visible: qué se hace en tu dispositivo y qué sale de él, y que puedas elegirlo.

## ¿Cómo saber si una app transcribe en local?

Pon el teléfono en modo avión y graba un minuto. Si la transcripción aparece igual, se hace en el dispositivo. Si se queda esperando conexión, se hace fuera. Es una buena prueba antes de [grabar una reunión con el iPhone](/es/blog/como-grabar-una-reunion-con-el-iphone/).

Libretta transcribe en tu iPhone y guarda cada nota como un archivo en tu propia carpeta, así que el audio de tus reuniones no tiene que salir de él para convertirse en texto.
