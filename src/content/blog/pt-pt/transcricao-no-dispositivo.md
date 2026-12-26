---
key: transcribir-en-el-dispositivo
title: "O que significa transcrever no dispositivo"
description: "Quando o áudio se torna texto dentro do telemóvel, nenhum servidor o recebe. O que muda para si, que limites tem e quando compensa a nuvem."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Uma pessoa escreve numa mesa dentro de um telemóvel gigante, entre duas árvores (imagem gerada com IA)."
category: "Privacidade"
tags: ["IA no dispositivo", "Transcrição", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transcrever no dispositivo significa que o modelo que converte a voz em texto corre no seu iPhone, iPad ou Mac, e o áudio não viaja para nenhum servidor para ser transcrito."
  - "A única coisa que se descarrega é o modelo de cada idioma, uma vez. Depois funciona sem ligação."
  - "A voz é um dado pessoal. Se não sai do dispositivo, não tem de se perguntar quem a guarda, onde nem durante quanto tempo."
  - "A nuvem continua a fazer sentido para tarefas que pedem mais potência, desde que saiba quando é usada e que garantias oferece."
faq:
  - q: "A transcrição no dispositivo funciona sem internet?"
    a: "Sim, depois de descarregado o modelo do idioma. Essa descarga faz-se uma vez e o sistema atualiza-a sozinho; depois pode transcrever em modo de voo."
  - q: "É pior do que transcrever na nuvem?"
    a: "Já não necessariamente. O modelo de voz que a Apple apresentou em 2025 foi pensado para áudio longo e distante, como aulas e reuniões. Os nomes próprios e o jargão continuam a ser o que pior se transcreve, no dispositivo e na nuvem."
  - q: "Gasta muita bateria?"
    a: "Transcrever usa o processador durante a gravação ou logo a seguir, por isso gasta alguma. Para uma reunião de uma hora, o prudente é começar com a bateria carregada ou perto de uma tomada."
  - q: "As minhas gravações servem para treinar o modelo?"
    a: "Se o áudio não sai do dispositivo, não pode ser usado para treinar nada num servidor. Com um serviço na nuvem convém ler a política dele, porque alguns reutilizam o áudio para melhorar os seus modelos."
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
# focusKeyword: transcrição no dispositivo
# scope: global
---

Transcrever no dispositivo quer dizer que **o modelo que converte a sua voz em texto corre no seu próprio iPhone, iPad ou Mac**. O áudio não é enviado para nenhum servidor para ser transcrito: entra pelo microfone, converte-se em texto e fica onde estava.

## O que acontece ao seu áudio quando é transcrito na nuvem?

Numa transcrição na nuvem, a gravação viaja até aos servidores de um fornecedor, é processada lá e devolvem-lhe o texto. Funciona bem, mas abre perguntas que nem sempre têm resposta clara: onde se guarda o áudio, durante quanto tempo, quem o pode ouvir e se é usado para treinar o modelo.

Não são perguntas teóricas. Em janeiro de 2026, a autoridade espanhola de proteção de dados (AEPD) lembrava que **a voz de uma pessoa deve ser considerada, regra geral, um dado pessoal**, e avisava que um fornecedor que reutiliza o áudio para retreinar o seu modelo passa a tratar esses dados com outra finalidade. Num retreino supervisionado pode ainda haver pessoas a ouvir as gravações e a ler as transcrições.

## O que muda se a transcrição for feita no seu telemóvel?

Essas perguntas desaparecem. Se o áudio não sai do dispositivo, não há cópia num servidor para proteger, apagar ou reclamar.

Até há pouco tempo, transcrever localmente era sinónimo de transcrever pior. Em 2025, a Apple apresentou para os seus sistemas um novo modelo de voz que corre inteiramente no dispositivo. Na apresentação dizem-no sem rodeios: «a transcrição é feita totalmente no dispositivo, mas é preciso descarregar os modelos». E desenharam-no precisamente para o difícil: **áudio longo, com pessoas longe do microfone**, como uma aula, uma reunião ou uma conversa.

> Se o áudio não sai do dispositivo, não tem de se perguntar quem o guarda.

## Que limites tem?

Transcrever localmente tem condições que convém conhecer:

1. **É preciso descarregar o modelo de cada idioma.** Faz-se uma vez, ocupa espaço no sistema e não em cada app, e depois atualiza-se sozinho. A partir daí funciona sem ligação.
2. **Depende do aparelho.** Os modelos mais capazes pedem um processador recente; em dispositivos antigos há alternativas mais simples.
3. **Os nomes próprios continuam a custar.** Siglas, apelidos pouco comuns e o jargão da sua área são o que pior se transcreve, aqui e na nuvem. Apontá-los à mão enquanto se fala continua a ser boa ideia, como contamos em [como gravar uma reunião sem perder a conversa](/pt-pt/blog/como-gravar-uma-reuniao-sem-perder-a-conversa/).
4. **Gasta bateria.** O trabalho é feito pelo seu processador, não por um servidor.

## Quando faz sentido usar a nuvem?

Há tarefas que pedem mais potência do que cabe num telemóvel, como resumir um texto muito longo ou raciocinar sobre muitas notas ao mesmo tempo. Aí a pergunta não é nuvem sim ou não, mas que nuvem e com que garantias.

A Apple, por exemplo, desenhou o Private Cloud Compute para que os dados sejam usados **apenas para responder ao pedido e não sejam guardados de nenhuma forma depois**, sem acesso sequer para o seu pessoal, e publica cada versão do software dos seus servidores para que investigadores independentes a possam analisar. É um compromisso verificável, não uma promessa de política de privacidade.

O razoável é que a divisão seja visível: o que se faz no seu dispositivo e o que sai dele, e que possa escolher.

## Como saber se uma app transcreve localmente?

Ponha o telemóvel em modo de voo e grave um minuto. Se a transcrição aparecer na mesma, é feita no dispositivo. Se ficar à espera de ligação, é feita fora. É um bom teste antes de [gravar uma reunião com o iPhone](/pt-pt/blog/como-gravar-uma-reuniao-no-iphone/).

O Libretta transcreve no seu iPhone e guarda cada nota como um ficheiro na sua própria pasta, para que o áudio das suas reuniões não tenha de sair dele para se tornar texto.
