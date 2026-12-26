---
key: transcribir-en-el-dispositivo
title: "Co znamená přepis přímo v zařízení"
description: "Když se zvuk mění v text uvnitř vašeho telefonu, žádný server ho nepřijímá. Co se pro vás mění, jaké to má limity a kdy dává smysl cloud."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Člověk píše u stolu uvnitř obrovského telefonu mezi dvěma stromy (obrázek vytvořený pomocí AI)."
category: "Soukromí"
tags: ["AI v zařízení", "Přepis", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Přepis v zařízení znamená, že model, který převádí řeč na text, běží ve vašem iPhonu, iPadu nebo Macu a zvuk kvůli přepisu necestuje na žádný server."
  - "Stahuje se jen model pro každý jazyk, a to jednou. Potom vše funguje bez připojení."
  - "Hlas je osobní údaj. Když neopustí zařízení, nemusíte řešit, kdo ho uchovává, kde a jak dlouho."
  - "Cloud má dál smysl pro úlohy, které potřebují víc výkonu, pokud víte, kdy se používá a jaké záruky nabízí."
faq:
  - q: "Funguje přepis v zařízení bez internetu?"
    a: "Ano, jakmile je stažený model jazyka. Stahuje se jednou a systém ho sám aktualizuje; potom můžete přepisovat i v režimu letadlo."
  - q: "Je horší než přepis v cloudu?"
    a: "Už ne nutně. Model řeči, který Apple představil v roce 2025, je navržený pro dlouhý a vzdálený zvuk, jako jsou přednášky a schůzky. Vlastní jména a odborný žargon se stále přepisují nejhůř, v zařízení i v cloudu."
  - q: "Spotřebuje hodně baterie?"
    a: "Přepis využívá procesor během nahrávání nebo hned po něm, takže něco spotřebuje. Na hodinovou schůzku je rozumné přijít s nabitou baterií nebo si sednout k zásuvce."
  - q: "Používají se moje nahrávky k trénování modelu?"
    a: "Pokud zvuk neopustí zařízení, nemůže posloužit k trénování ničeho na serveru. U cloudové služby se vyplatí přečíst si její zásady, protože některé zvuk znovu využívají ke zlepšování svých modelů."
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
# focusKeyword: přepis v zařízení
# scope: global
---

Přepis v zařízení znamená, že **model, který převádí váš hlas na text, běží přímo ve vašem iPhonu, iPadu nebo Macu**. Zvuk se kvůli přepisu nenahrává na žádný server: vejde mikrofonem, změní se v text a zůstane, kde byl.

## Co se děje s vaším zvukem, když se přepisuje v cloudu?

Při přepisu v cloudu putuje nahrávka na servery poskytovatele, tam se zpracuje a vám se vrátí text. Funguje to dobře, ale otevírá to otázky, na které neexistuje vždy jasná odpověď: kde se zvuk ukládá, jak dlouho, kdo ho může poslouchat a jestli se používá k trénování modelu.

Nejsou to teoretické otázky. V lednu 2026 španělský úřad pro ochranu osobních údajů AEPD připomněl, že **hlas člověka je třeba zpravidla považovat za osobní údaj**, a upozornil, že poskytovatel, který zvuk znovu používá k přetrénování svého modelu, zpracovává tyto údaje k jinému účelu. Při řízeném přetrénování mohou navíc nahrávky poslouchat a přepisy číst lidé.

## Co se změní, když přepisuje váš telefon?

Ty otázky zmizí. Když zvuk neopustí zařízení, neexistuje na serveru žádná kopie, kterou by bylo třeba chránit, mazat nebo vymáhat zpět.

Ještě nedávno znamenal místní přepis horší přepis. V roce 2025 Apple představil pro své systémy nový model řeči, který běží celý v zařízení. V prezentaci to říkají bez obalu: „přepis probíhá kompletně v zařízení, ale modely je třeba stáhnout.“ A navrhli ho právě pro to nejtěžší: **dlouhý zvuk s lidmi daleko od mikrofonu**, jako je přednáška, schůzka nebo rozhovor.

> Když zvuk neopustí zařízení, nemusíte řešit, kdo ho uchovává.

## Jaké má limity?

Místní přepis má podmínky, které stojí za to znát:

1. **Pro každý jazyk je třeba stáhnout model.** Stahuje se jednou, zabírá místo v systému, ne v každé aplikaci, a pak se aktualizuje sám. Potom funguje bez připojení.
2. **Záleží na zařízení.** Nejschopnější modely vyžadují nový procesor; na starších zařízeních jsou jednodušší alternativy.
3. **Vlastní jména jsou pořád oříšek.** Zkratky, neobvyklá příjmení a žargon vašeho oboru se přepisují nejhůř, tady i v cloudu. Zapisovat si je ručně během rozhovoru je dál dobrý nápad, jak píšeme v článku [jak nahrát schůzku a nepřijít přitom o rozhovor](/cs/blog/jak-nahrat-schuzku-a-neprijit-o-rozhovor/).
4. **Spotřebovává baterii.** Práci odvádí váš procesor, ne server.

## Kdy dává smysl použít cloud?

Některé úlohy potřebují víc výkonu, než se vejde do telefonu, třeba shrnout velmi dlouhý text nebo uvažovat nad mnoha poznámkami najednou. Pak otázka nezní cloud ano, nebo ne, ale jaký cloud a s jakými zárukami.

Apple například navrhl Private Cloud Compute tak, aby se data používala **jen k vyřízení požadavku a potom se v žádné podobě neuchovávala**, bez přístupu i pro vlastní zaměstnance, a zveřejňuje každou verzi softwaru svých serverů, aby ji nezávislí výzkumníci mohli prověřit. Je to ověřitelný závazek, ne slib v zásadách ochrany soukromí.

Rozumné je, aby rozdělení bylo vidět: co se děje ve vašem zařízení a co ho opouští, a abyste si mohli vybrat.

## Jak poznat, jestli aplikace přepisuje lokálně?

Zapněte v telefonu režim letadlo a minutu nahrávejte. Pokud se přepis i tak objeví, vzniká v zařízení. Pokud čeká na připojení, vzniká jinde. Je to dobrý test předtím, než [nahrajete schůzku na iPhonu](/cs/blog/jak-nahrat-schuzku-na-iphonu/).

Libretta přepisuje ve vašem iPhonu a každou poznámku ukládá jako soubor ve vaší vlastní složce, takže zvuk z vašich schůzek ho nemusí opustit, aby se z něj stal text.
