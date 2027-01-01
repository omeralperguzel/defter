# Regresyon, genelleme ve MLE

Bu sayfa `lec2-ml-overview.pdf` sunumunun 116–172. sayfalarını aynı sırayla anlatır. Öncesi [Öğrenme ve doğrusal sınıflandırma](./02a-ogrenme-ve-dogrusal-siniflandirma.md) sayfasındadır.

## Doğrusal regresyon {#dogrusal-regresyon}

Regresyonda çıktı gerçel sayıdır. Örneğin aracın 8 özelliğinden yakıt verimliliği tahmin edilir (s. 117). Model ve kayıp (s. 118–119):

$$
f(x;w)=w_0+w_1x_1+\dots+w_dx_d,\qquad J_n(w)=\frac1n\sum_{i=1}^n(y_i-f(x_i;w))^2
$$

### Kapalı çözüm {#kapali-cozum}

Tek boyutta türevler sıfırlanır (s. 120–125):

$$
\frac{\partial J_n}{\partial w_1}=-\frac2n\sum_i(y_i-w_0-w_1x_i)\,x_i=0,\qquad\frac{\partial J_n}{\partial w_0}=-\frac2n\sum_i(y_i-w_0-w_1x_i)=0
$$

Yani artık $\epsilon_i=y_i-f(x_i)$'nin toplamı 0'dır ve artık, girdilerle **ilintisizdir**. Matris biçiminde, $X$'in ilk sütunu 1 iken (s. 126–129):

$$
\hat w=(X^\top X)^{-1}X^\top y
$$

Çözüm $y$'ye göre doğrusaldır.

::: tip Örnek 1 — Soru
Noktalar $(0;1)$, $(1;3)$, $(2;4)$. En küçük kareler doğrusunu bul, artıkların iki koşulu sağladığını göster.
:::

::: info Örnek 1 — Cevap
$\bar x=1$, $\bar y=\frac83$. $w_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\frac{3}{2}=\mathbf{1{,}5}$ ve $w_0=\bar y-w_1\bar x\approx\mathbf{1{,}167}$.

Artıklar: $-0{,}167$; $0{,}333$; $-0{,}167$. Toplam 0 ve $\sum\epsilon_ix_i=0{,}333-0{,}333=0$.
:::

### Gradyan inişi {#gradyan-inisi}

Kapalı çözüm her modelde yoktur. Genel yol (s. 130):

$$
\Delta=-\frac1T\sum_t\nabla_\theta\,l\big(f(x^{(t)};\theta),y^{(t)}\big)-\lambda\nabla_\theta\Omega(\theta),\qquad\theta\leftarrow\theta+\alpha\Delta
$$

$\alpha$ öğrenme oranı, $\Omega$ düzenlileştirme terimidir.

- **Büyük oran:** hızlı, ama salınım ve büyük artık hata.
- **Küçük oran:** yavaş, ama küçük artık hata (s. 133).
- **Yığın** güncellemesi bütün örneklerin ortalamasını, **stokastik** güncelleme tek örneğin gradyanını kullanır (s. 135).

Dışbükey olmayan kayıpta başlangıca göre yerel veya genel en küçük bulunur (s. 134).

## Hata türleri {#hata-bilesenleri}

$w^*$ sonsuz veriyle bulunan en iyi doğrusal parametre, $\hat w$ eldeki veriden bulunan olsun (s. 136–138):

$$
\underbrace{\mathbb E(y-\hat w_0-\hat w_1x)^2}_{\text{toplam beklenen hata}}=\underbrace{\mathbb E(y-w_0^*-w_1^*x)^2}_{\text{yapısal hata}}+\underbrace{\mathbb E(w_0^*+w_1^*x-\hat w_0-\hat w_1x)^2}_{\text{yaklaşıklama hatası}}
$$

| | Yapısal hata (*structural*) | Yaklaşıklama hatası (*approximation*) |
| --- | --- | --- |
| Nedeni | Fonksiyon sınıfı dar | Eğitim verisi az |
| Ne azaltır? | Daha büyük kapasite | Daha çok veri |

Çapraz terim, $w^*$'ın artığı girdilerle ilintisiz olduğu için düşer.

### Yanlılık–varyans dengesi {#yanlilik-varyans}

