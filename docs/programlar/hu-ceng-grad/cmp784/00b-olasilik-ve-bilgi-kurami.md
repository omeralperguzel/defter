# Olasılık ve bilgi kuramı

Bu sayfa *Deep Learning* kitabının 3. bölümünü aynı sırayla özetler. Sayfa numaraları (s.) kitabın çevrim içi sürümüne aittir. Devamı [Sayısal hesaplama](./00c-sayisal-hesaplama.md) sayfasındadır.

**Olasılık kuramı** (*probability theory*) belirsizlik altında akıl yürütmeyi, **bilgi kuramı** (*information theory*) bir dağılımdaki belirsizliğin miktarını ölçmeyi sağlar (s. 51).

## Neden olasılık? {#neden}

Belirsizliğin üç kaynağı vardır (s. 52–54):

1. Modellenen sistem kendiliğinden **rastgeledir**.
2. Sistem belirli olsa da **her şey gözlenemez**.
3. Model **eksiktir**, bazı bilgileri atar.

Olasılık iki türlü yorumlanır: **Sıklıkçı** (*frequentist*) yorum uzun vadeli oranı, **Bayesçi** (*Bayesian*) yorum inancın derecesini gösterir. Kurallar ikisinde aynıdır.

## Dağılımlar {#dagilimlar}

| | Kesikli | Sürekli |
| --- | --- | --- |
| Ad | Olasılık kütle fonksiyonu (PMF) | Olasılık yoğunluk fonksiyonu (PDF) |
| Koşul | $0\le P(x)\le1$ | $p(x)\ge0$, **1'den büyük olabilir** |
| Toplam | $\sum_xP(x)=1$ | $\int p(x)\,dx=1$ |

Yoğunluk olasılık değildir, olasılık yoğunluğun bir aralıktaki integralidir (s. 54–56).

**Temel kurallar** (s. 56–58):

$$
\underbrace{P(x)=\sum_yP(x,y)}_{\text{marjinal}},\qquad\underbrace{P(y\mid x)=\frac{P(x,y)}{P(x)}}_{\text{koşullu}},\qquad\underbrace{P(x_1,\dots,x_n)=\prod_iP(x_i\mid x_1,\dots,x_{i-1})}_{\text{zincir kuralı}}
$$

Zincir kuralı [özbağlanımlı modellerin](./09b-ozbaglanimli-modeller.md) temelidir.

**Bağımsızlık:** $P(x,y)=P(x)P(y)$. **Koşullu bağımsızlık:** $P(x,y\mid z)=P(x\mid z)P(y\mid z)$.

::: tip Örnek 1 — Soru
| | $y=0$ | $y=1$ |
| --- | --- | --- |
| $x=0$ | 0,3 | 0,1 |
| $x=1$ | 0,2 | 0,4 |

$P(x=1)$ ve $P(y=1\mid x=1)$ nedir? $x$ ile $y$ bağımsız mı?
:::

::: info Örnek 1 — Cevap
- $P(x=1)=0{,}2+0{,}4=\mathbf{0{,}6}$
- $P(y=1\mid x=1)=0{,}4/0{,}6\approx\mathbf{0{,}667}$
- $P(y=1)=0{,}5\ne0{,}667$. **Bağımsız değiller.**
:::

## Beklenen değer, varyans, kovaryans {#beklenen-deger}

$$
\mathbb E[f(x)]=\sum_xP(x)f(x),\quad\text{Var}(f)=\mathbb E\big[(f-\mathbb E[f])^2\big],\quad\text{Cov}(f,g)=\mathbb E\big[(f-\mathbb E f)(g-\mathbb E g)\big]
$$

Beklenen değer doğrusaldır: $\mathbb E[\alpha f+\beta g]=\alpha\mathbb E[f]+\beta\mathbb E[g]$ (s. 58–60).

Kovaryans yalnız **doğrusal** ilişkiyi ölçer. Bağımsızsa kovaryans 0'dır, tersi doğru değildir.

::: tip Alıştırma 1 — Soru
$x$, $[-1,1]$ aralığında düzgün dağılsın ve $y=x^2$ olsun. $\text{Cov}(x,y)$ kaçtır? Bağımsızlar mı?
:::

::: details Alıştırma 1 — Cevap
$\mathbb E[x]=0$ ve $\mathbb E[xy]=\mathbb E[x^3]=0$, yani kovaryans **0**. Ama $y$ bütünüyle $x$'e bağlıdır: **bağımsız değiller.**
:::

## Yaygın dağılımlar {#yaygin-dagilimlar}

