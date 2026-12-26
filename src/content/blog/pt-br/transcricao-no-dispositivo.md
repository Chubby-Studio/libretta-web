---
key: transcribir-en-el-dispositivo
title: "Transcrição no dispositivo: o que significa"
description: "Quando o áudio vira texto dentro do seu celular, nenhum servidor o recebe. O que muda para você, quais são os limites e quando a nuvem faz sentido."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Uma pessoa escreve em uma mesa dentro de um celular gigante, entre duas árvores (imagem gerada com IA)."
category: "Privacidade"
tags: ["IA no dispositivo", "Transcrição", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Transcrever no dispositivo significa que o modelo que transforma a voz em texto roda no seu iPhone, iPad ou Mac, e o áudio não viaja para nenhum servidor para ser transcrito."
  - "A única coisa baixada é o modelo de cada idioma, uma vez. Depois funciona sem conexão."
  - "A voz é um dado pessoal. Se ela não sai do dispositivo, você não precisa se perguntar quem a guarda, onde nem por quanto tempo."
  - "A nuvem continua fazendo sentido para tarefas que pedem mais potência, desde que você saiba quando ela é usada e que garantias oferece."
faq:
  - q: "A transcrição no dispositivo funciona sem internet?"
    a: "Sim, depois de baixar o modelo do idioma. Esse download é feito uma vez e o sistema o atualiza sozinho; depois você pode transcrever no modo avião."
  - q: "É pior do que transcrever na nuvem?"
    a: "Não necessariamente. O modelo de voz que a Apple apresentou em 2025 foi pensado para áudio longo e distante, como aulas e reuniões. Nomes próprios e jargão continuam sendo o que pior se transcreve, no dispositivo e na nuvem."
  - q: "Gasta muita bateria?"
    a: "Transcrever usa o processador durante a gravação ou logo depois, então gasta um pouco. Para uma reunião de uma hora, o prudente é começar com a bateria carregada ou perto de uma tomada."
  - q: "Minhas gravações servem para treinar o modelo?"
    a: "Se o áudio não sai do dispositivo, não pode ser usado para treinar nada em um servidor. Com um serviço na nuvem, vale ler a política dele, porque alguns reutilizam o áudio para melhorar seus modelos."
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

Transcrever no dispositivo quer dizer que **o modelo que transforma sua voz em texto roda no seu próprio iPhone, iPad ou Mac**. O áudio não é enviado a nenhum servidor para ser transcrito: entra pelo microfone, vira texto e fica onde estava.

## O que acontece com seu áudio quando ele é transcrito na nuvem?

Em uma transcrição na nuvem, a gravação viaja até os servidores de um provedor, é processada lá e o texto volta para você. Funciona bem, mas abre perguntas que nem sempre têm resposta clara: onde o áudio é guardado, por quanto tempo, quem pode ouvi-lo e se ele é usado para treinar o modelo.

Não são perguntas teóricas. Em janeiro de 2026, a autoridade espanhola de proteção de dados (AEPD) lembrou que **a voz de uma pessoa deve ser considerada, em regra, um dado pessoal**, e alertou que um provedor que reutiliza o áudio para retreinar seu modelo passa a tratar esses dados com outra finalidade. Em um retreinamento supervisionado, além disso, pode haver pessoas ouvindo as gravações e lendo as transcrições.

## O que muda se a transcrição acontece no seu celular?

Essas perguntas desaparecem. Se o áudio não sai do dispositivo, não há cópia em um servidor para proteger, apagar ou reclamar.

Até pouco tempo atrás, transcrever localmente era sinônimo de transcrever pior. Em 2025, a Apple apresentou um novo modelo de voz para seus sistemas que roda inteiro no dispositivo. Na apresentação, eles dizem sem rodeios: "a transcrição é totalmente no dispositivo, mas é preciso baixar os modelos". E o projetaram justamente para o difícil: **áudio longo, com pessoas longe do microfone**, como uma aula, uma reunião ou uma conversa.

> Se o áudio não sai do dispositivo, você não precisa se perguntar quem o guarda.

## Quais são os limites?

Transcrever localmente tem condições que vale conhecer:

1. **É preciso baixar o modelo de cada idioma.** Isso é feito uma vez, ocupa espaço no sistema e não em cada app, e depois se atualiza sozinho. Em seguida funciona sem conexão.
2. **Depende do aparelho.** Os modelos mais capazes pedem um processador recente; em dispositivos antigos há alternativas mais simples.
3. **Nomes próprios continuam difíceis.** Siglas, sobrenomes incomuns e o jargão da sua área são o que pior se transcreve, aqui e na nuvem. Anotá-los à mão enquanto se fala continua sendo uma boa ideia, como contamos em [como gravar uma reunião sem perder a conversa](/pt-br/blog/como-gravar-uma-reuniao-sem-perder-a-conversa/).
4. **Gasta bateria.** O trabalho é feito pelo seu processador, não por um servidor.

## Quando faz sentido usar a nuvem?

Há tarefas que pedem mais potência do que cabe em um celular, como resumir um texto muito longo ou raciocinar sobre muitas notas ao mesmo tempo. Aí a pergunta não é nuvem sim ou não, e sim qual nuvem e com que garantias.

A Apple, por exemplo, projetou o Private Cloud Compute para que os dados sejam usados **apenas para responder à solicitação e não sejam guardados de nenhuma forma depois**, sem acesso nem mesmo da própria equipe, e publica cada versão do software dos seus servidores para que pesquisadores independentes possam examiná-la. É um compromisso verificável, não uma promessa de política de privacidade.

O razoável é que a divisão seja visível: o que é feito no seu dispositivo e o que sai dele, e que você possa escolher.

## Como saber se um app transcreve localmente?

Coloque o celular no modo avião e grave um minuto. Se a transcrição aparecer mesmo assim, ela é feita no dispositivo. Se ficar esperando conexão, é feita fora. É um bom teste antes de [gravar uma reunião no iPhone](/pt-br/blog/como-gravar-reuniao-no-iphone/).

O Libretta transcreve no seu iPhone e guarda cada nota como um arquivo na sua própria pasta, então o áudio das suas reuniões não precisa sair dele para virar texto.
