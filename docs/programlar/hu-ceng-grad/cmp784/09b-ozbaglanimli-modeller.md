# Özbağlanımlı modeller

Bu sayfa `lec9-generative-models-part1.pdf` sunumunun 101–174. sayfalarını aynı sırayla anlatır. Devamı [GAN temelleri](./10a-gan-temelleri.md) sayfasındadır.

## Özbağlanımlı üretici modeller {#ana-fikir}

Görüntüyü piksel piksel üret: Kısmen dolu görüntüye bakıp **sonraki pikselin dağılımını** tahmin et, örnekle, yerine koy, sürdür (s. 102–112). Doku sentezinde (Efros ve Leung 1999) dağılım örnek görüntüden aranarak bulunur, burada ise derin ağla öğrenilir.

**Özbağlanımlı model** (*autoregressive model*) çarpım kuralını kullanır (s. 113, 174):

$$
p(x)=\prod_{i=1}^{n}p(x_i\mid x_1,\dots,x_{i-1})
$$

Bu bir yaklaşıklık değil, **tam** eşitliktir; yalnızca koşulluların ağla modellenmesi yaklaşıktır.

**Renk bir sınıftır** (s. 105–106): 0–255 arası değer 256 sınıflı softmax ile tahmin edilir. Çapraz entropiyi en küçük yapmak $\log p(x)$'i en büyük yapmaktır; model doğrudan **en büyük olabilirlikle** eğitilir.

**Neden regresyon değil?** Bir piksel ya kırmızı ya mavi olabiliyorsa kareli hata ikisinin ortalaması olan morumsu rengi verir. Softmax çok tepeli dağılımı temsil eder.

::: tip Alıştırma 1 — Soru
Üç ikili piksel: $p(x_1{=}1)=0{,}6$; $p(x_2{=}1\mid x_1)=0{,}9$ ($x_1=1$) veya $0{,}2$ ($x_1=0$); $p(x_3{=}1\mid x_1,x_2)=0{,}5$ ($x_1=x_2$) veya $0{,}1$. $p(1,0,1)$ nedir? Boyut başına bit?
:::

::: details Alıştırma 1 — Cevap
$0{,}6\cdot0{,}1\cdot0{,}1=\mathbf{0{,}006}$.

$-\log_2(0{,}006)/3=7{,}38/3\approx\mathbf{2{,}46}$ bit/boyut. Özbağlanımlı modeller bu ölçüyle karşılaştırılır.
:::

Aile: görüntüde PixelRNN ve PixelCNN, videoda VPN, metinde ByteNet, seste WaveNet; ilk örnekler NADE ve MADE (s. 114).

## PixelCNN {#pixelcnn}

Pikseller satır satır sıralanır; $x_i$ yalnızca **üstündekilere ve solundakilere** bağlıdır (s. 115–140). Renk kanalları da sıralıdır:

$$
p(x_i\mid x_{<i})=p(x_{i,R}\mid x_{<i})\,p(x_{i,G}\mid x_{i,R},x_{<i})\,p(x_{i,B}\mid x_{i,R},x_{i,G},x_{<i})
$$

### Maskeli evrişim {#maskeli-evrisim}

Sırayı korumak için süzgecin "gelecek" piksellere düşen ağırlıkları sıfırlanır (s. 141–143).

| Maske | Merkez piksel | Nerede? |
| --- | --- | --- |
| **A** | Kapalı (kendisini göremez) | Yalnız ilk katman |
| **B** | Açık | Sonraki katmanlar |

İlk katmandan sonra merkez konum artık $x_i$'yi değil, ondan öncekilerin özetini taşır; B maskesi bu yüzden güvenlidir. Katmanlar dizildikçe bağlam büyür.

![Maske A, maske B ve kör nokta](./gorseller/09-02-maskeli-evrisim.svg)

::: tip Alıştırma 2 — Soru
Her katmanda A maskesi kullanılsa ne olur? İlk katmanda B kullanılsa?
:::

::: details Alıştırma 2 — Cevap
Her katmanda A: model yine geçerlidir, ama her katman merkezdeki bilgiyi atar; yakın geçmiş gereksiz yere yitirilir.

İlk katmanda B: çıktı $i$, $x_i$'yi **doğrudan görür**. Model girdiyi kopyalar, eğitim kaybı sıfıra iner, örnekleme anlamsız olur.
:::

### İyileştirmeler {#pixelcnn-iyilestirme}

- **Kör nokta** (*blind spot*, s. 147–148): Maskeli evrişimler dizilince üst satırların sağında kalan, **geçmişte olduğu hâlde** görülemeyen bir üçgen oluşur. Çözüm iki yığındır: **dikey yığın** üstteki bütün satırları, **yatay yığın** aynı satırın solunu görür. Bilgi dikeyden yataya akar, tersine akmaz.
- **Kapılı birim** (s. 149): $h_{k+1}=\tanh(W_{k,f}*h_k)\odot\sigma(W_{k,g}*h_k)$. LSTM kapılarının gücünü evrişime taşır.

## PixelRNN {#pixelrnn}

