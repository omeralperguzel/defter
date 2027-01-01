# ShiftwiseConv

*ShiftwiseConv: Small Convolutional Kernel with Large Kernel Effect*, Li ve diğerleri, CVPR 2025. Derste 26 Ekim 2026'da sunuldu.

## Motivasyon {#motivasyon}

- ViT'lerin başarısı uzak bölgeleri ilişkilendirmesine bağlandı. CNN'ler buna **büyük çekirdekle** (*large kernel*) yanıt verdi: ConvNeXt $7\times7$, RepLKNet $31\times31$, SLaK $51\times5$ ve $5\times51$ şeritler.
- Çekirdek büyüdükçe kazanç azalıyor.
- Soru: Yararı sağlayan çekirdeğin büyüklüğü mü, yoksa büyüklüğün getirdiği başka bir şey mi?

## Ana fikir {#ana-fikir}

Büyük çekirdeğin etkisi iki parçaya ayrılır:

1. **Uygun ayrıntı düzeyinde öznitelik çıkarma.** Bunu sıradan $3\times3$ evrişim yapar.
2. **Uzak konumları çok yoldan birleştirme.** Bunu parametresiz **kaydırma** (*shift*) yapar.

**SW işleci** şöyle çalışır:

1. Her girdi kanalına ayrı uygulanan gruplu $3\times3$ evrişim, kanal başına $\lceil M/3\rceil$ çıktı üretir.
2. Çıktılar sıra numarasına göre farklı miktarda kaydırılır ve toplanır. Yan yana dizilen küçük çekirdekler $M\times3$ boyutunda bir çekirdek gibi davranır.
3. Aynı çıktılar ikinci yönde de kullanılır. Kanal sırasını karıştıran ek yollar (*edges*) eklenir.
4. Eğitim sırasında önemsiz süzgeçler **budanır** (*coarse-grained pruning*). Geriye seyrek, veriden öğrenilmiş bir büyük çekirdek kalır.

VGG küçük çekirdekleri **derinlikte** üst üste koymuştu. Burada küçük çekirdekler tek katmanda **yan yana** dizilir.

::: tip Örnek — Soru
Tek kanal için $51\times51$ çekirdeğin, SLaK'ın iki şeridinin ve $M=51$ için SW'nin ağırlık sayısını karşılaştır. Budamayı ve yeniden parametreleme dallarını sayma.
:::

::: info Örnek — Cevap
- Tam çekirdek: $51^2=2601$.
- SLaK: $2\times51\times5=510$.
- SW: $\lceil51/3\rceil=17$ süzgeç, $17\times9=153$. Çıktı iki yönde paylaşıldığı için ikiyle çarpılmaz.
:::

**Yazarların bildirdiği sonuçlar:** ImageNet'te SW-tiny %83,4 (UniRepLKNet-T %83,2, SLaK-T %82,5), SW-small %83,9 (UniRepLKNet-S ile eşit).

## Dersle ilişkisi {#dersle-iliskisi}

- [VGG](../05b-cnn-mimarileri.md#vgg): küçük çekirdeklerle büyük algı alanı kurma düşüncesi.
- [Algı alanı](../05a-evrisim-katmani.md#algi-alani) ve [gruplu evrişim](../05b-cnn-mimarileri.md#gruplu).
- [ViT ve Swin](../08c-goru-transformerlari.md): uzun menzilli bağ dikkat yerine evrişim ve kaydırmayla kurulur.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

**Yazarların belirttiği sınır:** Ek bölümde işlecin yavaş olduğu açıkça yazılır. A100'de SW-tiny saniyede 378 görüntü işler; özel işleçli SLaK-T 638, UniRepLKNet-T 1125.

**Değerlendirmemiz:**

- Güçlü: Ayrıştırma adım adım deneyle yapılmıştır. "Büyük çekirdek neden çalışır?" sorusuna somut yanıt verir.
- Zayıf: FLOPs ve parametre sayısı UniRepLKNet'e yakın (5,0G ve 31M) olduğu hâlde hız yaklaşık üçte birdir. FLOPs gerçek hızı göstermez; bellek taşımaları sayılmaz.
- Zayıf: Üstünlük her yerde geçerli değildir. Küçük (S) modelde UniRepLKNet, COCO'da (53,0'a karşı 52,7 AP) ve ADE20K'da (50,5'e karşı 49,79 mIoU) öndedir.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
Küçük çekirdekleri derinlikte üst üste koymak ile SW'nin yan yana dizmesi arasındaki fark nedir?
:::

::: details Cevap 1
Derinlikte her katman algı alanını az büyütür: adım 1 ile $L$ tane $3\times3$ katman $2L+1$ verir. Ağ derinleşir ve araya doğrusal olmayan işlemler girer. SW geniş alana tek katmanda ulaşır; bağlantı parametresiz kaydırmayla kurulur, budama hangi konumların kullanılacağını veriden seçer.
:::

::: tip Soru 2
İki modelin FLOPs'u aynıysa neden hızları farklı olabilir?
:::

::: details Cevap 2
FLOPs yalnızca aritmetik işlemi sayar. Bellek erişimi, paralelleşme ve işlecin kütüphanedeki eniyilenmesi de süreyi belirler. SW'nin kaydırma ve toplama adımları az FLOPs, çok bellek taşıması demektir.
:::

## Özet {#ozet}

Büyük çekirdeğin yararı, ayrıntılı öznitelik çıkarma ile çok yollu uzak birleştirmeye ayrılır. $3\times3$ gruplu evrişim, kaydırma ve budama aynı etkiyi daha az ağırlıkla verir. Bedeli, şimdiki uygulamada düşük hızdır.

## Kaynaklar

- Dachong Li ve diğerleri, [*ShiftwiseConv: Small Convolutional Kernel with Large Kernel Effect*](https://arxiv.org/abs/2401.12736), CVPR 2025. Yöntem s. 3–6, sonuçlar s. 7, hız Ek A (Tablo 7).
- Örnek ve sorular bu not için yazılmıştır.

## İlgili konular

- [CNN mimarileri](../05b-cnn-mimarileri.md)
- [Evrişim katmanı](../05a-evrisim-katmani.md)
- [CMP784 ders dizini](../index.md)
