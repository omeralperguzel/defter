# Eniyileme

Bu sayfa `lec4-training-deep-nets.pdf` sunumunun 79–142. sayfalarını aynı sırayla anlatır. Öncesi [Düzenlileştirme](./04b-duzenlilestirme.md), devamı [Eğitimi izleme ve üst parametreler](./04d-egitimi-izleme-ve-ust-parametreler.md) sayfasındadır.

## Eniyileme ve kayıp yüzeyi {#kayip-yuzeyi}

**Gradyan** $\nabla L$, kaybın her ağırlığa göre kısmi türevlerinin vektörüdür. $\nabla L=0$ ise kayıp o noktada hiçbir yönde (birinci dereceden) değişmez (s. 82).

| Bölge | Ne olur? | Derin ağda önemi |
| --- | --- | --- |
| **Yerel en küçük** (s. 83–84) | Hangisine varılacağını başlangıç noktası (**çekim havzası**, *basin of attraction*) belirler | Uygulamacıların ortak görüşü: vardır ama çoğu yeterince iyidir |
| **Eyer noktası** (*saddle point*, s. 85–86) | Gradyan 0, bazı yönler yukarı, bazıları aşağı kıvrılır | Yüksek boyutta çok **daha yaygın** |
| **Plato** (s. 87–88) | Düz bölge, gradyan çok küçük | Doymuş veya ölü birimler yaratır |

::: tip Alıştırma 1 — Soru
Yüksek boyutta eyer noktaları neden yerel en küçüklerden çok daha yaygındır?
:::

::: details Alıştırma 1 — Cevap
Kritik noktanın en küçük olması için Hesse'nin **bütün** özdeğerleri pozitif olmalıdır. Kabaca her özdeğerin işareti yazı tura gibi belirlenseydi $n$ boyutta bu olasılık $2^{-n}$ olurdu. $n$ milyonlarca olduğunda neredeyse her kritik nokta eyerdir. (Özdeğerler gerçekte bağımsız değildir; bu yalnızca sezgidir.)
:::

## Yığın, stokastik ve mini yığın gradyan inişi {#gd-turleri}

| Yöntem | Gradyan | Artı | Eksi |
| --- | --- | --- | --- |
| Tam yığın (s. 90) | Bütün eğitim kümesi | Kararlı | Tek adım için bütün veri gezilir |
| SGD (s. 97) | Tek örnek | Çok ucuz adım | Gürültülü |
| Mini yığın (s. 98) | 32–512 gibi örnek | Adım maliyeti $N$'den bağımsız, gürültü azalır | Yığın boyutu da üst parametre |

### SGD'nin sorunları {#sgd-sorunlari}

Yüzey bir yönde dik, ötekinde sığsa düz yönde çok yavaş ilerler, dik yönde titrer (s. 109–111). Aşağıdaki yöntemler bunu çözmeye çalışır.

## Momentum {#momentum}

Gradyanlar bir **hızda** biriktirilir (s. 112–113):

$$
v_{t+1}=\rho v_t+\nabla f(x_t),\qquad x_{t+1}=x_t-\alpha v_{t+1}
$$

$\rho$ sürtünme gibidir, genellikle 0,9 veya 0,99'dur. Dik yönde işaret değiştiren gradyanlar birbirini götürür, düz yönde aynı yöndekiler birikir. Hedefi **aşabilir** ama toplamda çok daha hızlı varır (s. 114).

Gradyan sabitse hız $\frac{g}{1-\rho}$'ya yakınsar. $\rho=0{,}9$ iken adım **10 kat** büyür.

### Nesterov momentumu {#nesterov}

Gradyan bulunulan noktada değil, hızın **götüreceği noktada** hesaplanır (s. 116–118):

$$
v_{t+1}=\rho v_t-\alpha\nabla f(x_t+\rho v_t),\qquad x_{t+1}=x_t+v_{t+1}
$$

Aşma önceden görüldüğü için düzeltme daha erken gelir. $\tilde x_t=x_t+\rho v_t$ değişken değişimiyle güncelleme yine $\nabla f(\tilde x_t)$ cinsinden yazılır:

$$
\tilde x_{t+1}=\tilde x_t-\rho v_t+(1+\rho)v_{t+1}
$$

