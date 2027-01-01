# Anlamsal bölütleme

Bu sayfa `lec5-convnets.pdf` sunumunun 132–147. sayfalarını aynı sırayla anlatır. Öncesi [Aktarımla öğrenme](./05c-aktarimla-ogrenme.md), devamı [Nesne tespiti](./05e-nesne-tespiti.md) sayfasındadır.

## Anlamsal bölütleme {#bolutleme}

**Anlamsal bölütleme** (*semantic segmentation*) her piksele sınıf atar (s. 133). Aynı sınıftan iki nesneyi ayırmaz.

## Tam evrişimli ağ {#fcn}

Tam bağlı katman, girdinin tamamını kaplayan **büyük bir süzgeçtir**: $W\times H\times C$ girdiden $K$ çıktı üreten katman, $K$ tane $W\times H\times C$ süzgece denktir (s. 137). FC'ler evrişime çevrilince ağ her boyda görüntüyü alır ve tek geçişte **her konum için** sınıf olasılığı verir. Buna **tam evrişimli ağ** (*fully convolutional network*, FCN) denir (s. 138–139).

Sorun: Ağlar çözünürlüğü hızla düşürür, çıktı örneğin girdinin 1/32'sidir.

## Çözünürlüğü geri kazanmak: devrik evrişim {#devrik-evrisim}

Evrişim bantlı bir $A$ matrisiyle çarpma olarak yazılabilir. **Devrik evrişim** (*transposed convolution*, slaytta "deconvolution") $A^\top$ ile çarpar: küçük haritadan büyük harita üretir, süzgeci öğrenilir (s. 141–143). Evrişimin **tersi değildir**, yalnızca boyutu geri getirir.

$$
H_\text{out}=(H-1)S-2P+K
$$

::: tip Alıştırma 1 — Soru
Girdi $(1,2)$, süzgeç $(1,2,1)$, $S=2$, $P=0$. Bir boyutlu devrik evrişimin çıktısını bul.
:::

::: details Alıştırma 1 — Cevap
Her girdi süzgeci ölçekler, sonuçlar 2 adım arayla üst üste toplanır:

- $1\cdot(1,2,1)$ → konum 0–2
- $2\cdot(1,2,1)$ → konum 2–4

Çıktı $\mathbf{(1,\,2,\,3,\,4,\,2)}$, uzunluk $(2-1)\cdot2+3=5$. Örtüşen yerlerde değer şişer; "dama tahtası" kusurlarının nedeni budur.
:::

## U biçimli mimariler {#u-net}

**Kodlayıcı** çözünürlüğü düşürüp "ne var?" bilgisini, **kod çözücü** artırıp "nerede?" bilgisini üretir. **Atlama bağlantıları** aynı çözünürlükteki katmanları birleştirir; alt örneklemede yitirilen ince ayrıntı böyle geri gelir (s. 144–147). FCN, DeconvNet ve U-Net bu ailedendir.

![U-Net: kodlayıcı, kod çözücü ve atlama bağlantıları](./gorseller/05-04-u-net.svg)

::: tip Alıştırma 2 — Soru
U-Net ile ResNet'in atlama bağlantıları arasındaki fark nedir?
:::

::: details Alıştırma 2 — Cevap
| | ResNet | U-Net |
| --- | --- | --- |
| İşlem | Toplama | Kanalda birleştirme |
| Nereden nereye | Bloğun girişinden çıkışına | Kodlayıcıdan kod çözücüye |
| Amaç | Gradyan akışı ve kolay eniyileme | İnce uzam ayrıntısını taşımak |
:::

## Özet {#ozet}

- Anlamsal bölütleme her piksele sınıf atar, aynı sınıftan nesneleri ayırmaz.
- FC = büyük evrişim; FCN her konum için tahmin verir.
- Devrik evrişim büyütür, evrişimin tersi değildir.
- U-Net'in atlama bağlantıları alt örneklemede yitirilen ayrıntıyı geri getirir.

## Kaynaklar

- `lec5-convnets.pdf`, s. 132–147. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 9.6](https://www.deeplearningbook.org/contents/convnets.html).
- Jonathan Long ve diğerleri, [*Fully Convolutional Networks*](https://arxiv.org/abs/1411.4038), 2015. Olaf Ronneberger ve diğerleri, [*U-Net*](https://arxiv.org/abs/1505.04597), 2015.

## İlgili konular

- [Nesne tespiti](./05e-nesne-tespiti.md)
- [GAN uygulamaları](./10b-gan-uygulamalari.md)
- [Difüzyon modelleri](./11c-difuzyon-modelleri.md)
- [CMP784 ders dizini](./index.md)
