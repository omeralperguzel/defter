# DPAR

*DPAR: Dynamic Patchification for Efficient Autoregressive Visual Generation*, Srivastava ve diğerleri, CVPR 2026. Derste 7 Aralık 2026'da sunuldu.

## Motivasyon {#motivasyon}

- Görüntü belirteçlerinin sayısı çözünürlüğün **karesiyle** artar: 16 kat küçültmeyle $256\times256$ görüntü 256, $1024\times1024$ görüntü 4096 belirteçtir. Dikkatin maliyeti daha da hızlı büyür.
- Her bölge eşit bilgi taşımaz. Düz bir gökyüzü için çok sayıda belirteç israftır.
- Sabit oranda birleştirme ayrıntılı bölgeleri de ezer. Tek boyutlu belirteçleyiciler uzamsal yapıyı yitirir.

## Ana fikir {#ana-fikir}

Belirteçler **bilgi miktarına göre** değişken uzunlukta **yamalara** (*patch*) birleştirilir. Ölçü, küçük bir özbağlanımlı modelin sonraki belirteç için entropisidir:

$$
e_i=-\sum_{c}p_\phi(x_i=c\mid x_{<i})\log p_\phi(x_i=c\mid x_{<i})
$$

- $e_i\le H_{\text{eşik}}$: belirteç kolay tahmin edilir, **aynı yamaya** katılır.
- $e_i>H_{\text{eşik}}$: yeni yama başlar.
- Yama en çok $P_{\max}=4$ belirteçtir ve satır sonunda kapanır.

Ardından üç parça çalışır: hafif **kodlayıcı** (belirteç → yama, çapraz dikkatle), asıl **Transformer** (yalnızca yamalar üzerinde), hafif **çözücü** (yama → belirteç).

::: tip Örnek — Soru
Bir satırdaki entropiler $(\infty;\ 2{,}0;\ 1{,}5;\ 8{,}2;\ 3{,}0;\ 1{,}0;\ 1{,}2;\ 0{,}9)$, eşik 7,8, $P_{\max}=4$. Yamaları ve ortalama uzunluğu bul.
:::

::: info Örnek — Cevap
- Belirteç 0–2: birinci yama.
- Belirteç 3: $8{,}2>7{,}8$, yeni yama. 4, 5 ve 6 katılır, uzunluk 4'e ulaşır.
- Belirteç 7: sınır dolduğu için üçüncü yama.

8 belirteç 3 yama olur, ortalama $8/3\approx2{,}67$.
:::

**Yazarların bildirdiği sonuçlar:** Belirteç sayısı ImageNet-256'da 1,81, 384'te 2,06 kat azalır (256 → yaklaşık 142, 576 → yaklaşık 280). Eğitim FLOPs'u %40,4'e, FID %29,6'ya varan oranda düşer. XL modelde FID 3,39'dan 2,67'ye iner.

## Dersle ilişkisi {#dersle-iliskisi}

- [Entropi](../00b-olasilik-ve-bilgi-kurami.md#bilgi-kurami) doğrudan tasarım ölçüsü olur.
- [PixelCNN](../09b-ozbaglanimli-modeller.md#pixelcnn) ve [VQ-VAE önseli](../11b-vq-vae.md#onsel) ile aynı çarpanlama, daha kısa dizi.
- [Dikkatin maliyeti](../08b-transformer-ve-dogrusal-dikkat.md#maliyet) $O(T^2)$ olduğundan dizi 1,81 kat kısalınca yalnızca dikkat matrisi yaklaşık $1/1{,}81^2\approx0{,}31$ katına iner.
- NLP'deki karşılığı Byte Latent Transformer'dır. Bayt yerine görüntü kodu birleştirilir.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

**Yazarların bıraktığı açık işler:** Rastgele sıralı üretim ve kodlayıcı-çözücüye uygun anahtar-değer önbelleği.

**Değerlendirmemiz:**

- Güçlü: Uzamsal düzeni korur. Çıkarımda eşik yükseltilince FID yalnızca 3,31'den 3,39'a çıkar; sabit yamalı modelde 3,58'den 25,59'a fırlar.
- Zayıf: Kazanç model büyüdükçe küçülür. 384'te B modelinde FID 6,09 → 4,29 iken XXL modelinde 2,34 → 2,30'dur.
- Zayıf: Entropi modeli ayrıca eğitilir (111M) ve üretim sırasında da çalışır. Belirteçler yine tek tek örneklenir; kısalan asıl Transformer'ın adım sayısıdır. Bildirilen tasarruf eğitim içindir.
- Dikkat: Entropi tek başına yetmez. Uzunluk sınırı olmadan FID 3,91 ile sabit birleştirmeden (3,58) kötüdür.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
Entropi neden iyi bir birleştirme ölçüsüdür? Hangi durumda yanıltabilir?
:::

::: details Cevap 1
Düşük entropi, sonraki belirtecin öncekilerden kolayca kestirildiğini, yani az yeni bilgi taşıdığını gösterir. Yanıltabileceği durum: Küçük model kendinden emin ama **yanlış** olabilir. O zaman önemli bir ayrıntı da birleştirilir. Uzunluk sınırı bu zararı sınırlar.
:::

::: tip Soru 2
NFIG ile DPAR aynı sorunu nasıl farklı çözer?
:::

::: details Cevap 2
İkisi de özbağlanımlı üretimi ucuzlatır. NFIG **sırayı** değiştirir: frekans bantlarını koşut üretir, adım sayısı 10'a iner. DPAR sırayı korur, **dizinin uzunluğunu** içeriğe göre kısaltır.
:::

## Özet {#ozet}

DPAR kolay tahmin edilen belirteçleri değişken uzunlukta yamalarda birleştirir. Hesap, bilgi yoğun bölgelere kayar. Eğitim ucuzlar ve aynı parametre sayısında FID iyileşir.

## Kaynaklar

- Divyansh Srivastava ve diğerleri, [*DPAR: Dynamic Patchification for Efficient Autoregressive Visual Generation*](https://arxiv.org/abs/2512.21867), CVPR 2026. Yöntem Bölüm 3, sonuçlar Tablo 2, ablasyon Tablo 3–5.
- Örnek ve sorular bu not için yazılmıştır.

## İlgili konular

- [Özbağlanımlı modeller](../09b-ozbaglanimli-modeller.md)
- [NFIG](./06-nfig.md)
- [CMP784 ders dizini](../index.md)