| Dağılım | Formül | Nerede kullanılır? |
| --- | --- | --- |
| Bernoulli (s. 60) | $P(x)=\phi^x(1-\phi)^{1-x}$, varyans $\phi(1-\phi)$ | Sigmoid çıktı, ikili sınıf |
| Kategorik (*multinoulli*, s. 60) | $P(x=i)=p_i$ | Softmax çıktı |
| Gauss (s. 61) | $\sqrt{\frac1{2\pi\sigma^2}}\exp\!\big(-\frac{(x-\mu)^2}{2\sigma^2}\big)$ | Gürültü, ağırlık başlatma, [difüzyon](./11c-difuzyon-modelleri.md) |
| Üstel (s. 63) | $\lambda e^{-\lambda x}$, $x\ge0$ | 0'da sivri nokta |
| Laplace (s. 63) | $\frac1{2\gamma}\exp\!\big(-\frac{\lvert x-\mu\rvert}{\gamma}\big)$ | $L^1$ cezasının önsel dağılımı |
| Dirac (s. 63) | $\delta(x-\mu)$ | Bütün kütle tek noktada |
| Görgül (*empirical*, s. 64) | $\frac1m\sum_i\delta(x-x^{(i)})$ | Eğitim kümesinin kendisi |

**Gauss neden varsayılan seçimdir?** (s. 61–62)

- **Merkezi limit teoremi:** Çok sayıda bağımsız değişkenin toplamı yaklaşık Gauss'tur.
- Aynı varyanslı dağılımlar içinde **en çok belirsizlik** taşıyan, yani en az ön bilgi ekleyen odur.

Çok değişkenli Gauss: $\mathcal N(x;\mu,\Sigma)=\sqrt{\frac1{(2\pi)^n\det\Sigma}}\exp\!\big(-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\big)$. $\Sigma$ köşegense bileşenler bağımsızdır, birim matrisin katıysa dağılım **yönsüzdür** (*isotropic*).

**Karışım** (*mixture*) dağılımı, önce bir bileşen, sonra o bileşenden bir değer seçer: $P(x)=\sum_iP(c=i)P(x\mid c=i)$. $c$ gözlenmeyen bir **gizil değişkendir** (*latent variable*). Gauss karışımı, yeterli bileşenle her düzgün yoğunluğa yaklaşabilir (s. 64–65). [VAE](./11a-vae.md) bu fikri sürekli gizil değişkene taşır.

## Sık kullanılan fonksiyonlar {#fonksiyonlar}

$$
\sigma(x)=\frac1{1+e^{-x}},\qquad\zeta(x)=\log(1+e^x)
$$

Sigmoid Bernoulli'nin $\phi$'sini, **softplus** ($\zeta$) Gauss'un $\sigma$'sını üretmekte kullanılır. Softplus, $\max(0,x)$'in yumuşatılmış hâlidir. Özellikleri (s. 65–68):

| Özdeşlik | Neden işe yarar? |
| --- | --- |
| $\sigma'(x)=\sigma(x)(1-\sigma(x))$ | Türev, ileri geçişin sonucuyla hesaplanır |
| $1-\sigma(x)=\sigma(-x)$ | Negatif sınıf olasılığı |
| $\log\sigma(x)=-\zeta(-x)$ | Sayısal olarak kararlı kayıp |
| $\zeta'(x)=\sigma(x)$ | Softplus'ın eğimi sigmoiddir |
| $\zeta(x)-\zeta(-x)=x$ | $x=x^+-x^-$ özdeşliğinin yumuşak hâli |

## Bayes kuralı {#bayes}

$$
P(x\mid y)=\frac{P(x)\,P(y\mid x)}{P(y)},\qquad P(y)=\sum_xP(y\mid x)P(x)
$$

::: tip Örnek 2 — Soru
Bir hastalık nüfusun %1'inde var. Test hastaların %90'ını yakalıyor, sağlıklıların %5'inde yanlış alarm veriyor. Testi pozitif çıkanın hasta olma olasılığı nedir?
:::

::: info Örnek 2 — Cevap
$$
P(H\mid+)=\frac{0{,}01\cdot0{,}90}{0{,}01\cdot0{,}90+0{,}99\cdot0{,}05}=\frac{0{,}009}{0{,}0585}\approx\mathbf{0{,}154}
$$

Hastalık seyrek olduğu için yanlış alarmlar gerçek pozitiflerden fazladır.
:::

### Değişken dönüşümü {#degisken-donusumu}

Sürekli değişkende $y=g(x)$ tersinir ise yoğunluk, uzayın gerilmesiyle düzeltilir (s. 69–71):

$$
p_x(x)=p_y(g(x))\left\lvert\det\Big(\frac{\partial g(x)}{\partial x}\Big)\right\rvert
$$

::: tip Alıştırma 2 — Soru
$x\sim U(0,1)$ ve $y=x/2$. $p_y(y)=p_x(2y)$ yazmak neden yanlıştır? Doğrusu nedir?
:::

::: details Alıştırma 2 — Cevap
$p_x(2y)$, $[0,\frac12]$ aralığında 1'dir ve integrali $\frac12$ eder, yani dağılım değildir. Aralık yarıya indiği için yoğunluk iki katına çıkmalıdır: $p_y(y)=\mathbf2$, $y\in[0,\frac12]$.
:::

## Bilgi kuramı {#bilgi-kurami}

Seyrek olay daha çok bilgi taşır. **Öz bilgi** (*self-information*) $I(x)=-\log P(x)$ biçimindedir. Doğal logaritmada birim **nat**, 2 tabanında **bittir** (s. 71).

