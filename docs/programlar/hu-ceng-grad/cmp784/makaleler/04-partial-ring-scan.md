# Partial Ring Scan

*Partial Ring Scan: Revisiting Scan Order in Vision State Space Models*, Hsieh ve diğerleri, ICML 2026. Derste 16 Kasım 2026'da sunuldu.

## Motivasyon {#motivasyon}

- **Durum uzayı modelleri** (*state space model*, SSM) dizi uzunluğuna göre **doğrusal** maliyetlidir. Dikkatin karesel maliyetine seçenektir.
- Görüntüye uygulamak için iki boyutlu yamalar tek boyutlu diziye çevrilir. Bunun için bir **tarama sırası** (*scan order*) seçilir.
- Satır satır veya yılankavi tarama komşu yamaları dizide birbirinden uzaklaştırır, nesneyi parçalar. Görüntü **döndürülünce** sıra baştan değişir.
- Yazarların ölçümünde sabit taramalı modeller 30° ve 60° dönüşte yaklaşık 1–2 puan yitirir.

## Ana fikir {#ana-fikir}

Seçici SSM'in özyinelemesi şöyledir ($\odot$ öğe öğe çarpım):

$$
h_k=A_k\odot h_{k-1}+B_k\odot x_k,\qquad y_k=C_kh_k
$$

**PRISMamba** sırayı geometriye uydurur:

1. **Halkalara ayırma.** Her konum, merkeze uzaklığına göre bir halkaya atanır: $\hat r=\lfloor\lVert(u-c_x,\,v-c_y)\rVert/\Delta r\rfloor$.
2. **Halka içi özet.** Halka boyunca kısa bir SSM çalışır, yön halkadan halkaya değişir. Çıktıların ortalaması tek bir betimleyici verir: $z_r=\frac1{L_r}\sum_ky_{r,k}$.
3. **Merkezden dışa aktarım.** Betimleyiciler içten dışa ikinci bir SSM'den geçer. Sonuç, halkadaki konumlara geri yazılır ve artık bağlantıyla eklenir.
4. **Kısmi kanal süzme** (*partial channel filtering*, PCF). Ortalama etkinliği eşiği aşan kanallar halka yoluna girer, kalanlar hafif artık daldan geçer. Ad buradan gelir.

Dönüş bir konumun merkeze uzaklığını değiştirmez. Konum aynı halkada kalır, halka içinde yalnızca kayar.

**Yazarların bildirdiği sonuçlar:** ImageNet'te %84,5, 3,9G FLOPs, saniyede 3054 görüntü (VMamba %82,6, 5,6G, 1686). 60° dönüşte %84,4 (VMamba %80,6). PCF tek başına FLOPs'u 4,6G'den 3,9G'ye indirir, doğruluğu %84,1'den %84,5'e çıkarır.

## Dersle ilişkisi {#dersle-iliskisi}

- SSM, [yalın RNN](../07a-rnn-ve-uygulamalari.md#rnn) gibi gizli durum taşır; güncelleme doğrusaldır ve $A_k$ girdiye bağlıdır. Unutma işlevi [LSTM kapılarına](../07c-lstm-ve-gru.md#lstm) benzer.
- [Doğrusal dikkat ve unutma](../08b-transformer-ve-dogrusal-dikkat.md#dogrusal-dikkat) ile aynı amaç: karesel maliyetten kurtulmak.
- [ViT](../08c-goru-transformerlari.md#vit) yamaları sıralar ama dikkat bütün çiftlere baktığı için sıraya konum gömmesi dışında duyarsızdır. SSM için sıra, hesabın parçasıdır.
- PixelCNN'in [satır sırası](../09b-ozbaglanimli-modeller.md#pixelcnn) da benzer bir seçimdir.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

**Yazarların belirttiği sınırlar:** Merkez ve halka genişliği sabittir. Nesne merkezde değilse veya görüntü çok uzunsa uygun olmayabilir. Büyük dönüşte boş kalan köşeler bilgiyi azaltır.

**Değerlendirmemiz:**

- Güçlü: Sorun iyi yalıtılmıştır; dönüş, kapatma ve PCF deneyleri ayrı ayrı verilir.
- Zayıf: "Sıradan bağımsız" özet yaklaşıktır. Halkanın içinde yine sıralı bir SSM çalışır; başlangıç noktası değişirse ortalama da değişebilir (Soru 2).
- Zayıf: Halkadaki bütün konumlara aynı çıktı yazılır. Halka içi ayrıntı yalnızca artık daldan gelir.
- Dikkat: Kod, kabul sonrasına bırakılmıştır. PRISMamba'nın parametre sayısı ana tabloda 22M, kapatma deneyinde aynı doğrulukla 30M yazılıdır.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
Tarama sırası neden SSM için ViT'ten daha önemlidir?
:::

::: details Cevap 1
SSM bilgiyi tek bir durum üzerinden adım adım taşır. Dizide uzak düşen iki komşu yamanın bilgisi arada zayıflar. Öz-dikkat ise her çifti doğrudan karşılaştırır, uzaklık hesabı etkilemez.
:::

::: tip Soru 2
$h_k=0{,}5h_{k-1}+x_k$, $y_k=h_k$ olsun. Dört konumlu bir halkada $x=(1,0,0,0)$ ile kaydırılmış $(0,0,0,1)$ için $z$ değerini bul. Halka özeti dönüşe karşı tam değişmez mi?
:::

::: details Cevap 2
İlkinde $y=(1;\ 0{,}5;\ 0{,}25;\ 0{,}125)$, $z=0{,}469$. İkincisinde $y=(0,0,0,1)$, $z=0{,}25$.

Değerler farklıdır. Halka **üyeliği** korunur, özet ise ancak yaklaşık olarak korunur. Doğrudan girdilerin ortalaması alınsaydı ikisi de 0,25 olurdu.
:::

## Özet {#ozet}

Görüntü SSM'lerinde tarama sırası bir ayrıntı değil, başarımı belirleyen bir tasarım kararıdır. Halka taraması dönüşte konumları aynı grupta tutar. Kanal süzme hesabı azaltır.

## Kaynaklar

- Yi-Kuan Hsieh ve diğerleri, [*Partial Ring Scan: Revisiting Scan Order in Vision State Space Models*](https://arxiv.org/abs/2602.04170), ICML 2026. Yöntem s. 4–6, sonuçlar Tablo 1, 2 ve 6, sınırlılıklar s. 9.
- Sorular bu not için yazılmıştır.

## İlgili konular

- [Transformer ve doğrusal dikkat](../08b-transformer-ve-dogrusal-dikkat.md)
- [Görü Transformer'ları](../08c-goru-transformerlari.md)
- [CMP784 ders dizini](../index.md)
