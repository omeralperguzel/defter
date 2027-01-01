# GAN uygulamaları

Bu sayfa `lec10-generative-models-part2.pdf` sunumunun 58–153. sayfalarını aynı sırayla anlatır. Devamı [VAE](./11a-vae.md) sayfasındadır.

Ortak fikir: **Çekişmeli kayıp, öğrenilen bir kayıp fonksiyonudur.** Olağan kayıp çıktının belirli bir hedefe eşitliğini, GAN kaybı çıktının **kabul edilebilir kümede** olmasını denetler (s. 84).

## GAN uygulamalarından örnekler {#ilk-uygulamalar}

| Uygulama | Nasıl? |
| --- | --- |
| Yarı denetimli sınıflandırma (s. 59) | Ayırıcı, sınıflara ek olarak "sahte" sınıfını öğrenir; etiketsiz veri işe yarar |
| Video, 3B biçim, metinden görüntü (s. 61–64) | Koşul ve üretici yapısı değişir |
| **Süper çözünürlük** (SRGAN, s. 65) | İçerik kaybı + çekişmeli kayıp, 4 kat büyütme |
| **Görüntü tamamlama** (s. 66) | Eksik bölgeyi doldurur |

::: tip Alıştırma 1 — Soru
Süper çözünürlükte yalnızca kareli hata neden bulanık sonuç verir? Çekişmeli kayıp neyi değiştirir?
:::

::: details Alıştırma 1 — Cevap
Düşük çözünürlüklü görüntüye çok sayıda keskin görüntü karşılık gelir. Kareli hatanın en iyi çözümü **koşullu ortalamadır**, keskinlerin ortalaması bulanıktır. Ayırıcı bulanıklığı sahte sayar ve üreticiyi olası **tek** bir keskin çözüme iter. Bedeli: PSNR düşebilir, uydurma ayrıntı çıkabilir.
:::

## Pix2Pix {#pix2pix}

**Görüntüden görüntüye çeviri** (*image-to-image translation*, s. 67–73): **Eşli** veriyle koşullu GAN. Ayırıcı tek görüntüye değil **çifte** bakar: (girdi, gerçek çıktı) mı, (girdi, üretilen) mi? Böylece çıktı hem gerçekçi hem girdiyle **uyumlu** olmak zorundadır. Üretici U-Net'tir, kayba L1 eklenir:

$$
G^*=\arg\min_G\max_D\mathcal L_{cGAN}(G,D)+\lambda\,\mathbb E\lVert y-G(x)\rVert_1
$$

**Yama ayırıcı** (*PatchGAN*, s. 74–78): Görüntünün tamamı yerine örtüşen her $N\times N$ yama için gerçek/sahte kararı verir, ortalaması alınır.

- Daha az parametre, daha hızlı, görüntü başına daha çok denetim sinyali.
- Her boyda görüntüye uygulanır (tam evrişimli).
- $1\times1$ yalnızca rengi, $16\times16$ yerel dokuyu düzeltir; $70\times70$ iyi dengedir; tam görüntü daha iyi değildir.

Alçak frekansı (genel yapı) L1, yüksek frekansı (keskin doku) PatchGAN öğretir.

## CycleGAN {#cyclegan}

Çoğu zaman **eşli veri yoktur**: aynı atın zebra hâli çekilemez. Elde iki **küme** vardır, $X$ ve $Y$ (s. 79–83). Yalnızca $D_Y$ kullanılırsa çıktı gerçek bir zebra olur ama **girdiyle ilgisi olmayabilir** (s. 87–88).

**Döngü tutarlılığı** (*cycle consistency*, s. 89–92): İki üretici ($G:X\to Y$, $F:Y\to X$) ve iki ayırıcı ($D_X$, $D_Y$). Gidip dönünce başa gelinmelidir:

$$
\mathcal L_\text{döngü}=\mathbb E_x\lVert F(G(x))-x\rVert_1+\mathbb E_y\lVert G(F(y))-y\rVert_1
$$

