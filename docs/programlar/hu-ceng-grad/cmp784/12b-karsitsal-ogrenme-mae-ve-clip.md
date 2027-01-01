# Karşıtsal öğrenme, MAE ve CLIP

Bu sayfa `lec12-self-supervised-learning.pdf` sunumunun 74–126. sayfalarını aynı sırayla anlatır. Öncesi [Öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md) sayfasındadır.

## Karşıtsal öğrenme {#karsitsal}

**Karşıtsal öğrenme** (*contrastive learning*): Aynı şeyin iki görünüşünü **yaklaştır**, farklı şeyleri **uzaklaştır** (s. 74–76). $x$ başvuru, $x^+$ pozitif, $x^-$ negatif örnek. İstenen:

$$
s(f(x),f(x^+))\gg s(f(x),f(x^-))
$$

### InfoNCE {#infonce}

Bir pozitif ve $N-1$ negatif için (s. 77–81):

$$
L=-\mathbb E\left[\log\frac{\exp(s(f(x),f(x^+)))}{\exp(s(f(x),f(x^+)))+\sum_{j=1}^{N-1}\exp(s(f(x),f(x_j^-)))}\right]
$$

Bu, **$N$ sınıflı softmax'ın çapraz entropisidir**: "$N$ aday arasında pozitif hangisi?" Karşılıklı bilgiye alt sınır verir:

$$
I(f(x);f(x^+))\ge\log N-L
$$

$N$ büyüdükçe sınır sıkılaşır; **çok negatif örnek** istenmesinin nedeni budur.

::: tip Alıştırma 1 — Soru
Kosinüs benzerlikleri: pozitif 0,9; negatifler 0,2 ve −0,1. Sıcaklık $\tau=0{,}5$ ve $\tau=0{,}1$ için InfoNCE kaybını bul. Model rastgele olsaydı kayıp ne olurdu?
:::

::: details Alıştırma 1 — Cevap
$\tau=0{,}5$: üsteller $e^{1{,}8}=6{,}050$; $e^{0{,}4}=1{,}492$; $e^{-0{,}2}=0{,}819$. Oran $\frac{6{,}050}{8{,}360}=0{,}724$, kayıp $\mathbf{0{,}323}$.

$\tau=0{,}1$: kayıp $\approx\mathbf{0{,}001}$. Küçük sıcaklık farkları büyütür ve **zor negatiflere** odaklanır.

Rastgele model: bütün puanlar eşit, kayıp $\ln3\approx1{,}10$.
:::

::: tip Alıştırma 2 — Soru
Negatifler kaldırılıp yalnızca pozitifler yaklaştırılsa ne olur?
:::

::: details Alıştırma 2 — Cevap
Kodlayıcı her girdiye **aynı vektörü** verir, kayıp en düşük olur ama gösterim bilgi taşımaz (**çökme**, *collapse*). Negatifler örnekleri uzaya yayar. Negatifsiz yöntemler (BYOL, SimSiam) çökmeyi durdurulmuş gradyan ve asimetrik ağla önler.
:::

## SimCLR {#simclr}

(s. 82–92)

1. Yığındaki $N$ görüntünün her birine **iki** rastgele artırma uygula: $2N$ görünüş.
2. Kodlayıcı: $h=f(\tilde x)$. İzdüşüm başı: $z=g(h)$ (küçük MLP).
3. Kosinüs benzerliği $s_{i,j}=\frac{z_i^\top z_j}{\lVert z_i\rVert\lVert z_j\rVert}$ ve sıcaklık $\tau$:

$$
\ell(i,j)=-\log\frac{\exp(s_{i,j}/\tau)}{\sum_{k\ne i}\exp(s_{i,k}/\tau)}
$$

4. $2N$ örneğin her biri başvuru olur, kayıpların ortalaması alınır. Negatifler yığındaki öteki $2N-2$ görünüştür.
5. Eğitimden sonra $g$ **atılır**, $h$ kullanılır.

![SimCLR ve MoCo karşılaştırması](./gorseller/12-02-simclr-moco.svg)

**Tasarım dersleri:**

- **Artırma** belirleyicidir: rastgele kırpma + **renk bozma** + bulanıklık. Renk bozulmazsa iki kırpma renk histogramından tanınır, görev kestirmeyle çözülür.
- **Doğrusal olmayan izdüşüm başı** yararlıdır (s. 91): $z$ artırmalara değişmez olmaya zorlanır ve renk gibi yararlı bilgiyi atar; $h$ bu bilgiyi korur.
- **Büyük yığın** gerekir (s. 92): negatifler yığından gelir, 4096–8192 örnek için TPU'lar.