| Nicelik | Formül | Anlamı |
| --- | --- | --- |
| Entropi | $H(P)=-\mathbb E_{x\sim P}[\log P(x)]$ | $P$'deki ortalama belirsizlik |
| Çapraz entropi | $H(P,Q)=-\mathbb E_{x\sim P}[\log Q(x)]$ | $P$'yi $Q$'ya göre kodlamanın bedeli |
| KL ıraksaması | $D_{KL}(P\Vert Q)=\mathbb E_{x\sim P}\Big[\log\frac{P(x)}{Q(x)}\Big]$ | Yanlış kodun **fazladan** bedeli |

$$
H(P,Q)=H(P)+D_{KL}(P\Vert Q)
$$

$H(P)$ modele bağlı değildir. Bu yüzden **çapraz entropiyi $Q$'ya göre en küçültmek, KL'yi en küçültmekle aynıdır** (s. 72–73).

KL negatif olmaz ve yalnız $P=Q$ iken 0'dır. **Uzaklık değildir**, çünkü simetrik değildir:

- $D_{KL}(p\Vert q)$: $p$'nin yüksek olduğu her yerde $q$ da yüksek olmalıdır. $q$ bütün tepeleri **kapsar**, araları da doldurur.
- $D_{KL}(q\Vert p)$: $p$'nin düşük olduğu yerde $q$ da düşük olmalıdır. $q$ **tek tepeye** oturabilir.

![İki tepeli p dağılımına iki KL yönüyle uydurulan q](./gorseller/00-04-kl-yonleri.svg)

::: tip Örnek 3 — Soru
$P=(0{,}5;\,0{,}25;\,0{,}25)$ ve $Q=(\frac13;\,\frac13;\,\frac13)$. Bit cinsinden $H(P)$, $H(P,Q)$ ve iki yöndeki KL'yi bul.
:::

::: info Örnek 3 — Cevap
- $H(P)=0{,}5\cdot1+0{,}25\cdot2+0{,}25\cdot2=\mathbf{1{,}5}$ bit
- $H(P,Q)=\log_23\approx\mathbf{1{,}585}$ bit
- $D_{KL}(P\Vert Q)=1{,}585-1{,}5=\mathbf{0{,}085}$ bit
- $D_{KL}(Q\Vert P)=\frac13\log_2\frac{1/3}{0{,}5}+\frac23\log_2\frac{1/3}{0{,}25}\approx\mathbf{0{,}082}$ bit. Yönler eşit değil.
:::

::: tip Alıştırma 3 — Soru
Doğru sınıfın etiketi one-hot verilirse $H(P)$ kaçtır? Çapraz entropi kaybı neye iner?
:::

::: details Alıştırma 3 — Cevap
One-hot dağılımda belirsizlik yoktur: $H(P)=\mathbf0$. Kayıp, doğru sınıfın negatif log olasılığına iner: $-\log Q(y_{\text{doğru}})$. Bu durumda çapraz entropi ile KL eşittir.
:::

## Yapılandırılmış olasılık modelleri {#grafik-modeller}

Çok değişkenli bir dağılımı tek tabloda tutmak üstel sayıda parametre ister. **Çizgesel model** (*graphical model*), dağılımı az değişkenli çarpanlara böler (s. 73–77):

- **Yönlü:** $p(x)=\prod_ip\big(x_i\mid Pa(x_i)\big)$. Her çarpan, ebeveynlere koşullu bir dağılımdır.
- **Yönsüz:** $p(x)=\frac1Z\prod_i\phi_i(C_i)$. $\phi_i\ge0$ klik çarpanlarıdır. Olasılık olmadıkları için **normalleştirme sabiti** $Z$ gerekir.

Örnek: $a\to b\to c$ zincirinde $p(a,b,c)=p(a)p(b\mid a)p(c\mid b)$.

## Özet {#ozet}

- Marjinal toplamla, koşullu bölmeyle, birleşik zincir kuralıyla bulunur.
- Yoğunluk 1'i aşabilir. Değişken dönüşümünde determinant düzeltmesi gerekir.
- Kovaryansın 0 olması bağımsızlık demek değildir.
- Bayes kuralı, önsel ile olabilirliği birleştirip sonsalı verir.
- $H(P,Q)=H(P)+D_{KL}(P\Vert Q)$. Çapraz entropiyi küçültmek KL'yi küçültür.
- KL simetrik değildir. Yön seçimi, modelin kapsayıcı mı seçici mi olacağını belirler.

## Kaynaklar

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 3](https://www.deeplearningbook.org/contents/prob.html), s. 51–77. Alıştırma 2 kitabın 3.12'deki örneğinden uyarlanmıştır, diğerleri bu not için yazılmıştır.

## İlgili konular

- [Doğrusal cebir](./00a-dogrusal-cebir.md)
- [Olabilirlik ve Bayesçi öğrenme](./00e-olabilirlik-ve-bayesci-ogrenme.md)
- [CMP711: Naive Bayes](../cmp711/05-metin-siniflandirma-ve-naive-bayes.md)
- [CMP784 ders dizini](./index.md)
