# GAN temelleri

Bu sayfa `lec10-generative-models-part2.pdf` sunumunun 4–57. sayfalarını aynı sırayla anlatır. Devamı [GAN uygulamaları](./10b-gan-uygulamalari.md) sayfasındadır.

## Olabilirliksiz üretici modeller {#olabilirliksiz}

Üretici modelde iki özellik aranır: kolay **örnekleme** ve kolay **olabilirlik** hesabı (s. 5–8). Özbağlanımlı model ikisini de verir ama örneklemesi yavaştır ve gizil kodu yoktur. **GAN** (*generative adversarial network*, Goodfellow ve diğerleri 2014) olabilirlikten vazgeçer; kod vardır, örnekleme **tek geçiştir**, Markov zinciri gerekmez (s. 12).

## Üretici çekişmeli ağlar (GAN) {#oyun}

İki ağ yarışır (s. 13–17):

- **Üretici** $G_\theta$: gürültü $z$'den sahte örnek üretir. Benzetme: kalpazan.
- **Ayırıcı** $D_\omega$: örneğin gerçek olma olasılığını verir. Benzetme: sanat eleştirmeni.

$$
\min_\theta\max_\omega\;\mathbb E_{x\sim p_\text{veri}}[\log D_\omega(x)]+\mathbb E_{z\sim p_z}[\log(1-D_\omega(G_\theta(z)))]
$$

![GAN: üretici ve ayırıcı](./gorseller/10-01-gan.svg)

### Eğitim yöntemi: minimax oyunu {#egitim}

Her adımda iki mini yığın kullanılır: gerçek ve üretilmiş (s. 16–22).

1. **Ayırıcıyı güncelle:** ikili sınıflandırma kaybı.
   $J^{(D)}=-\frac12\mathbb E_x\log D(x)-\frac12\mathbb E_z\log(1-D(G(z)))$
2. **Üreticiyi güncelle:** Gradyan ayırıcının **içinden** geçer, ama ayırıcının ağırlıkları değiştirilmez.

**Doymayan kayıp** (*non-saturating loss*): Uygulamada üretici $\log(1-D(G(z)))$'yi küçültmek yerine $\log D(G(z))$'yi büyütür:

$$
J^{(G)}=-\tfrac12\mathbb E_z\log D(G(z))
$$

::: tip Alıştırma 1 — Soru
Eğitimin başında $D(G(z))=0{,}01$. İki üretici kaybının $D$'ye göre türevini karşılaştır. Sonuç ne söyler?
:::

::: details Alıştırma 1 — Cevap
- $\log(1-D)$: türev $-\frac1{1-D}=-\mathbf{1{,}01}$.
- $-\log D$: türev $-\frac1D=-\mathbf{100}$.

Üretici kötüyken ayırıcı çok emindir. Özgün kayıp tam o anda en zayıf sinyali verir. Sigmoidin girdisi $a$'ya göre bakılırsa özgün kaybın türevi $-D=-0{,}01$ (**doymuş**), ötekininki $-(1-D)=-0{,}99$'dur. İki kaybın durağan noktası aynıdır, gradyanları farklıdır.
:::

### Denge {#denge}

$G$ sabitken en iyi ayırıcı:

$$
D^*(x)=\frac{p_\text{veri}(x)}{p_\text{veri}(x)+p_g(x)}
$$

Bu, hedefe konunca

$$
V(G,D^*)=-\log4+2\,\text{JS}(p_\text{veri}\,\Vert\,p_g)
$$

çıkar. Yani üretici **Jensen–Shannon ıraksamasını** küçültür. En küçük değer $p_g=p_\text{veri}$ iken alınır; o zaman $D^*=\frac12$ olur (s. 17).

**Yakınsar mı?** (s. 18) Güvencesi yoktur. Kanıt, ayırıcının her adımda en iyi olduğunu ve dağılımların doğrudan değiştirildiğini varsayar. Uygulamada iki ağ dönüşümlü SGD ile eğitilir, dengede durmak yerine salınabilir.

::: tip Alıştırma 2 — Soru
$D^*$ formülünü türet.
:::

::: details Alıştırma 2 — Cevap
$V=\int p_\text{veri}(x)\log D(x)+p_g(x)\log(1-D(x))\,dx$. Her $x$ için $a\log D+b\log(1-D)$ en büyük yapılır:

$$
\frac aD-\frac b{1-D}=0\;\Rightarrow\;D=\frac a{a+b}
$$

İkinci türev negatiftir, nokta en büyüktür.
:::

## DCGAN {#dcgan}

Radford ve diğerleri (2015) kararlı eğitim için tarif verdi (s. 24–29):