$$
\mathcal L=\mathcal L_{GAN}(G,D_Y)+\mathcal L_{GAN}(F,D_X)+\lambda\mathcal L_\text{döngü}
$$

![CycleGAN: iki üretici, iki ayırıcı ve döngü kaybı](./gorseller/10-02-cyclegan.svg)

Kullanım: at ↔ zebra, fotoğraf ↔ Monet, Van Gogh, Cézanne, Ukiyo-e (s. 93–98). **Küme stili** aktarılır; tek bir tablonun değil ressamın stilidir.

::: tip Alıştırma 2 — Soru
Pix2Pix ile CycleGAN'ı karşılaştır. Döngü kaybı doğru eşleşmeyi güvence altına alır mı?
:::

::: details Alıştırma 2 — Cevap
| | Pix2Pix | CycleGAN |
| --- | --- | --- |
| Veri | Eşli | Eşsiz |
| Ağ | 1 üretici, 1 ayırıcı | 2 üretici, 2 ayırıcı |
| Uyumu sağlayan | Çifte bakan $D$ + L1 | Döngü tutarlılığı |

Güvence **yoktur**. $G$ renkleri tersine çevirse ve $F$ geri çevirse döngü kaybı sıfır olurdu. Uygulamada mimarinin sade dönüşümlere yatkınlığı yardım eder. Büyük biçim değişikliklerinde (köpek → kedi) zayıftır.
:::

## Anlamsal görüntü sentezi {#anlamsal-sentez}

**SPADE** (s. 99–101): Girdi bölütleme haritasıdır, çıktı gerçekçi görüntüdür. Harita yalnızca ilk katmana verilirse normalleştirme, tek sınıflı geniş bölgelerdeki bilgiyi **siler**. SPADE ölçek ve kaymayı haritadan, **konuma bağlı** üretir:

$$
\gamma_{c,y,x}(m)\,\frac{h_{c,y,x}-\mu_c}{\sigma_c}+\beta_{c,y,x}(m)
$$

::: tip Alıştırma 3 — Soru
BatchNorm, AdaIN ve SPADE'de $\gamma$ ve $\beta$ nereden gelir, konuma göre değişir mi?
:::

::: details Alıştırma 3 — Cevap
| | $\gamma,\beta$ kaynağı | Konuma bağlı mı? |
| --- | --- | --- |
| BatchNorm | Öğrenilen sabit | Hayır |
| AdaIN | Stil vektörü $w$ | Hayır |
| SPADE | Bölütleme haritası $m$ | **Evet** |
:::

### Sahne özniteliklerini değiştirmek {#sahne-oznitelikleri}

**Sahne öznitelikleri** (Karacan ve diğerleri 2020, s. 102–118): "Bu sahne karlı kışın nasıl görünürdü?" İki aşamalıdır:

1. **Sahne üretim ağı** (SGN): Anlamsal düzen ve 40 boyutlu geçici öznitelik vektörüne (gece, kar, bulut…) koşullu GAN, hedef koşulda bir sahne "hayal eder". Pix2PixHD benzeri kabadan inceye yapı.
2. **Stil aktarım ağı:** Hayal edilen görüntü stil örneği olur, özgün fotoğrafa uygulanır. Beyazlatma ve renklendirme dönüşümü VGG özniteliklerinin **kovaryansını** eşler, ardından yumuşatma yapılır.

Neden iki aşama? Doğrudan üretmek ayrıntıyı bozar; stil aktarımı özgün fotoğrafın yapısını korur.

### Tıbbi görüntüleme {#tibbi}

**Tıbbi görüntüleme** (s. 119–120): Çok karşıtlıklı MR'da çekilmemiş karşıtlık, çekilenlerden üretilir.

## GAN tersleme {#gan-tersleme}

Gerçek bir fotoğrafı StyleGAN ile düzenlemek için önce onu üreten gizil kod bulunmalıdır: $G(z)\approx x$ (*GAN inversion*, s. 121–122).