![Momentum ve Nesterov güncellemelerinin karşılaştırması](./gorseller/04-04-momentum.svg)

## Uyarlamalı öğrenme oranları {#uyarlamali}

Ortak fikir: **Her parametrenin kendi öğrenme oranı olsun.** Bütün işlemler eleman bazındadır, $g_t=\nabla f(x_t)$.

### AdaGrad {#adagrad}

Kareli gradyanlar toplanır (s. 120–122).

$$
G_t=G_{t-1}+g_t^2,\qquad x_{t+1}=x_t-\frac{\alpha}{\sqrt{G_t}+\epsilon}\,g_t
$$

Çok gradyan alan ağırlığın adımı küçülür, az alanınki görece büyür. **Sorun:** $G_t$ hiç azalmaz, adım gitgide küçülür ve öğrenme erken durur.

### RMSProp {#rmsprop}

Toplam yerine **sızdıran** ortalama kullanır, eskiler unutulur (s. 123).

$$
G_t=\beta G_{t-1}+(1-\beta)g_t^2
$$

### Adam {#adam}

Momentum ile RMSProp'un birleşimidir (s. 125–127).

$$
\begin{aligned}
m_t&=\beta_1m_{t-1}+(1-\beta_1)g_t, & v_t&=\beta_2v_{t-1}+(1-\beta_2)g_t^2\\
\hat m_t&=\frac{m_t}{1-\beta_1^t}, & \hat v_t&=\frac{v_t}{1-\beta_2^t}
\end{aligned}
\qquad
x_{t+1}=x_t-\alpha\frac{\hat m_t}{\sqrt{\hat v_t}+\epsilon}
$$

**Yanlılık düzeltmesi** (*bias correction*) neden gerekir? $m$ ve $v$ sıfırdan başlar, ilk adımlarda sıfıra doğru yanlıdır. Bölme bunu giderir, $t$ büyüdükçe etkisi kaybolur. İyi başlangıç: $\beta_1=0{,}9$, $\beta_2=0{,}999$, $\alpha=10^{-3}$ veya $5\cdot10^{-4}$.

### Eniyileme algoritmalarının karşılaştırması {#karsilastirma}

| Algoritma (s. 128) | 1. moment | 2. moment | Sızdıran | Yanlılık düzeltmesi |
| --- | --- | --- | --- | --- |
| SGD | – | – | – | – |
| Momentum, Nesterov | ✓ | – | – | – |
| AdaGrad | – | ✓ | – | – |
| RMSProp | – | ✓ | ✓ | – |
| Adam | ✓ | ✓ | ✓ | ✓ |

::: tip Alıştırma 2 — Soru
$f(x)=x^2$, $x_0=1$, $\alpha=0{,}1$. Momentum ($\rho=0{,}9$), AdaGrad ve Adam için ilk iki adımı hesapla.
:::

::: details Alıştırma 2 — Cevap
$g=2x$.

| Yöntem | 1. adım | 2. adım |
| --- | --- | --- |
| Momentum | $v=2$, $x=\mathbf{0{,}8}$ | $v=0{,}9\cdot2+1{,}6=3{,}4$, $x=\mathbf{0{,}46}$ |
| AdaGrad | $G=4$, $x=1-0{,}1\cdot\frac22=\mathbf{0{,}9}$ | $G=7{,}24$, $x=0{,}9-0{,}1\cdot\frac{1{,}8}{2{,}691}=\mathbf{0{,}833}$ |
| Adam | $\hat m=2$, $\hat v=4$, $x=\mathbf{0{,}9}$ | $\hat m=1{,}895$, $\hat v=3{,}620$, $x=0{,}9-0{,}1\cdot\frac{1{,}895}{1{,}903}=\mathbf{0{,}800}$ |

Adam'ın ilk adımı gradyanın büyüklüğünden bağımsız olarak $\approx\alpha$'dır.
:::

::: tip Alıştırma 3 — Soru
Yanlılık düzeltmesi olmasaydı Adam'ın ilk adımı kaç kat değişirdi?
:::

::: details Alıştırma 3 — Cevap
$m_1=0{,}1g$, $v_1=0{,}001g^2$. Adım $\alpha\frac{0{,}1}{\sqrt{0{,}001}}\approx\mathbf{3{,}16\,\alpha}$ olurdu. İkinci moment birinciden daha yavaş ısındığı için ilk adımlar **fazla büyük** çıkar.
:::

