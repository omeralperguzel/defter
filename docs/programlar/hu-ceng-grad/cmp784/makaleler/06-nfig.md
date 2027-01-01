# NFIG

*NFIG: Multi-Scale Autoregressive Image Generation via Frequency Ordering*, Huang ve diğerleri, NeurIPS 2025. Derste 7 Aralık 2026'da sunuldu.

## Motivasyon {#motivasyon}

- Özbağlanımlı modeller görüntüyü çoğunlukla satır satır üretir. Bu sıra görüntünün doğal yapısını yansıtmaz ve çok adım ister.
- Görüntüde **düşük frekanslar** genel yapıyı, **yüksek frekanslar** ayrıntıyı taşır. Düşük frekans az belirteçle gösterilebilir.
- VAR adım adım çözünürlüğü artırır ("sonraki ölçek"). NFIG bu fikri frekans bantlarıyla kurar: **sonraki frekans** (*next-frequency*).

## Ana fikir {#ana-fikir}

**1. Frekans kılavuzlu belirteçleyici (FR-VAE).** Kodlayıcının öznitelik haritası $f$, hızlı Fourier dönüşümü $\mathcal F$ ve bant maskeleri $M_i$ ile bileşenlere ayrılır:

$$
\hat f_i=\mathcal F^{-1}\big(\mathcal F(f)\odot M_i\big)
$$

Her bileşen kendi çözünürlüğüne küçültülür ve kod kitabıyla nicemlenir. Küçültmede yitirilen **artık** (*residual*) sonraki banda eklenir.

**2. Bant bant üretim.** Transformer, bir bandın bütün belirteçlerini $T_i$ birlikte üretir:

$$
p(T_1,\dots,T_n)=\prod_{i=1}^{n}p(T_i\mid T_1,\dots,T_{i-1})
$$

Bantların genişliği belirteç sayısıyla orantılı seçilir.

::: tip Örnek — Soru
Kenar uzunlukları 1, 2, 3, 4, 5, 6, 8, 10, 13 ve 16 olan 10 bant kullanılıyor. Kaç belirteç üretilir, kaç adım gerekir? $16\times16$ ızgarayı tek tek üretmekle karşılaştır.
:::

::: info Örnek — Cevap
$1+4+9+16+25+36+64+100+169+256=680$ belirteç, 10 adım. Satır satır üretim 256 belirteci 256 adımda üretir.

Belirteç sayısı artar ama adım sayısı azalır. Aynı banttaki belirteçler koşut üretildiği için süre kısalır.
:::

**Yazarların bildirdiği sonuçlar:** ImageNet $256\times256$'da FID 2,81 ve IS 332,4 (310M parametre). VAR-d20 600M parametreyle FID 2,95. Belirteçleyicinin yeniden kurma FID'si 0,85.

## Dersle ilişkisi {#dersle-iliskisi}

- [PixelCNN](../09b-ozbaglanimli-modeller.md#pixelcnn) ile aynı zincir kuralı; değişen yalnızca **sıra** ve birimin büyüklüğüdür.
- [VQ-VAE](../11b-vq-vae.md#nicemleme): kod kitabı, nicemleme ve ardından öğrenilen [önsel](../11b-vq-vae.md#onsel). VQ-VAE-2'nin üst ve alt düzeyleri de kabadan inceye gider.
- [Difüzyon](../11c-difuzyon-modelleri.md) da önce genel yapıyı, sonra ayrıntıyı oluşturur.
- Örneklemede [sınıflandırıcısız yönlendirme](../11c-difuzyon-modelleri.md#yonlendirme) kullanılır.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

**Yazarların belirttiği sınırlar:** Bantlar basitçe ölçeğe göre bölünür; ilk bant bilgiyi yeterince yakalamaz. Ekte fazladan kuş bacağı gibi yapısal hatalar gösterilir.

**Değerlendirmemiz:**

- Güçlü: Sıra seçimini sinyal işleme bilgisine dayandırır, adım sayısını 10'da tutar.
- Dikkat: "1,25 kat hız" iki kat büyük VAR-d20'ye göredir. Aynı büyüklükteki VAR-d16 ile süre **aynıdır**.
- Dikkat: 2,81 değeri 350 dönemlik eğitimle alınır. VAR-d16 ile eşit 200 dönemde fark azalır: 3,35'e karşı 3,55.
- Zayıf: Kesinlik (*precision*) 0,77 ile VAR'ın 0,84 değerinin altındadır. Kazanç örneklemeye de bağlıdır: top-k ve sınıflandırıcısız yönlendirme olmadan FID 9,7'dir.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
Düşük frekanstan başlamak neden satır satır üretimden daha iyi bir özbağlanım sırası olabilir?
:::

::: details Cevap 1
İlk adımlar bütün görüntünün kaba yapısını belirler. Sonraki her belirteç bu genel bağlamı görür. Satır sırasında ise üst satırlar, alt bölge hakkında hiçbir bilgi olmadan üretilir ve erken hata aşağı taşınır. Ayrıca bir bandın belirteçleri koşut üretilir.
:::

::: tip Soru 2
Bir bandın belirteçleri koşut üretilince hangi varsayım yapılır?
:::

::: details Cevap 2
Önceki bantlar verildiğinde aynı banttaki belirteçlerin **koşullu bağımsız örneklenebildiği** varsayılır. Aralarındaki uyumsuzluk sonraki bantlarda düzeltilmek zorundadır.
:::

## Özet {#ozet}

NFIG görüntüyü frekans bantlarına ayırır ve düşükten yükseğe üretir. 680 belirteç 10 adımda üretilir. Kazanç, sıranın görüntünün yapısına uydurulmasından gelir.

## Kaynaklar

- Zhihao Huang ve diğerleri, [*NFIG: Multi-Scale Autoregressive Image Generation via Frequency Ordering*](https://arxiv.org/abs/2503.07076), NeurIPS 2025. Yöntem Bölüm 3, sonuçlar Tablo 2, 4 ve 5, sınırlılıklar Bölüm 6.
- Örnek ve sorular bu not için yazılmıştır.

## İlgili konular

- [Özbağlanımlı modeller](../09b-ozbaglanimli-modeller.md)
- [VQ-VAE](../11b-vq-vae.md)
- [DPAR](./07-dpar.md)
- [CMP784 ders dizini](../index.md)
