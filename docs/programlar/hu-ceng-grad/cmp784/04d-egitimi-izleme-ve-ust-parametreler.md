# Eğitimi izleme ve üst parametreler

Bu sayfa `lec4-training-deep-nets.pdf` sunumunun 143–178. sayfalarını aynı sırayla anlatır. Öncesi [Eniyileme](./04c-eniyileme.md), devamı [Evrişim katmanı](./05a-evrisim-katmani.md) sayfasındadır.

## Öğrenme sürecini izlemek {#bekcilik}

CIFAR-10 üzerinde 50 gizli birimli ağ için adımlar (s. 144–154):

1. **İlk kayıp makul mü?** Düzenlileştirme kapalıyken 10 sınıflı softmax kaybı $-\ln\frac1{10}=\ln10\approx2{,}3$ olmalıdır. Ceza açılınca kayıp **artmalıdır**.
2. **Küçük bir veriye aşırı uydur.** 20 örnekte kayıp sıfıra, doğruluk 1,00'e gitmiyorsa kodda hata vardır.
3. **Öğrenme oranını bul.** Küçük ceza ile başla:

| Belirti | Neden |
| --- | --- |
| Kayıp neredeyse değişmiyor | Öğrenme oranı çok **düşük** |
| Kayıp NaN veya patlıyor | Öğrenme oranı çok **yüksek** |

Örnekte $10^{-6}$ çok düşük, $3\cdot10^{-3}$ hâlâ yüksek çıkar. Arama aralığı $[10^{-5},10^{-3}]$ olur.

::: tip Örnek 1 — Soru
Kayıp 2,30'da neredeyse sabitken doğruluk %20'ye çıkıyor. Nasıl olabilir (s. 151)?
:::

::: info Örnek 1 — Cevap
Olasılıklar hâlâ 0,1'e çok yakındır, kayıp bu yüzden değişmez. Ama küçük değişimler doğru yöndedir ve doğruluk yalnızca **en büyüğün hangisi olduğuna** bakar. Doğru sınıfın 0,101 olması doğruluğu değiştirir, kaybı neredeyse değiştirmez.
:::

## Üst parametre seçimi {#arama}

- **Kabadan inceye** (s. 157–159): Önce birkaç devirle geniş aralık, sonra daha uzun eğitimle dar aralık. Kayıp ilk değerin **3 katını** aşarsa o denemeyi kes.
- **Logaritmik uzayda ara** (s. 158): $\alpha=10^{u}$, $u\sim U(-5,-3)$. Öğrenme oranının etkisi çarpımsaldır.
- **Sınıra bak** (s. 160–161): En iyi değer aralığın **kenarındaysa** aralığı genişlet; daha iyisi dışarıda olabilir.
- **Rastgele arama, ızgara aramasından iyidir** (s. 162): Çoğu zaman yalnızca birkaç üst parametre önemlidir.

![Izgara ve rastgele aramada önemli eksende denenen değerler](./gorseller/04-05-arama.svg)

::: tip Alıştırma 1 — Soru
İki üst parametreden yalnızca biri önemli ve 9 deneme hakkın var. Izgara ve rastgele arama önemli parametrenin kaç farklı değerini dener?
:::

::: details Alıştırma 1 — Cevap
$3\times3$ ızgara **3**, rastgele arama **9** farklı değer dener. Izgarada önemsiz parametreye harcanan denemeler aynı değerleri yineler.
:::

## Kayıp eğrilerini izlemek {#egriler}

| Gözlem | Yorum |
| --- | --- |
| Kayıp uzun süre düz, sonra düşüyor (s. 165–166) | Kötü başlatma |
| Kayıp doğrusal ve yavaş düşüyor (s. 164) | Öğrenme oranı düşük |
| Hızlı düşüp yüksekte takılıyor (s. 164) | Öğrenme oranı yüksek |
| Eğitim ile doğrulama arası çok **açık** (s. 170) | Aşırı uyum: cezayı artır |
| Arada **fark yok** (s. 170) | Kapasiteyi artırmayı düşün |

## Çift iniş {#cift-inis}

**Çift iniş** (*double descent*, s. 171): Sınama hatası az parametreli bölgede bilinen U eğrisini izler, model veriyi tam ezberlediği eşikte tepe yapar, aşırı parametreli bölgede **yeniden düşer**. Bkz. [regresyon ve genelleme](./02b-regresyon-genelleme-ve-mle.md).

## Görselleştirme {#gorsellestirme}

Gradyanı sayısal türevle denetle (s. 172–174). İyi eğitimde gizli birimler örnekler arasında **seyrek**, birbirinden farklı ve yüksek varyanslıdır. Girdiden bağımsız veya birbirine çok benzeyen birimler kötü eğitimin belirtisidir. Öğrenilen süzgeçler yapılı görünmelidir.

## Özet {#ozet}

- Denetim sırası: ilk kayıp $\ln C$, 20 örneğe aşırı uyum, öğrenme oranı.
- Öğrenme oranını eğitim sonuna kadar yaklaşık 100 kat düşür (s. 176).
- Üst parametreyi kabadan inceye, logaritmik uzayda ve rastgele ara.
- Eğitim–doğrulama farkı açıksa aşırı uyum vardır; fark yoksa kapasite artırılabilir.
- Aşırı parametreli bölgede sınama hatası yeniden düşebilir: çift iniş.

## Kaynaklar

- `lec4-training-deep-nets.pdf`, s. 143–178. PDF bu depoda bulunmaz. Örnek 1 sunumdandır. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 11](https://www.deeplearningbook.org/contents/guidelines.html).

## İlgili konular

- [Eniyileme](./04c-eniyileme.md)
- [Düzenlileştirme](./04b-duzenlilestirme.md)
- [Regresyon, genelleme ve MLE](./02b-regresyon-genelleme-ve-mle.md)
- [CMP784 ders dizini](./index.md)