### Ağırlık sönümü ve AdamW {#adamw}

- **L2 düzenlileştirme:** $g_t=\nabla L+2\lambda w_t$; ceza eniyileyicinin **içinden** geçer.
- **Ağırlık sönümü:** Eniyileyicinin adımı hesaplanır, $2\lambda w_t$ **sonradan** eklenir (s. 129–133).

SGD ve momentumlu SGD'de eşdeğerdirler. Uyarlamalı yöntemlerde **değildirler**: L2 terimi de $\sqrt{\hat v}$'ye bölünür, büyük gradyanlı ağırlıklar daha **az** cezalandırılır. **AdamW** cezayı ayırır ve yeni problemlerde varsayılan seçim olması önerilir (s. 134–135).

## Öğrenme oranını azaltmak {#ogrenme-orani}

Bütün bu yöntemlerde öğrenme oranı üst parametredir ve zamanla azaltılır (s. 136):

| Yöntem | Formül |
| --- | --- |
| Basamaklı (*step*) | Birkaç devirde bir yarıya indir |
| Üstel | $\alpha=\alpha_0e^{-kt}$ |
| $1/t$ | $\alpha=\alpha_0/(1+kt)$ |

Başta büyük adım hız kazandırır, sonda küçük adım en küçüğün çevresinde zıplamayı bitirir.

## İkinci dereceden eniyileme {#ikinci-derece}

Birinci dereceden yöntem yüzeye doğru, ikinci dereceden yöntem **parabol** uydurur ve onun en küçüğüne gider (s. 138–140):

$$
J(\theta)\approx J(\theta_0)+(\theta-\theta_0)^\top\nabla J+\tfrac12(\theta-\theta_0)^\top H(\theta-\theta_0)
\;\Rightarrow\;
\theta^*=\theta_0-H^{-1}\nabla J(\theta_0)
$$

Artısı: öğrenme oranı yoktur. Eksisi (s. 141): $H$'nin $n^2$ elemanı vardır, tersini almak $O(n^3)$'tür. **BFGS** ters Hesse'yi birinci mertebe güncellemelerle yaklaşıklar, adımı $O(n^2)$'dir. **L-BFGS** ters Hesse'yi hiç saklamaz (s. 142).

::: tip Alıştırma 4 — Soru
10 milyon parametreli ağın Hesse matrisi 4 baytlık sayılarla ne kadar yer tutar?
:::

::: details Alıştırma 4 — Cevap
$(10^7)^2\cdot4=4\cdot10^{14}$ bayt, yani **400 TB**. Newton yöntemi bu yüzden derin ağlarda kullanılmaz. Ayrıca gradyan gürültülü olduğunda ve eyer noktalarında da güvenilir değildir.
:::

## Özet {#ozet}

- Yüksek boyutta asıl engel yerel en küçük değil, eyer ve platodur.
- Momentum titreşimi götürür, Nesterov ileriye bakar.
- AdaGrad erken durur, RMSProp unutur, Adam = momentum + RMSProp + yanlılık düzeltmesi.
- L2 ile ağırlık sönümü yalnızca SGD ailesinde aynıdır. Varsayılan: AdamW.
- İkinci dereceden yöntemler öğrenme oranı istemez, ama Hesse matrisi derin ağa sığmaz.

## Kaynaklar

- `lec4-training-deep-nets.pdf`, s. 79–142. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 8](https://www.deeplearningbook.org/contents/optimization.html).
- Diederik Kingma ve Jimmy Ba, [*Adam*](https://arxiv.org/abs/1412.6980), 2014. Ilya Loshchilov ve Frank Hutter, [*Decoupled Weight Decay Regularization*](https://arxiv.org/abs/1711.05101), 2019.

## İlgili konular

- [Sayısal hesaplama](./00c-sayisal-hesaplama.md)
- [Eğitimi izleme ve üst parametreler](./04d-egitimi-izleme-ve-ust-parametreler.md)
- [Vadiler boyunca daha iyi en küçükler](./makaleler/01-landscapes-along-valleys.md)
- [CMP784 ders dizini](./index.md)