**PixelRNN** (s. 150–153), evrişim yerine satır veya köşegen boyunca LSTM kullanır. Algı alanı bütün geçmiştir, ama ardışık olduğu için **eğitimi yavaştır**. Görüntünün kapalı yarısını doldurmak (s. 154) doğaldır: bilinen pikseller koşul olur.

| | PixelRNN | PixelCNN |
| --- | --- | --- |
| Bağlam | Bütün geçmiş | Katman sayısıyla sınırlı |
| Eğitim | Ardışık, yavaş | Koşut, **hızlı** |
| Örnekleme | Ardışık | **Ardışık** (piksel başına bir geçiş) |

## Ses üretimi: WaveNet {#wavenet}

Ses, saniyede 16 bin örnek gibi çok uzun bir dizidir (s. 155–170).

- **Nedensel evrişim** (*causal convolution*): Çıktı $t$, yalnızca $\le t$ girdilerine bakar. Dizide maske yerine kaydırma yeter.
- **Genişletilmiş nedensel evrişim:** Genişletme 1, 2, 4, 8, … diye katlanır; algı alanı katman sayısıyla **üstel** büyür.
- Birkaç yığın, kapılı artık bloklar ve atlama bağlantıları.

$$
R=1+(K-1)\sum_\ell d_\ell
$$

![Genişletilmiş nedensel evrişim](./gorseller/09-03-wavenet.svg)

::: tip Alıştırma 3 — Soru
$K=2$. Genişletmeler 1, 2, 4, …, 512 (10 katman). Algı alanı nedir? Bu yığından üç tane varsa? Genişletmesiz aynı alan için kaç katman gerekir? 16 kHz'de kaç ms eder?
:::

::: details Alıştırma 3 — Cevap
Tek yığın: $1+(1+2+\dots+512)=\mathbf{1024}$. Üç yığın: $1+3\cdot1023=\mathbf{3070}$ örnek, $3070/16\,000\approx\mathbf{192}$ **ms**. Genişletmesiz: **3069 katman**.
:::

Eğitim ve puanlama zamanda koşuttur, çünkü gerçek geçmiş bilinir; örnekleme ardışıktır.

## Video ve seyrek Transformer {#video-seyrek}

**VPN** (s. 171–172): Önceki kareleri çözünürlüğü koruyan CNN kodlar, sonraki kareyi PixelCNN kod çözücü üretir.

**Seyrek Transformer** (*Sparse Transformer*, s. 173): Uzun dizide $O(n^2)$ dikkat yerine konumların bir bölümüne bakılır, maliyet $O(n\sqrt n)$ olur.

| Örüntü | Nereye bakar? | Kullanım |
| --- | --- | --- |
| **Adımlı** (*strided*) | Kabaca kendi satırı ve sütunu | Görüntü |
| **Sabit** (*fixed*) | Sabit sütunlar ve son sütundan sonraki elemanlar | Metin |

## Artıları ve eksileri {#arti-eksi}

| Artı | Eksi |
| --- | --- |
| $p(x)$ **tam** hesaplanır | Örnekleme yavaş: $n$ geçiş |
| Eğitim kolay ve kararlı (en büyük olabilirlik) | **Gizil kod yok**; üretim bir kodla denetlenemez |
| Koşullu doldurma doğal | Sıra seçimi yapaydır |

(s. 174)

::: tip Alıştırma 4 — Soru
GPT bu sayfadaki modellerden hangisine benzer? Nedensel maske neye karşılık gelir?
:::

::: details Alıştırma 4 — Cevap
GPT, belirteçler üzerinde **özbağlanımlı** modeldir. Nedensel dikkat maskesi PixelCNN'in maskeli evrişimiyle aynı işi görür: geleceği gizler ve bütün koşulluların kaybını tek geçişte hesaplatır. Fark, bağlamın ilk katmandan başlayarak bütün geçmiş olmasıdır.
:::

## Özet {#ozet}

- $p(x)=\prod_ip(x_i\mid x_{<i})$; tam olabilirlik, softmax, çapraz entropi.
- PixelCNN: maske A ilk katman, B sonrakiler. Kör nokta iki yığınla giderilir.
- WaveNet: genişletilmiş nedensel evrişim, algı alanı üstel büyür.
- Eğitim koşut, örnekleme ardışık.
- Gizil kod yoktur.

## Kaynaklar

- `lec9-generative-models-part1.pdf`, s. 101–174. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 20.10.7–20.10.10](https://www.deeplearningbook.org/contents/generative_models.html).
- Aäron van den Oord ve diğerleri, [*Pixel Recurrent Neural Networks*](https://arxiv.org/abs/1601.06759), 2016; [*Conditional Image Generation with PixelCNN Decoders*](https://arxiv.org/abs/1606.05328), 2016; [*WaveNet*](https://arxiv.org/abs/1609.03499), 2016.
- Rewon Child ve diğerleri, [*Generating Long Sequences with Sparse Transformers*](https://arxiv.org/abs/1904.10509), 2019.

## İlgili konular

- [Üretici modeller ve otokodlayıcılar](./09a-otokodlayicilar.md)
- [Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md)
- [VQ-VAE](./11b-vq-vae.md)
- [CMP711: Büyük dil modelleri](../cmp711/10b-buyuk-dil-modelleri.md)
- [CMP784 ders dizini](./index.md)