Değerlendirme: Kodlayıcı dondurulup doğrusal sınıflandırıcı eğitilir; ya da etiketlerin %1 veya %10'uyla ince ayar yapılır (s. 89–90).

::: tip Alıştırma 3 — Soru
$N=256$ görüntülük yığında başvuru başına kaç negatif vardır? Kayıpta kaç sınıf? MoCo'da kuyruk 65.536 ise?
:::

::: details Alıştırma 3 — Cevap
SimCLR: $2\cdot256-2=\mathbf{510}$ negatif, **511** sınıflı softmax. MoCo: **65.536** negatif, 65.537 sınıf; yığın yine 256'dır.
:::

## MoCo {#moco}

**MoCo** (*momentum contrast*, s. 93–95) yığın boyutu ile negatif sayısını **birbirinden ayırır**:

- Negatifler, geçmiş yığınların anahtarlarını tutan **kuyruktan** gelir (ilk giren ilk çıkar).
- Gradyan yalnızca **sorgu** kodlayıcısından geçer.
- Anahtar kodlayıcısı **momentumla** izler:

$$
\theta_k\leftarrow m\,\theta_k+(1-m)\,\theta_q,\qquad m=0{,}999
$$

**Neden momentum?** Kuyruktaki anahtarlar farklı anlarda kodlanmıştır. Anahtar kodlayıcısı hızlı değişirse eski ve yeni anahtarlar **tutarsız** olur, karşılaştırma anlamını yitirir.

**MoCo v2** (s. 96–99) SimCLR'nin izdüşüm başını ve güçlü artırmasını alır. 256'lık yığınla SimCLR'nin 8192'lik yığınını geçer, belleği çok daha azdır.

| | SimCLR | MoCo |
| --- | --- | --- |
| Negatif kaynağı | Aynı yığın | Kuyruk |
| Negatif sayısı | Yığına bağlı | Yığından bağımsız |
| Gradyan | İki görünüşten de | Yalnız sorgudan |
| Anahtar kodlayıcısı | Aynı ağ | Momentum kopyası |
| Bellek | Çok büyük | Az |

## Karşıtsal öngörülü kodlama (CPC) {#cpc}

SimCLR ve MoCo **örnek** düzeyinde karşıtsaldır. **CPC** (*contrastive predictive coding*, s. 100–107) **dizi** düzeyindedir:

1. Her örneği kodla: $z_t=g_\text{enc}(x_t)$.
2. Bağlamı özbağlanımlı modelle özetle: $c_t=g_\text{ar}(z_{\le t})$ (GRU).
3. $c_t$'den **geleceği** tahmin et; doğru gelecek kodunu yanlışlardan ayır: $s_k(z_{t+k},c_t)=z_{t+k}^\top W_kc_t$, InfoNCE ile.

Ham sinyali değil kodu ayırt ettiği için ayrıntıyı üretmek zorunda değildir. Ses tanımada iyidir. Görüntüde yama satırları dizi sayılır, üst satırlardan alttakiler tahmin edilir; örnek düzeyindeki yöntemlerin gerisindedir.

## Maskeli otokodlayıcı (MAE) {#mae}

