# Olabilirlik ve Bayesçi öğrenme

Bu sayfa *Deep Learning* kitabının 5.5 ve 5.6 bölümlerini özetler. Sayfa numaraları (s.) kitabın çevrim içi sürümüne aittir. Devamı [Öğrenme algoritmaları ve derin öğrenmeye geçiş](./00f-ogrenme-algoritmalari-ve-derin-ogrenmeye-gecis.md) sayfasındadır.

Kayıp fonksiyonları nereden gelir? Çoğu tek bir ilkeden: Veriyi en olası kılan parametreleri seç.

## En büyük olabilirlik {#mle}

**En büyük olabilirlik kestirimi** (*maximum likelihood estimation*, MLE) (s. 129):

$$
\theta_{ML}=\arg\max_\theta\prod_{i=1}^mp_{\text{model}}(x^{(i)};\theta)=\arg\max_\theta\sum_{i=1}^m\log p_{\text{model}}(x^{(i)};\theta)
$$

Logaritma iki nedenle alınır: Çarpım alttan taşmaya açıktır ve toplamın türevi kolaydır. Logaritma artan olduğu için en iyi $\theta$ değişmez.

::: tip Örnek 1 — Soru
10 atışta 7 tura geldi. Bernoulli modelinde $\theta$'nın MLE'sini türet.
:::

::: info Örnek 1 — Cevap
$\ell(\theta)=7\log\theta+3\log(1-\theta)$. Türev $\frac7\theta-\frac3{1-\theta}=0$, buradan $7(1-\theta)=3\theta$ ve $\theta=\mathbf{0{,}7}$. MLE, gözlenen orandır.
:::

### KL ve çapraz entropiyle ilişkisi {#mle-kl}

Toplam $m$'ye bölünürse eğitim verisinin görgül dağılımına göre beklenen değer olur (s. 130):

$$
D_{KL}(\hat p_{\text{veri}}\Vert p_{\text{model}})=\mathbb E_{\hat p_{\text{veri}}}[\log\hat p_{\text{veri}}(x)]-\mathbb E_{\hat p_{\text{veri}}}[\log p_{\text{model}}(x)]
$$

İlk terim modele bağlı değildir. Bu yüzden üç hedef **aynı** $\theta$'yı verir:

