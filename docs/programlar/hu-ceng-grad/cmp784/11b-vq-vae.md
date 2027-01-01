# VQ-VAE

Bu sayfa `lec11-generative-models-part3.pdf` sunumunun 69–94. sayfalarını aynı sırayla anlatır. Devamı [Difüzyon modelleri](./11c-difuzyon-modelleri.md) sayfasındadır.

## Neden ayrık gösterim? {#neden-ayrik}

VAE'nin Gauss kodu bulanık örnek verir. Dünyadaki birçok şey ise **ayrıktır**: bir görüntü "nesnelerin listesi" olarak kısaca anlatılabilir (s. 74). **VQ-VAE** (*vector quantized VAE*) Gauss kodu **kategorik** kodla, basit önseli de öğrenilen özbağlanımlı modelle değiştirir (s. 71–74).

## VQ-VAE ve vektör nicemleme {#nicemleme}

Kodlayıcı her konum için gerçel vektör üretir. Vektör, öğrenilen **kod kitabındaki** (*codebook*) en yakın vektöre "oturtulur" (s. 77–78):

$$
k^*=\arg\min_k\lVert E(x)-e_k\rVert_2,\qquad \text{quantize}(E(x))=e_{k^*}
$$

Görüntü, tamsayı indislerden oluşan küçük bir ızgaraya dönüşür.

![VQ-VAE: kodlama, kod kitabı ve çözme](./gorseller/11-02-vq-vae.svg)

::: tip Alıştırma 1 — Soru
Kod kitabı $e_1=(0,0)$, $e_2=(1,1)$, $e_3=(2,0)$. Kodlayıcı çıktısı $(1{,}4;\,0{,}3)$. Hangi kod seçilir?
:::

::: details Alıştırma 1 — Cevap
Kareli uzaklıklar: $e_1$: $1{,}96+0{,}09=2{,}05$; $e_2$: $0{,}16+0{,}49=0{,}65$; $e_3$: $0{,}36+0{,}09=0{,}45$. Seçilen **$e_3$**.
:::

## Eğitim: birinci aşama {#egitim}

$$
\mathcal L=\underbrace{\lVert x-D(e)\rVert_2^2}_{\text{yeniden kurma}}+\underbrace{\lVert\text{sg}[E(x)]-e\rVert_2^2}_{\text{kod kitabı}}+\beta\underbrace{\lVert\text{sg}[e]-E(x)\rVert_2^2}_{\text{bağlılık}}
$$

$\text{sg}$ (*stop gradient*) ileri geçişte özdeşlik, geri geçişte **sıfırdır** (s. 79).

| Terim | Kimi günceller? | Ne yapar? |
| --- | --- | --- |
| Yeniden kurma | Kod çözücü; düz geçişle kodlayıcı | Görüntüyü kurar |
| Kod kitabı | Yalnızca $e$ | Kodu, kodlayıcı çıktılarına yaklaştırır |
| Bağlılık (*commitment*) | Yalnızca kodlayıcı | Kodlayıcıyı seçtiği koda bağlar, çıktının kaçmasını önler |

**Düz geçişli kestirici** (*straight-through estimator*, s. 80): $\arg\min$ parçalı sabittir, gradyanı **hemen her yerde sıfırdır**. Geri geçişte nicemleme yokmuş gibi davranılır; $\frac{\partial L}{\partial e}$ olduğu gibi $E(x)$'e kopyalanır. Gerçeklemesi: $e_\text{st}=E(x)+\text{sg}[e-E(x)]$.

::: tip Alıştırma 2 — Soru
Kodlayıcı çıktısı $u=1{,}2$, seçilen $e=1{,}0$, $\beta=0{,}25$, kod çözücüden gelen gradyan $\frac{\partial L_\text{kurma}}{\partial e}=0{,}8$. $u$ ve $e$'nin toplam gradyanları nedir?
:::

::: details Alıştırma 2 — Cevap
- $u$: düz geçiş $0{,}8$ + bağlılık $2\beta(u-e)=0{,}1$ → $\mathbf{0{,}9}$.
- $e$: yalnızca kod kitabı terimi, $2(e-u)=\mathbf{-0{,}4}$. Yeniden kurma gradyanı $e$'ye **gitmez**, $u$'ya kopyalanır.
:::