- Tam bağlı gizli katman yok, adımlı ve devrik evrişim var.
- İkisinde de yığın normalleştirme.
- Ayırıcıda Leaky ReLU.
- Adam, öğrenme oranı 0,0002, $\beta_1=0{,}5$.

**Gizil uzay anlamlıdır:** İki $z$ arasında yürüyünce görüntü yumuşakça değişir; bu, ezberin değil genellemenin işaretidir. Vektör aritmetiği de çalışır: gözlüklü erkek − gözlüksüz erkek + gözlüksüz kadın ≈ gözlüklü kadın.

## Mod çökmesi {#mod-cokmesi}

**Mod çökmesi** (*mode collapse*, s. 32): Üretici verinin çeşitliliğini bırakıp ayırıcıyı en iyi kandıran birkaç örneğe yığılır.

Neden? $\min_G\max_D V\ne\max_D\min_G V$. $D$ içteki döngüde en iyiye ulaşırsa doğru dağılıma yakınsanır. $G$ içteyse bütün kütleyi **en olası tek noktaya** koymak ona yeter; $D$ orayı öğrenince $G$ başka noktaya kaçar.

| Çözüm (s. 33–35) | Fikir |
| --- | --- |
| Açılmış GAN (*unrolled*) | $G$, ayırıcının sonraki $k$ güncellemesini hesaba katar |
| VEEGAN | Veriyi gürültüye geri çeviren kurucu ağ ekler |
| Mini yığın ayırma | $D$ örneği yığındaki ötekilerle karşılaştırır, çeşitliliği görür |
| PacGAN | $D$'ye birden çok örneği birlikte verir |

## GAN'ları değerlendirmek {#degerlendirme}

Olabilirlik hesaplanamaz, zaten görüntü kalitesinin de zayıf göstergesidir (s. 36).

**Inception Score** (IS): $\text{IS}=\exp\big(\mathbb E_x\,\text{KL}(p(y\mid x)\Vert p(y))\big)$. Her görüntü net bir sınıfa girmeli (kalite), sınıflar çeşitli olmalı. **Yüksek iyidir.** Gerçek veriye hiç bakmaz.

**FID** (*Fréchet Inception Distance*): Gerçek ve üretilmiş görüntülerin Inception öznitelikleri birer Gauss sayılır:

$$
\text{FID}=\lVert m-m_w\rVert_2^2+\operatorname{Tr}\big(C+C_w-2(CC_w)^{1/2}\big)
$$

**Düşük iyidir.** Çeşitlilik azalınca $C$ küçülür ve FID kötüleşir, bu yüzden mod çökmesini de yakalar. Üçüncü ölçü **MMD**'dir (çekirdekle dağılım karşılaştırma).

::: tip Alıştırma 3 — Soru
Tek boyutlu öznitelik. Gerçek: $\mathcal N(0,1)$. Üretilen: $\mathcal N(1,4)$ (varyans 4). FID kaçtır? IS'nin kaçıracağı bir hata örneği ver.
:::

::: details Alıştırma 3 — Cevap
$(1-0)^2+1+4-2\sqrt{1\cdot4}=1+5-4=\mathbf2$.

Üretici her sınıftan **yalnızca bir** kusursuz görüntü üretirse IS çok yüksek olur. FID ise sınıf içi çeşitliliğin yokluğunu kovaryanstan görür.
:::

## GAN çeşitleri {#turler}

| Tür | Fikir |
| --- | --- |
| **Koşullu GAN** (s. 39) | $y$, hem $G$'ye hem $D$'ye verilir: $D(x\mid y)$, $G(z\mid y)$ |
| **AC-GAN** (s. 40) | $D$ ayrıca sınıfı tahmin eder. $L_S$ kaynak, $L_C$ sınıf log olabilirliği: $D$, $L_S+L_C$'yi; $G$, $L_C-L_S$'yi büyütür |
| **BiGAN** (s. 42) | $x\to z$ kodlayıcısı da öğrenilir; $D$ çiftlere bakar: $(x,E(x))$ mi, $(G(z),z)$ mi? |
| **LSGAN** (s. 47) | Kareli kayıp; karar sınırının doğru yanında ama **uzaktaki** sahteleri de çeker, gradyan doymaz |
| **BEGAN** (s. 49) | $D$ bir otokodlayıcıdır, yeniden kurma kayıplarının dağılımları eşleştirilir |

### Wasserstein GAN {#wgan}

**Sorun:** Gerçek ve sahte dağılımlar hiç örtüşmüyorsa JS $=\log2$ **sabittir**, gradyan yoktur. **WGAN** (s. 44–45) *Earth-Mover* uzaklığını kullanır: bir dağılımı ötekine taşımanın en az maliyeti. Örtüşme olmasa da uzaklıkla birlikte değişir.