1. Log olabilirliği en büyütmek
2. Negatif log olabilirliği, yani [çapraz entropiyi](./00b-olasilik-ve-bilgi-kurami.md#bilgi-kurami) en küçültmek
3. Veri ile model arasındaki KL ıraksamasını en küçültmek

"Çapraz entropi" yalnız softmax'e özgü değildir. Her negatif log olabilirlik bir çapraz entropidir.

### Koşullu olabilirlik ve MSE {#mse}

Denetimli öğrenmede $\sum_i\log p(y^{(i)}\mid x^{(i)};\theta)$ en büyütülür. $p(y\mid x)=\mathcal N(y;\hat y(x;w),\sigma^2)$ seçilir ve $\sigma$ sabit tutulursa (s. 131–132):

$$
\sum_i\log p(y^{(i)}\mid x^{(i)})=-m\log\sigma-\frac m2\log(2\pi)-\sum_i\frac{(\hat y^{(i)}-y^{(i)})^2}{2\sigma^2}
$$

İlk iki terim $w$'ye bağlı değildir. **MSE'yi en küçültmek, Gauss gürültüsü varsayan MLE'dir.**

| Çıktı dağılımı | Ortaya çıkan kayıp |
| --- | --- |
| Gauss, sabit varyans | Karesel hata |
| Laplace, sabit ölçek | Mutlak hata |
| Bernoulli | İkili çapraz entropi |
| Kategorik | Çok sınıflı çapraz entropi |

::: tip Alıştırma 1 — Soru
Veride birkaç çok büyük aykırı değer var. Karesel ve mutlak hatadan hangisi daha az etkilenir? Dağılım varsayımıyla açıkla.
:::

::: details Alıştırma 1 — Cevap
**Mutlak hata.** Gauss'un kuyruğu çok hızlı söner, aykırı değere neredeyse sıfır olasılık verir. Kayıp karesel büyür ve model oraya çekilir. Laplace'ın kuyruğu daha kalındır, ceza doğrusal büyür.
:::

### MLE'nin özellikleri {#mle-ozellikleri}

- **Tutarlıdır**, eğer gerçek dağılım model ailesindeyse ve tek bir $\theta$'ya karşılık geliyorsa (s. 132–133).
- **İstatistiksel olarak verimlidir:** Örnek sayısı büyüdükçe hiçbir tutarlı kestiricinin MSE'si daha düşük olmaz (Cramér-Rao alt sınırı).
- Veri azsa aşırı uyabilir. O zaman düzenlileştirme eklenir.

## Bayesçi istatistik {#bayesci}

MLE tek bir $\theta$ seçer. **Bayesçi** yaklaşımda $\theta$ rastgele değişkendir, belirsizliği dağılım olarak taşınır (s. 133–136):

$$
p(\theta\mid X)=\frac{p(X\mid\theta)\,p(\theta)}{p(X)},\qquad p(x_{\text{yeni}}\mid X)=\int p(x_{\text{yeni}}\mid\theta)\,p(\theta\mid X)\,d\theta
$$

| | Sıklıkçı (MLE) | Bayesçi |
| --- | --- | --- |
| $\theta$ | Sabit, bilinmeyen | Rastgele değişken |
| Veri | Rastgele | Gözlenmiş, sabit |
| Tahmin | Tek $\hat\theta$ ile | **Bütün** $\theta$'ların sonsalla ağırlıklı ortalaması |
| Belirsizlik | Kestiricinin varyansı | Sonsal dağılım |
| Az veride | Aşırı uyum riski yüksek | Genelde daha iyi |
| Bedel | Düşük | Büyük veride integral pahalı |

**Önsel** (*prior*), veriden önceki inançtır. Yöntemin eleştirilen yanı da öznel olabilmesidir.

**Bayesçi doğrusal regresyon:** Önsel $\mathcal N(0,\frac1\alpha I)$ ve birim gürültü varyansı için sonsal yine Gauss'tur ve ortalaması $(X^\top X+\alpha I)^{-1}X^\top y$'dir. Bu, **ağırlık sönümlü** çözümün kendisidir. Bayesçi yöntem buna ek olarak bir kovaryans matrisi de verir (s. 134–136).

## MAP kestirimi {#map}

İntegral zorsa sonsalın **tepe noktası** alınır: **en büyük sonsal kestirimi** (*maximum a posteriori*, MAP) (s. 136–137):

$$
\theta_{MAP}=\arg\max_\theta\big[\log p(x\mid\theta)+\log p(\theta)\big]
$$

Önselin logaritması, kayba eklenen **düzenlileştirme terimidir**:

- Gauss önseli → $L^2$ cezası (ağırlık sönümü)
- Laplace önseli → $L^1$ cezası (seyreklik)

Her ceza bir önsele karşılık gelmez. Veriye bağlı cezalar gibi bazı terimler, geçerli bir dağılımın logaritması değildir.

::: tip Örnek 2 — Soru
Para 3 kez atıldı, 3 tura geldi. (a) MLE, (b) $\text{Beta}(2,2)$ önseliyle MAP, (c) düzgün önselle Bayesçi tahminin sonraki atış için tura olasılığını bul.
:::

::: info Örnek 2 — Cevap
$\text{Beta}(a,b)$ önseli ve 3 tura, 0 yazı ile sonsal $\text{Beta}(a+3,b)$'dir.

- (a) $\theta_{ML}=3/3=\mathbf1$. "Yazı hiç gelmez" der.
- (b) Sonsal $\text{Beta}(5,2)$, tepesi $\frac{5-1}{5+2-2}=\mathbf{0{,}8}$.
- (c) Düzgün önsel $\text{Beta}(1,1)$, sonsal $\text{Beta}(4,1)$, ortalaması $\frac45=\mathbf{0{,}8}$.

(b) ve (c) burada rastlantıyla eşittir: biri tepe noktası, öbürü ortalamadır.

![Az veride olabilirlik, önsel ve sonsal eğrileri](./gorseller/00-07-beta-sonsal.svg)
:::

::: tip Alıştırma 2 — Soru
Veri sayısı sonsuza giderken MLE, MAP ve Bayesçi tahmin arasındaki fark ne olur? Neden?
:::

::: details Alıştırma 2 — Cevap
**Kaybolur.** Log olabilirlik $m$ ile büyür, log önsel sabit kalır. Sonsal tek bir nokta çevresinde daralır. Önselin o noktaya sıfır olasılık vermemesi gerekir.
:::

## Özet {#ozet}

- MLE, veriyi en olası kılan $\theta$'dır. KL'yi ve çapraz entropiyi en küçültmekle aynıdır.
- Kaybı, çıktı için seçilen dağılım belirler: Gauss → MSE, kategorik → çapraz entropi.
- Bayesçi tahmin bütün parametrelerin ortalamasını alır, az veride daha temkinlidir.
- MAP = MLE + log önsel. Gauss önseli $L^2$, Laplace önseli $L^1$ cezasını verir.

## Kaynaklar

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 5](https://www.deeplearningbook.org/contents/ml.html), s. 129–137. MSE ve Bayesçi doğrusal regresyon kitabın örneklerinden özetlenmiştir. Laplace satırı ile sayısal örnekler ve alıştırmalar bu not için yazılmıştır.

## İlgili konular

- [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md)
- [Regresyon, genelleme ve MLE](./02b-regresyon-genelleme-ve-mle.md)
- [CMP711: Lojistik regresyon](../cmp711/06-lojistik-regresyon.md)
- [CMP784 ders dizini](./index.md)
