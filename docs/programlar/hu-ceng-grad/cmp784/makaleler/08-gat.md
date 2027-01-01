# GAT

*Scalable GANs with Transformers*, Hyun, Lee ve Heo, ICML 2026. Derste 14 Aralık 2026'da sunuldu. GAT burada *Generative Adversarial Transformers* demektir; çizge dikkat ağıyla (*graph attention network*) ilgisi yoktur.

## Motivasyon {#motivasyon}

- Difüzyon ve özbağlanımlı modeller **ölçeklenir**: Model ve hesap büyüdükçe kalite düzenli artar.
- GAN tek adımda üretir ve anlamlı bir gizil uzayı vardır. Buna karşın düzenli biçimde ölçeklendiği gösterilmemiştir.
- Yalın bir Transformer GAN'ı büyütünce iki sorun çıkar: Üreticinin **ilk katmanları işe yaramaz** hâle gelir ve eğitim **ıraksar**.

## Ana fikir {#ana-fikir}

Üretici ve ayırıcı, evrişimsiz birer ViT'tir ve önceden eğitilmiş bir VAE'nin gizil uzayında çalışır. İki sorunun çözümü:

**1. Çok düzeyli gürültülü kılavuz** (*multi-level noise-perturbed image guidance*, MNG). Üreticinin $K$ aşamasının her biri bir görüntü $\hat x_k$ verir. Her birine farklı güçte gürültü eklenip ayırıcıya gönderilir:

$$
\mathcal E(\hat x_k)=\alpha_k\hat x_k+\sqrt{1-\alpha_k^2}\,\epsilon,\qquad \alpha_1<\alpha_2<\dots<\alpha_K=1
$$

İlk aşama çok gürültülü hedefle eşleştiği için yalnızca kaba yapıyı öğrenir; son aşama temiz görüntüyü hedefler. Böylece her katman doğrudan geri bildirim alır.

**2. Genişliğe bağlı öğrenme oranı.** Kanal sayısı $C$ büyüdükçe aynı oran çıktıyı daha çok değiştirir. Oran ters orantılı küçültülür:

$$
\eta_{\text{yeni}}=\eta_{\text{temel}}\cdot\frac{C_{\text{temel}}}{C_{\text{yeni}}}
$$

Ayrıca göreli GAN kaybı, gradyan cezasının ucuz bir yaklaşığı ve ayırıcının özniteliklerini **DINOv2** özniteliklerine hizalayan bir terim kullanılır.

::: tip Örnek — Soru
768 kanallı modelde $\eta=3\times10^{-4}$ iyi çalışıyor (varsayımsal değer). 1152 kanallı modelde kaç kullanılmalı?
:::

::: info Örnek — Cevap
$3\times10^{-4}\times768/1152=2\times10^{-4}$.
:::

**Yazarların bildirdiği sonuçlar:** GAT-XL/2, ImageNet-256'da tek adımla FID 2,18; 60 dönem. En yakın tek adımlı difüzyon/akış modeli MeanFlow 240 dönemde 3,43. Hesapla ilişki $\text{FID}\propto C_{\text{hesap}}^{-0{,}456}$.

## Dersle ilişkisi {#dersle-iliskisi}

- [Minimax oyunu](../10a-gan-temelleri.md#oyun) ve eğitimin kararsızlığı. Ayırıcıyı büyütmek üreticiyi büyütmekten daha yararlı bulunmuştur: Üretici yalnızca ayırıcının geri bildirimiyle öğrenir.
- [Gradyan cezası](../10a-gan-temelleri.md#wgan) ve [büyük çözünürlüğe geçiş](../10a-gan-temelleri.md#buyuk-cozunurluk). ProGAN çözünürlüğü, MNG gürültü düzeyini kademelendirir.
- [Gizil difüzyon](../11c-difuzyon-modelleri.md#gizil-difuzyon) ile aynı VAE uzayı; gürültü düzeyi sıralaması [ileri sürecin](../11c-difuzyon-modelleri.md#ileri) biçimindedir.
- [GoogLeNet'in yardımcı çıktıları](../05b-cnn-mimarileri.md#googlenet) da ilk katmanlara doğrudan gradyan ulaştırıyordu.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

Makalenin ana metninde ayrı bir sınırlılık bölümü yoktur. Aşağıdakiler kendi değerlendirmemizdir.

- Güçlü: Tek bir iyi sonuç değil, dört model boyutunda düzenli bir ölçekleme eğrisi gösterir. Ablasyonlar her bileşeni ayrı sınar; yalnız Inception değil CLIP-FID de verilir (1,86).
- Dikkat: StyleGAN-XL 166M parametreyle FID 2,30'a ulaşmıştı. Yazarlar onun ImageNet'te eğitilmiş ayırıcıdan yararlandığını belirtir. Ancak GAT da hazır DINOv2 özniteliklerinden ve hazır VAE'den yararlanır.
- Zayıf: Çok adımlı en iyi modellerin (FID 1,35–1,42) gerisindedir.
- Zayıf: Metinden görüntü üretimi ana metinde sınanmaz; sonuçlar sınıf koşullu ImageNet içindir.

**Kaynaktan fark:** Denklem 10, hizalama terimini benzerliklerin ortalaması olarak yazar ve ayırıcı kaybına artı işaretle ekler. Kayıp küçültüldüğüne göre benzerliği artırmak için terimin önünde eksi olmalı veya $1-\text{sim}$ kullanılmalıdır.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
Ara çıktılara neden küçültme yerine gürültü uygulanır?
:::

::: details Cevap 1
Küçültülmüş sürümler birbirinden hesaplanabilir. Ayırıcı, gerçeklik yerine ölçekler arası tutarlılığa bakarak kestirme yol bulabilir. Bağımsız gürültü bu birebir tutarlılığı bozar ve çeşitlilik ekler. Ablasyonda küçültmeli sürüm en kötü sonucu vermiştir.
:::

::: tip Soru 2
Toplam hesap iki katına çıkarsa bildirilen yasaya göre FID nasıl değişir?
:::

::: details Cevap 2
$2^{-0{,}456}\approx0{,}73$: FID yaklaşık %27 düşer. Yasa ölçülen aralığa uydurulmuştur, dışında güvence vermez.
:::

## Özet {#ozet}

Yalın Transformer GAN'ı, gizil uzayda, her aşamaya gürültü düzeyli geri bildirim ve genişlikle ters orantılı öğrenme oranıyla düzenli biçimde ölçeklenir. Tek adımda FID 2,18 verir.

## Kaynaklar

- Sangeek Hyun, Minkyu Lee ve Jae-Pil Heo, [*Scalable GANs with Transformers*](https://arxiv.org/abs/2509.24935), ICML 2026. Yöntem Bölüm 2, sonuçlar Tablo 1 ve 3, ablasyon Bölüm 3.4.
- Örnek ve sorular bu not için yazılmıştır.

## İlgili konular

- [GAN temelleri](../10a-gan-temelleri.md)
- [Transformer ve doğrusal dikkat](../08b-transformer-ve-dogrusal-dikkat.md)
- [CMP784 ders dizini](../index.md)