$$
\min_\theta\max_{\omega:\,\lVert D_\omega\rVert_L\le1}\;\mathbb E_{x\sim p_\text{veri}}[D_\omega(x)]-\mathbb E_{z}[D_\omega(G_\theta(z))]
$$

$D$ artık olasılık değil **puan** verir (*critic*), sonunda sigmoid ve kayıpta log yoktur. $D$'nin **1-Lipschitz** olması gerekir:

- WGAN: ağırlıklar $[-c,c]$'ye kırpılır. Kabadır, kapasiteyi düşürür.
- **WGAN-GP** (s. 46): Gradyan cezası eklenir.

$$
L=\mathbb E_{\tilde x}[D(\tilde x)]-\mathbb E_x[D(x)]+\lambda\,\mathbb E_{\hat x}\big[(\lVert\nabla_{\hat x}D(\hat x)\rVert_2-1)^2\big]
$$

$\hat x$, gerçek ile sahte arasında rastgele bir noktadır. Kayıp değeri görüntü kalitesiyle ilintilidir; özgün GAN kaybı değildir.

::: tip Alıştırma 4 — Soru
Gerçek veri 0'da, üretilen veri $\theta$'da tek noktaya yığılmış. JS ve Wasserstein uzaklıklarını $\theta$'nın fonksiyonu olarak yaz. Hangisi gradyan verir?
:::

::: details Alıştırma 4 — Cevap
- JS: $\theta\ne0$ iken $\log2$, $\theta=0$ iken 0. Türev her yerde **0** (sıfırda süreksiz).
- $W=\lvert\theta\rvert$. Türev $\operatorname{sign}(\theta)$, üreticiyi hep doğru yöne iter.
:::

### Büyük çözünürlük {#buyuk-cozunurluk}

- **Aşamalı GAN** (*Progressive GAN*, s. 51–53): $4\times4$'ten başlanır, iki ağa adım adım yeni çözünürlük katmanı eklenir. Önce genel yapı, sonra ayrıntı öğrenilir.
- **BigGAN** (s. 54–55): Öncekilere göre 2–4 kat parametre, 8 kat yığın. **Kesme** (*truncation*): $z$ Gauss'un kuyruğundan alınmaz; kalite artar, çeşitlilik azalır. Dikgen düzenlileştirme: $\beta\lVert W^\top W\odot(\mathbf1-I)\rVert_F^2$.
- **StyleGAN** (s. 56–57): $z$ önce bir MLP ile $w\in\mathcal W$'ye çevrilir. Üretici **sabit** bir tensörden başlar; $w$ her katmana **AdaIN** ile stil olarak, gürültü de ayrıntı için girer. Kaba katmanlar duruş ve biçimi, ince katmanlar renk ve dokuyu belirler; üst düzey öznitelik ile rastgele ayrıntı gözetimsiz ayrılır.

$$
\text{AdaIN}(x_i,y)=y_{s,i}\frac{x_i-\mu(x_i)}{\sigma(x_i)}+y_{b,i}
$$

## Özet {#ozet}

- GAN: $\min_G\max_D$; $D^*=\frac{p_\text{veri}}{p_\text{veri}+p_g}$, dengede $\frac12$; JS küçültülür.
- Üretici doymayan $-\log D(G(z))$ ile eğitilir.
- Mod çökmesi: çeşitliliğin yitirilmesi. Yakınsama güvencesi yok.
- IS yüksek, FID düşük iyidir.
- WGAN örtüşmeyen dağılımlarda da gradyan verir; 1-Lipschitz ister (kırpma veya gradyan cezası).
- StyleGAN: $z\to w$, AdaIN, katman katman stil.

## Kaynaklar

- `lec10-generative-models-part2.pdf`, s. 4–57. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır. AdaIN formülü StyleGAN makalesindendir.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 20.10.4](https://www.deeplearningbook.org/contents/generative_models.html).
- Ian Goodfellow ve diğerleri, [*Generative Adversarial Networks*](https://arxiv.org/abs/1406.2661), 2014.
- Martin Arjovsky ve diğerleri, [*Wasserstein GAN*](https://arxiv.org/abs/1701.07875), 2017. Ishaan Gulrajani ve diğerleri, [*Improved Training of Wasserstein GANs*](https://arxiv.org/abs/1704.00028), 2017.
- Tero Karras ve diğerleri, [*A Style-Based Generator Architecture*](https://arxiv.org/abs/1812.04948), 2019.

## İlgili konular

- [GAN uygulamaları](./10b-gan-uygulamalari.md)
- [VAE](./11a-vae.md)
- [Olasılık ve bilgi kuramı](./00b-olasilik-ve-bilgi-kurami.md)
- [CMP784 ders dizini](./index.md)
