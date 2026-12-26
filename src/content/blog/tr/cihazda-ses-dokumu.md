---
key: transcribir-en-el-dispositivo
title: "Cihazda döküm ne demek"
description: "Ses telefonunun içinde metne dönüştüğünde hiçbir sunucu onu almaz. Senin için neyin değiştiği, sınırlarının ne olduğu ve bulutun ne zaman mantıklı olduğu."
date: 2026-11-09
image: ../../../assets/blog/transcribir-en-el-dispositivo.webp
imageAlt: "Bir kişi iki ağacın arasındaki dev bir telefonun içinde, bir masada yazıyor (yapay zekâyla üretilmiş görsel)."
category: "Gizlilik"
tags: ["Cihaz üzerinde yapay zekâ", "Transkripsiyon", "iPhone"]
author: asier
translatedFrom: es
takeaways:
  - "Cihazda döküm, konuşmayı metne çeviren modelin iPhone, iPad veya Mac'inde çalışması ve sesin dökülmek için hiçbir sunucuya gitmemesi demektir."
  - "İndirilen tek şey her dilin modelidir, bir kez. Sonrasında bağlantısız çalışır."
  - "Ses kişisel veridir. Cihazdan çıkmazsa kimin, nerede ve ne kadar süre sakladığını düşünmen gerekmez."
  - "Bulut, daha fazla güç gerektiren işler için hâlâ mantıklıdır; yeter ki ne zaman kullanıldığını ve hangi güvenceleri sunduğunu bil."
faq:
  - q: "Cihazda döküm internetsiz çalışır mı?"
    a: "Evet, dil modeli indirildikten sonra. Bu indirme bir kez yapılır ve sistem onu kendisi günceller; sonrasında uçak modunda döküm yapabilirsin."
  - q: "Buluttaki dökümden daha mı kötü?"
    a: "Artık zorunlu olarak değil. Apple'ın 2025'te tanıttığı konuşma modeli, dersler ve toplantılar gibi uzun ve uzaktan gelen ses için tasarlandı. Özel isimler ve jargon, cihazda da bulutta da hâlâ en kötü dökülen şeyler."
  - q: "Çok pil harcar mı?"
    a: "Döküm, kayıt sırasında ya da hemen sonrasında işlemciyi kullanır, yani biraz harcar. Bir saatlik toplantı için şarjı dolu başlamak ya da prize yakın oturmak akıllıca olur."
  - q: "Kayıtlarım modeli eğitmek için kullanılıyor mu?"
    a: "Ses cihazdan çıkmazsa bir sunucuda hiçbir şeyi eğitmek için kullanılamaz. Bir bulut hizmetinde politikasını okumakta fayda var, çünkü bazıları modellerini geliştirmek için sesi yeniden kullanır."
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
# focusKeyword: cihazda döküm
# scope: global
---

Cihazda döküm, **sesini metne çeviren modelin kendi iPhone, iPad veya Mac'inde çalışması** demektir. Ses, dökülmek için hiçbir sunucuya yüklenmez: mikrofondan girer, metne dönüşür ve olduğu yerde kalır.

## Bulutta dökülürken sesine ne olur?

Bulutta dökümde kayıt bir sağlayıcının sunucularına gider, orada işlenir ve metin sana geri gönderilir. İyi çalışır, ama her zaman net bir yanıtı olmayan sorular doğurur: sesin nerede saklandığı, ne kadar süre, kimin dinleyebileceği ve modeli eğitmek için kullanılıp kullanılmadığı.

Bunlar teorik sorular değil. Ocak 2026'da İspanya Veri Koruma Ajansı (AEPD), **bir kişinin sesinin kural olarak kişisel veri sayılması gerektiğini** hatırlattı ve modelini yeniden eğitmek için sesi tekrar kullanan bir sağlayıcının bu verileri başka bir amaçla işlediği konusunda uyardı. Denetimli yeniden eğitimde ayrıca kayıtları dinleyen ve dökümleri okuyan insanlar olabilir.

## Döküm telefonunda yapılırsa ne değişir?

Bu sorular ortadan kalkar. Ses cihazdan çıkmazsa sunucuda korunacak, silinecek ya da geri istenecek bir kopya olmaz.

Yakın zamana kadar yerel döküm daha kötü döküm demekti. 2025'te Apple, sistemleri için tamamen cihazda çalışan yeni bir konuşma modeli tanıttı. Sunumda bunu açıkça söylüyorlar: "döküm tamamen cihazda yapılır, ancak modellerin indirilmesi gerekir." Ve onu tam da zor olan için tasarladılar: **uzun ses, mikrofondan uzak insanlar**; bir ders, bir toplantı ya da bir sohbet gibi.

> Ses cihazdan çıkmazsa kimin sakladığını düşünmen gerekmez.

## Sınırları neler?

Yerel dökümün bilinmesi gereken koşulları var:

1. **Her dilin modelini indirmek gerekir.** Bir kez yapılır, her uygulamada değil sistemde yer kaplar ve sonra kendini günceller. Ondan sonra bağlantısız çalışır.
2. **Cihaza bağlıdır.** En yetenekli modeller yeni bir işlemci ister; eski cihazlar için daha basit alternatifler vardır.
3. **Özel isimler hâlâ zorlar.** Kısaltmalar, nadir soyadları ve alanının jargonu, burada da bulutta da en kötü dökülen şeylerdir. Konuşurken bunları elle not etmek hâlâ iyi bir fikir; bunu [konuşmayı kaçırmadan toplantı nasıl kaydedilir](/tr/blog/konusmayi-kacirmadan-toplanti-kaydetme/) yazısında anlatıyoruz.
4. **Pil harcar.** İşi sunucu değil, senin işlemcin yapar.

## Bulut ne zaman mantıklı?

Bazı işler bir telefona sığandan fazla güç ister; çok uzun bir metni özetlemek ya da birçok not üzerinde aynı anda akıl yürütmek gibi. Orada soru bulut mu değil mi değil, hangi bulut ve hangi güvencelerle.

Örneğin Apple, Private Cloud Compute'u verilerin **yalnızca isteğe yanıt vermek için kullanılacağı ve sonrasında hiçbir biçimde saklanmayacağı** şekilde tasarladı; kendi çalışanlarının bile erişimi yok. Ayrıca sunucu yazılımının her sürümünü bağımsız araştırmacıların inceleyebilmesi için yayımlıyor. Bu bir gizlilik politikası vaadi değil, doğrulanabilir bir taahhüt.

Mantıklı olan, ayrımın görünür olması: neyin cihazında yapıldığı ve neyin cihazdan çıktığı, ve bunu senin seçebilmen.

## Bir uygulamanın yerel döküm yapıp yapmadığını nasıl anlarsın?

Telefonu uçak moduna al ve bir dakika kaydet. Döküm yine de görünüyorsa cihazda yapılıyordur. Bağlantı bekliyorsa başka yerde yapılıyordur. [iPhone ile toplantı kaydetmeden](/tr/blog/iphone-ile-toplanti-kaydetme/) önce iyi bir test.

Libretta iPhone'unda döküm yapar ve her notu kendi klasöründe bir dosya olarak saklar; böylece toplantılarının sesi metne dönüşmek için oradan çıkmak zorunda kalmaz.