**Yanlılık-varyans dengesi** aynı düşüncenin başka bir bölüşümüdür (s. 139, 150): **Varyans**, eğitim kümesi değişince modelin ne kadar değiştiği; **yanlılık**, ortalama modelin doğruya uzaklığıdır. Formülü ve örneği [kestiriciler](./00d-ogrenme-kapasite-ve-kestirim.md#yanlilik-varyans) bölümündedir.

::: tip Alıştırma 1 — Soru
Eğitim verisini 10 katına çıkardın, test hatası neredeyse hiç düşmedi. Hangi hata baskındır, ne yapmalısın?
:::

::: details Alıştırma 1 — Cevap
Veri arttıkça yaklaşıklama hatası sıfıra gider. Düşüş yoksa **yapısal hata** (yüksek yanlılık) veya indirgenemeyen gürültü baskındır. Daha çok veri yerine **daha zengin model** ya da daha iyi özellik denenir.
:::

**Parametrik** modelin kapasitesi sabittir (doğrusal sınıflandırıcı, sabit boyutlu ağ). **Parametrik olmayan** modelinki veriyle artar (k-NN) (s. 140).

## Doğrusal regresyonun ötesi {#dogrusalin-otesi}

**Polinom regresyonu** (s. 143):

$$
f(x;w)=w_0+w_1x+w_2x^2+\dots+w_mx^m
$$

Girdiye göre doğrusal değildir, ama **parametrelere göre doğrusaldır**. Aynı kapalı çözüm geçerlidir; $X$'in satırları $[1,x_i,\dots,x_i^m]$ olur.

## Eksik uyum ve aşırı uyum {#uyum}

| | Eksik uyum (s. 146) | Aşırı uyum (s. 147) |
| --- | --- | --- |
| Eğitim hatası | Yüksek | Düşük |
| Test hatası | Yüksek | Yüksek |
| Neden | Model zayıf, eniyileme takıldı | Veriye göre kapasite çok büyük |

Kapasite artınca eğitim hatası düşer, ama eğitim-test farkı büyür. Farktaki artış, eğitim hatasındaki düşüşü geçince aşırı uyum başlar (s. 149).

**Derin ağlar bu tabloyu zorlar.** Parametreleri bütün veriyi ezberlemeye yeter, yine de genelleyen kurallar öğrenirler. Kapasite, eğitim hatasını sıfırlayan noktayı aştıktan sonra test hatası yeniden düşebilir. Buna **çift iniş** (*double descent*) denir (s. 151).

![Klasik U eğrisi ve çift iniş](./gorseller/02-01-cift-inis.svg)

## Aşırı uyumdan kaçınmak: çapraz doğrulama {#capraz-dogrulama}

**Birini dışarıda bırakma** (*leave-one-out*), her örneği sırayla test örneği yapar (s. 153):

$$
CV=\frac1n\sum_{i=1}^n\big(y_i-f(x_i;\hat w^{-i})\big)^2
$$

$\hat w^{-i}$, $i$. örnek olmadan bulunan parametrelerdir. Sunumdaki örnek (s. 154):

| Derece | 1 | 3 | 5 | 7 |
| --- | --- | --- | --- | --- |
| CV | **0,6** | 1,5 | 6,0 | 15,6 |

Derece arttıkça eğri noktalara yaklaşır, ama CV büyür. **1. derece** seçilir.

::: tip Örnek 2 — Soru
Noktalar $(0;0)$, $(1;1)$, $(2;3)$. Sabit model $f(x)=w_0$ için birini dışarıda bırakma hatasını hesapla.
:::

::: info Örnek 2 — Cevap
Sabit modelin en küçük kareler çözümü ortalamadır.

| Dışarıda kalan | Kalanların ortalaması | Karesel hata |
| --- | --- | --- |
| 0 | 2 | 4 |
| 1 | 1,5 | 0,25 |
| 3 | 0,5 | 6,25 |

$CV=\frac{10{,}5}3=\mathbf{3{,}5}$. Aynı modelin eğitim MSE'si yaklaşık 1,56'dır, yani eğitim hatası fazla iyimserdir.
:::

## Toplamsal modeller {#toplamsal}

Polinom regresyonunun genel hâli **toplamsal modeldir** (*additive model*) (s. 155–158):

$$
f(x;w)=w_0+\sum_{j=1}^mw_j\phi_j(x)
$$

$\phi_j$ **taban fonksiyonudur**: $x^j$, "belgede $j$. sözcük geçiyor mu" gibi. Sinir ağlarının farkı, **taban fonksiyonlarının kendilerinin de öğrenilmesidir**.

## Ne zaman ne yapmalı? {#ng-recetesi}

Andrew Ng'nin yol haritası (s. 159) sırayla sorar:

| Hangi hata yüksek? | Sorun | Denenecekler |
| --- | --- | --- |
| Eğitim | Yanlılık | Daha büyük model, daha uzun eğitim, başka mimari |
| Eğitim-geliştirme (eğitimle aynı dağılım) | Varyans | Daha çok veri, düzenlileştirme |
| Geliştirme | Eğitim ile test verisi uyuşmuyor | Test verisine benzer veri |
| Test | Geliştirme kümesine aşırı uyum | Daha çok geliştirme verisi |

## Regresyona istatistiksel bakış {#istatistiksel-bakis}

Modelin yakalayamadığı her şey **gürültü** sayılır (s. 161–163):

$$
y=f(x;w)+\epsilon,\quad\epsilon\sim\mathcal N(0,\sigma^2)\quad\Rightarrow\quad p(y\mid x,w,\sigma^2)=\frac1{\sqrt{2\pi\sigma^2}}\exp\Big(-\frac{(y-f(x;w))^2}{2\sigma^2}\Big)
$$

$f(x;w)$, $y$'nin $x$ verildiğindeki **koşullu beklenen değerini** modeller. Artık yalnız ortalama değil, belirsizlik de modellenir.

### En büyük olabilirlik {#mle}

Gözlenen çıktıları en olası kılan parametreler aranır (s. 164–166):

$$
\hat w=\arg\max_w\prod_iP(y_i\mid x_i,w,\sigma^2)=\arg\min_w\sum_i-\log P(y_i\mid x_i,w,\sigma^2)
$$

Negatif log olasılık olarak tanımlanan kayba **log kaybı** (*log-loss*) denir. Gauss gürültüsünde bu, [karesel kayba iner](./00e-olabilirlik-ve-bayesci-ogrenme.md#mse).

Aynı ölçüt gürültü varyansını da verir (s. 167–168):

$$
\hat\sigma^2=\frac1n\sum_i(y_i-f(x_i;\hat w))^2
$$

Yani **ortalama karesel tahmin hatası**.

::: tip Alıştırma 2 — Soru
Örnek 1'deki doğru için $\hat\sigma^2$'yi bul. Bu kestirici yansız mıdır?
:::

::: details Alıştırma 2 — Cevap
$\hat\sigma^2=\frac{0{,}0278+0{,}1111+0{,}0278}3=\frac{0{,}1667}3\approx\mathbf{0{,}056}$.

**Yansız değildir**, gerçek varyansı küçük gösterir. İki parametre aynı veriden öğrenildiği için yansız kestirici $n$ yerine $n-2$'ye böler: $0{,}167$.
:::

### Kestirimin belirsizliği {#belirsizlik}

Veri gerçekten $y=Xw^*+e$, $e\sim\mathcal N(0,\sigma^2I)$ ile üretilmiş olsun. Yerine konunca (s. 170–172):

$$
\hat w=(X^\top X)^{-1}X^\top(Xw^*+e)=w^*+(X^\top X)^{-1}X^\top e
$$

Kestirim = doğru parametre + **yalnız gürültüden gelen** bir terim. Buradan iki sonuç çıkar:

- $\mathbb E[\hat w]=w^*$: Model sınıfı doğruysa MLE **yansızdır**.
- $\text{Cov}(\hat w)=\sigma^2(X^\top X)^{-1}$: Girdiler yayıldıkça $X^\top X$ büyür, belirsizlik azalır.

Kovaryans formülü slaytta yazmaz, üstteki eşitlikten $\text{Cov}(Ae)=\sigma^2AA^\top$ ile elde edilir.

::: tip Alıştırma 3 — Soru
Yanlılıksız $y=wx+e$ modeli için iki ölçüm yapabilirsin. $x\in\{1,1\}$ mi, $x\in\{3,3\}$ mü seçersin?
:::

::: details Alıştırma 3 — Cevap
$\text{Var}(\hat w)=\sigma^2/\sum x_i^2$. İlk seçimde $\sigma^2/2$, ikincide $\sigma^2/18$. **$\{3,3\}$**, belirsizliği 9 kat azaltır.
:::

## Özet {#ozet}

- Doğrusal regresyonun kapalı çözümü $(X^\top X)^{-1}X^\top y$'dir. Artıklar girdilerle ilintisizdir.
- Beklenen hata = yapısal hata + yaklaşıklama hatası. Birincisini kapasite, ikincisini veri azaltır.
- Polinom ve toplamsal modeller parametrelere göre doğrusaldır. Sinir ağı taban fonksiyonlarını da öğrenir.
- Çapraz doğrulama, model seçimini eğitim hatasının iyimserliğinden kurtarır.
- Gauss gürültüsü + MLE = en küçük kareler. $\hat w=w^*+(X^\top X)^{-1}X^\top e$.

## Kaynaklar

- `lec2-ml-overview.pdf`, s. 116–172. PDF bu depoda bulunmaz. CV tablosu sunumdan alınmıştır. Sayısal örnekler ve alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 5](https://www.deeplearningbook.org/contents/ml.html), s. 105–133.

## İlgili konular

- [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md)
- [Olabilirlik ve Bayesçi öğrenme](./00e-olabilirlik-ve-bayesci-ogrenme.md)
- [Algılayıcı ve çok katmanlı ağlar](./03a-algilayici-ve-mlp.md)
- [CMP784 ders dizini](./index.md)