| Yöntem | Nasıl? | Artı / eksi |
| --- | --- | --- |
| **Eniyileme** | $\min_z\lVert G(z)-x\rVert$ gradyanla | Aslına sadık / görüntü başına yavaş |
| **Öğrenme** | Kodlayıcı $E(x)=z$ | Hızlı / daha az sadık |
| **Karma** | Kodlayıcıyla başla, eniyileyerek iyileştir | Denge |

Gizil koda ne kadar özgürlük verilirse yeniden kurma iyileşir, **düzenlenebilirlik** azalır; kod, üreticinin iyi bildiği bölgeden çıkar.

::: tip Alıştırma 4 — Soru
Canlı yüz süzgeci uygulaması için hangi tersleme yöntemini seçersin? Tek bir aile fotoğrafını özenle düzenlemek için?
:::

::: details Alıştırma 4 — Cevap
Canlı uygulama: **öğrenme temelli**, tek ileri geçiş gerçek zamana yeter. Tek fotoğraf: **karma**; kodlayıcı iyi başlangıç verir, kısa eniyileme kimliği ve ayrıntıyı geri getirir.
:::

## Metinle görüntü düzenleme {#metinle-duzenleme}

**CLIPInverter** (s. 123–137): Görüntü ve hedef tümce verilir ("bıyığı var").

- **CLIPAdapter:** Kodlayıcının öznitelik haritalarını CLIP metin gömmesiyle kipler, **metne bağlı artık gizil kod** üretir. Terslemeyi metinden haberdar etmek düzenlenebilirliği artırır.
- **CLIPRemapper:** Artık kodu metne göre düzeltir, sonra üreticiye verir.

**Sınırı** (s. 136–137): CLIP kaybı istenmeyen özniteliği de değiştirebilir; "dalgalı saç" cinsiyet görünümünü kaydırabilir. Metne zamir eklemek yardımcı olur. Bu, CLIP'in eğitim verisindeki **yanlılığın** yansımasıdır.

**HyperGAN-CLIP** (SIGGRAPH Asia 2024, s. 138–150): Ağırlıkları CLIP gömmesine göre ayarlayan **hiper ağ** ile tek modelde alan uyarlama, örnek görüntüyle sentez ve metinle düzenleme.

**Zamanda yolculuk** (*Time-travel rephotography*, s. 151–153): Eski fotoğraf StyleGAN2'nin çağdaş görüntü uzayına izdüşürülür; solma ve bulanıklık eski filmin modeliyle hesaba katılır.

## Özet {#ozet}

- GAN kaybı hedefe değil **kümeye** benzemeyi denetler.
- Pix2Pix: eşli veri, çifte bakan ayırıcı, U-Net, L1 + PatchGAN.
- CycleGAN: eşsiz veri, $F(G(x))\approx x$.
- SPADE: normalleştirme katsayıları bölütleme haritasından, konum konum.
- Tersleme: eniyileme (sadık, yavaş), kodlayıcı (hızlı), karma.
- CLIP ile metin yönlendirmesi kolay, ama yanlılık taşır.

## Kaynaklar

- `lec10-generative-models-part2.pdf`, s. 58–153. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır. Pix2Pix, CycleGAN toplam kaybı ve SPADE formülleri özgün makalelerdendir.
- Phillip Isola ve diğerleri, [*Image-to-Image Translation with Conditional Adversarial Networks*](https://arxiv.org/abs/1611.07004), 2017.
- Jun-Yan Zhu ve diğerleri, [*Unpaired Image-to-Image Translation using Cycle-Consistent Adversarial Networks*](https://arxiv.org/abs/1703.10593), 2017.
- Taesung Park ve diğerleri, [*Semantic Image Synthesis with Spatially-Adaptive Normalization*](https://arxiv.org/abs/1903.07291), 2019.

## İlgili konular

- [GAN temelleri](./10a-gan-temelleri.md)
- [Anlamsal bölütleme](./05d-anlamsal-bolutleme.md)
- [Karşıtsal öğrenme, MAE ve CLIP](./12b-karsitsal-ogrenme-mae-ve-clip.md)
- [CMP784 ders dizini](./index.md)