**Maskeli otokodlayıcı** (*masked autoencoder*, He ve diğerleri 2022, s. 108–115): ViT ile [gürültü gideren otokodlayıcı](./09a-otokodlayicilar.md#gurultu-gideren).

1. Görüntüyü yamalara böl, **%75'ini at**.
2. Kodlayıcı (büyük ViT) **yalnızca görünen** yamaları işler.
3. Küçük kod çözücü, görünen kodlar + maske belirteçlerinden piksel değerlerini tahmin eder. Kayıp yalnızca **maskeli** yamalarda kareli hatadır.
4. Eğitimden sonra kod çözücü atılır.

![MAE: maskeleme, asimetrik kodlayıcı ve kod çözücü](./gorseller/12-03-mae.svg)

İnce ayarda ImageNet doğruluğu (s. 115): sıfırdan eğitilen ViT-L %82,6; MAE ile ViT-L %85,9; ViT-H (448 piksel) %87,8. Sıfırdan eğitimde model büyüdükçe kazanç azalırken MAE **büyük modele ölçeklenir**.

::: tip Alıştırma 4 — Soru
$224\times224$ görüntü, 16'lık yama, %75 maske. Kodlayıcı kaç yama işler, öz-dikkat maliyeti kaç kat azalır? Neden BERT'teki gibi %15 maske yetmez?
:::

::: details Alıştırma 4 — Cevap
196 yamadan **49**'u. Dikkat karesel olduğundan $\approx4^2=\mathbf{16}$ kat azalır.

Görüntüde komşu yamalar birbirini yineler; %15 maske **ara değerle** doldurulabilir ve anlam gerektirmez. Yüksek oran hem görevi zorlaştırır hem hesabı azaltır.
:::

::: tip Alıştırma 5 — Soru
Karşıtsal öğrenme ile MAE'yi karşılaştır.
:::

::: details Alıştırma 5 — Cevap
| | Karşıtsal | MAE |
| --- | --- | --- |
| Görev | Ayırt etme | Yeniden kurma |
| Artırma | **Belirleyici** | Yalnız kırpma yeter |
| Negatif | Gerekir (InfoNCE) | Gerekmez |
| Güçlü olduğu yer | Doğrusal sınıflandırıcı | **İnce ayar** |
:::

## Çok kipli öz denetimli öğrenme {#cok-kipli}

Görüntüyü tek başına değil **bağlamıyla** öğren (s. 117–120): komşu video kareleri, ses, derinlik veya nokta bulutu, **dil**. Dilin üstünlüğü: anlam yoğundur, her kavramı anlatır ve internette görüntüyle birlikte bolca bulunur.

### CLIP {#clip}

**CLIP** (s. 121–125): Bir görüntü kodlayıcısı, bir metin kodlayıcısı. $N$ çiftlik yığında $N\times N$ benzerlik matrisi kurulur; **köşegen** doğru eşleşmelerdir. Satırlarda (görüntü → metin) ve sütunlarda (metin → görüntü) çapraz entropi alınıp ortalanır. İnternetten 400 milyon çiftle eğitildi.

![CLIP: benzerlik matrisi ve sıfır örnekle sınıflandırma](./gorseller/12-04-clip.svg)

**Sıfır örnekle sınıflandırma** (*zero-shot*): Her sınıf için "a photo of a {sınıf}" tümcesi kodlanır, görüntüye en benzer tümcenin sınıfı seçilir. Ek eğitim gerekmez; **sınıflandırıcının ağırlıklarını metin kodlayıcısı üretir**.

Sınırı (s. 125): Eğitim kümesi kapalıdır, sonuçlar yeniden üretilemez.

::: tip Alıştırma 6 — Soru
CLIP'in benzerlik matrisi (satır görüntü, sütun metin), $\tau$ uygulanmış: $\begin{pmatrix}2&0\\1&3\end{pmatrix}$. Birinci görüntünün kaybı ve birinci metnin kaybı nedir?
:::

::: details Alıştırma 6 — Cevap
Görüntü 1 (satır): $-\ln\frac{e^2}{e^2+e^0}=\ln(1+e^{-2})\approx\mathbf{0{,}127}$.

Metin 1 (sütun): $-\ln\frac{e^2}{e^2+e^1}=\ln(1+e^{-1})\approx\mathbf{0{,}313}$. Görüntü 2, metin 1'e de benzediği için metin yönündeki kayıp daha yüksektir.
:::

## Özet {#ozet}

- InfoNCE = pozitifi $N$ aday içinden bulma; $I\ge\log N-L$.
- SimCLR: iki artırma, izdüşüm başı, büyük yığın. MoCo: kuyruk + momentum kodlayıcı.
- CPC: geleceği karşıtsal tahmin.
- MAE: %75 maske, asimetrik kodlayıcı–kod çözücü, piksel kaybı; ölçeklenir.
- CLIP: görüntü–metin karşıtsal öğrenme, sıfır örnekle sınıflandırma.

## Kaynaklar

- `lec12-self-supervised-learning.pdf`, s. 74–126. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır. Goodfellow kitabı bu konuyu içermez.
- Ting Chen ve diğerleri, [*SimCLR*](https://arxiv.org/abs/2002.05709), 2020. Kaiming He ve diğerleri, [*MoCo*](https://arxiv.org/abs/1911.05722), 2020.
- Aäron van den Oord ve diğerleri, [*Contrastive Predictive Coding*](https://arxiv.org/abs/1807.03748), 2018.
- Kaiming He ve diğerleri, [*Masked Autoencoders Are Scalable Vision Learners*](https://arxiv.org/abs/2111.06377), 2022.
- Alec Radford ve diğerleri, [*CLIP*](https://arxiv.org/abs/2103.00020), 2021.

## İlgili konular

- [Öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md)
- [Görü Transformer'ları](./08c-goru-transformerlari.md)
- [GAN uygulamaları](./10b-gan-uygulamalari.md#metinle-duzenleme)
- [CMP784 ders dizini](./index.md)
