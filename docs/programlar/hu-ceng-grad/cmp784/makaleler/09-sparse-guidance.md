# Sparse Guidance

*Guiding Token-Sparse Diffusion Models*, Krause ve diğerleri, CVPR 2026. Derste 14 Aralık 2026'da sunuldu.

## Motivasyon {#motivasyon}

- Difüzyon Transformer'larının eğitimi pahalıdır. **Belirteç seyrekliği** (*token sparsity*) her adımda belirteçlerin yalnızca bir bölümünü işleyerek eğitimi ucuzlatır.
- Böyle eğitilen modeller çıkarımda [sınıflandırıcısız yönlendirmeye](../11c-difuzyon-modelleri.md#yonlendirme) (CFG) iyi yanıt vermez. Önceki çözüm, yoğun (bütün belirteçlerle) ek eğitimdir.
- CFG ayrıca her adımda iki tam geçiş ister ve çeşitliliği azaltır.

## Ana fikir {#ana-fikir}

Seyreklik eğitimde bırakılmaz, çıkarımda **yönlendirme sinyali** olarak kullanılır. Aynı ağ iki farklı seyreklik oranıyla çalıştırılır:

- **Güçlü dal:** az belirteç atılır ($\gamma_{\text{güçlü}}$ küçük).
- **Zayıf dal:** çok belirteç atılır ($\gamma_{\text{zayıf}}$ büyük).

$$
D^{\text{SG}}=\omega\,D(x_t,t,c;\gamma_{\text{güçlü}})+(1-\omega)\,D(x_t,t,c;\gamma_{\text{zayıf}})
$$

$\omega>1$ iken sonuç, zayıf daldan güçlü dala doğru uzatılır. **İki dal da koşulludur**; itici güç koşulun varlığı değil, aradaki **kapasite farkıdır**.

| | CFG | Sparse Guidance |
| --- | --- | --- |
| Zayıf dal | Koşulsuz, tam ağ | Koşullu, seyrek ağ |
| Maliyet | 2 tam geçiş | 2 seyrek geçiş |
| Ek eğitim | Koşul düşürme gerekir | Gerekmez, seyrek eğitim yeterlidir |
| Yan etki | Çeşitlilik azalır | Çeşitlilik daha iyi korunur |

Belirteçler iki yolla atılır. **Maskeleme** (*masking*) belirteci öğrenilen bir gömmeyle değiştirir. **Yönlendirmeli atlama** (*routing*) belirteci bazı katmanlardan geçirmez, sonra aynen geri koyar; bilgi yitmez.

**Yazarların bildirdiği sonuçlar** (ImageNet-256, SiT-XL/2, 400 dönem):

| Yöntem | FID | GFLOPs |
| --- | --- | --- |
| Yönlendirme yok | 4,89 | 114,42 |
| CFG | 2,57 | 228,84 |
| SG, hesap öncelikli | 2,14 | 97,67 |
| SG, kalite öncelikli | 1,58 | 173,16 |

2,5B parametreli metinden görüntü modelinde hız saniyede 0,32'den 0,49 görüntüye çıkar, insan beğenisi puanı %7 artar.

**Kaynaktan fark:** Metin kazançları %58 ve %24,6 (özette %25) yazar. Tablodaki sayılarla $1-97{,}67/228{,}84=\%57{,}3$ ve $1-173{,}16/228{,}84=\%24{,}3$ bulunur.

## Dersle ilişkisi {#dersle-iliskisi}

- [CFG formülünün](../11c-difuzyon-modelleri.md#yonlendirme) aynısıdır, yalnızca zayıf dal değişir. Ders sayfasındaki $(1+w)$ gösterimiyle $\omega=1+w$ olur.
- [Seyreltme](../04b-duzenlilestirme.md#seyreltme) gibi rastgele atma kullanır; burada atma çıkarımda da bilerek sürer.
- [Topluluk](../04b-duzenlilestirme.md#topluluk) yönteminde tahminlerin ortalaması alınır; yönlendirmede aradaki fark **büyütülür**.
- [MAE](../12b-karsitsal-ogrenme-mae-ve-clip.md#mae) de görüntüdeki fazlalıktan yararlanıp yamaların çoğunu atar.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

Makalenin ana metninde ayrı bir sınırlılık bölümü yoktur. Aşağıdakiler kendi değerlendirmemizdir.

- Güçlü: Ek eğitim istemez, hem kaliteyi hem hızı iyileştirir, başka yönlendirmelerle birleşir.
- Dikkat: En iyi FID (1,58) SG'nin **AutoGuidance** ile birleşimidir. Bu, az eğitilmiş ikinci bir model ister. Ek model olmadan en iyi tablo değeri olarak 2,07–2,14 alınmalıdır.
- Zayıf: FID iyileşirken IS 275'ten 250'ye, kesinlik 0,82'den 0,80'e düşer. Duyarlılık artar (0,57 → 0,63): Çeşitlilik kazanılır, tek tek örneklerin belirginliği biraz azalır.
- Zayıf: $\gamma_{\text{güçlü}}$, $\gamma_{\text{zayıf}}$ ve $\omega$ birlikte ayarlanır. Maskelemeyle eğitilen modelde kazanç küçüktür (5,82 → 5,73).
- Sınır: Seyrek eğitilmiş model gerekir.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
İki dal da koşulluysa yönlendirme neyi artırır?
:::

::: details Cevap 1
Zayıf dal aynı dağılımın daha bulanık bir kestirimini verir. $D_{\text{güçlü}}-D_{\text{zayıf}}$ farkı, kapasite arttıkça tahminin hangi yöne iyileştiğini gösterir. $\omega>1$ bu yönde biraz daha ilerler. CFG'de fark ise "koşul eklenince ne değişti?" sorusunun yanıtıdır.
:::

::: tip Soru 2
$\omega=1$ ve $\gamma_{\text{güçlü}}>0$ seçilirse ne olur?
:::

::: details Cevap 2
Formül yalnızca güçlü (yine de seyrek) dalı bırakır, yönlendirme olmaz. Seyreklik kapasiteyi düşürdüğü için kalite bozulur. Seyreklik ancak iki dal arasındaki farkla birlikte yararlıdır.
:::

## Özet {#ozet}

Seyrek eğitilen difüzyon modeli, çıkarımda iki farklı seyreklikle çalıştırılır ve aradaki kapasite farkı yönlendirme olarak kullanılır. Ek eğitim gerekmez; CFG'den hem daha ucuz hem daha iyi FID bildirilmiştir.

## Kaynaklar

- Felix Krause ve diğerleri, [*Guiding Token-Sparse Diffusion Models*](https://arxiv.org/abs/2601.01608), CVPR 2026. Yöntem Bölüm 3.2, sonuçlar Tablo 1–5.
- Sorular bu not için yazılmıştır.

## İlgili konular

- [Difüzyon modelleri](../11c-difuzyon-modelleri.md)
- [Düzenlileştirme](../04b-duzenlilestirme.md)
- [CMP784 ders dizini](../index.md)