## Önsel öğrenmek: ikinci aşama {#onsel}

Kodlayıcı ve kod kitabı sabitlenir. Kod ızgarası "çok küçük bir görüntüdür"; üzerinde **özbağlanımlı model** (PixelCNN veya Transformer) eğitilir (s. 81–82). Üretim:

1. Önselden kod ızgarasını örnekle.
2. Kodları vektörlere çevir, kod çözücüden **tek geçişte** görüntüyü al.

| | VAE | VQ-VAE |
| --- | --- | --- |
| Kod | Sürekli, Gauss | **Ayrık**, kod kitabı indisi |
| Önsel | Sabit $\mathcal N(0,I)$ | **Sonradan öğrenilir** |
| Gradyan | Yeniden parametreleme | Düz geçiş |
| Kayıp | ELBO | Yeniden kurma + kod kitabı + bağlılık |
| Örnek | Bulanık | Keskin |

**Çok katmanlı VQ-VAE-2** (s. 87): Üst düzey kodlar genel yapıyı, alt düzey kodlar ayrıntıyı taşır. BigGAN ile karşılaştırmada (s. 83–85) örnekler daha **çeşitlidir**. Metinden görüntüye üretimde de (Parti, s. 86) aynı iki aşama kullanılır: metin belirteçlerinden görüntü belirteçleri tahmin edilir.

::: tip Alıştırma 3 — Soru
$256\times256$, 24 bitlik görüntü $32\times32$ koda indiriliyor, kod kitabında 512 vektör var. Sıkıştırma oranı nedir? Özbağlanımlı model pikselde ve kodda kaç adım atar?
:::

::: details Alıştırma 3 — Cevap
- Özgün: $65\,536\cdot24=1\,572\,864$ bit. Kod: $1024\cdot\log_2512=9216$ bit. Oran $\approx\mathbf{171}$.
- Pikselde $65\,536\cdot3=196\,608$, kodda $\mathbf{1024}$ adım: **192 kat** az.
:::

## Ayrık simgelerin yararı {#simgeler}

Kod kitabı, vektör dağılımını sonlu sayıda **gömülü simgeyle** temsil eder (s. 88–94):

- **Oran–bozulma** (*rate–distortion*) ödünleşmesi ölçülebilir.
- **Daha iyi önyargı:** Nesneler doğada gruplara ayrılıyorsa mimari de gruplamalıdır.
- **Yorumlanabilirlik:** Tek tek nöronlar yerine ortaya çıkan simgelere bakılır.
- **Görü ve dili birleştirme:** Sözcük vektörleri de gömülü simgelerdir; aynı Transformer ikisini de işler.
- **Unutma:** Göreve özgü simgelerin gömmesi başka görev eğitilirken değişmez.
- **Aktarım:** Alana özgü ve genel parametreler ayrılabilir.

Bunların son ikisi sunumda kanıtlanmış sonuç değil, beklenti olarak verilir.

## Özet {#ozet}

- VQ-VAE: en yakın kod kitabı vektörüne otur, indis ızgarası elde et.
- Kayıp üç terim; $\text{sg}$ kimin güncelleneceğini belirler.
- Düz geçiş: nicemlemenin gradyanını özdeşlik say.
- İki aşama: önce kod, sonra kod üzerinde özbağlanımlı önsel.

## Kaynaklar

- `lec11-generative-models-part3.pdf`, s. 69–94. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Aäron van den Oord ve diğerleri, [*Neural Discrete Representation Learning*](https://arxiv.org/abs/1711.00937), 2017. Ali Razavi ve diğerleri, [*Generating Diverse High-Fidelity Images with VQ-VAE-2*](https://arxiv.org/abs/1906.00446), 2019. Goodfellow kitabı bu konuyu içermez.

## İlgili konular

- [VAE](./11a-vae.md)
- [Özbağlanımlı modeller](./09b-ozbaglanimli-modeller.md)
- [Difüzyon modelleri](./11c-difuzyon-modelleri.md)
- [CMP784 ders dizini](./index.md)
