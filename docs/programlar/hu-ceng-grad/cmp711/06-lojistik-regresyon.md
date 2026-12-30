# Lojistik regresyon

Bu sayfa `lec06-LogisticRegression.pdf` sunumunu aynı sırayla anlatır. Logaritmalar doğal logaritmadır.

## Üretici ve ayırt edici sınıflandırıcılar {#uretici-ve-ayirt-edici}

| | Üretici (*generative*) | Ayırt edici (*discriminative*) |
| --- | --- | --- |
| Modellediği | $P(d\mid c)P(c)$: sınıf veriyi nasıl üretir? | $P(c\mid d)$ doğrudan |
| Örnekler | N-gram, [Naive Bayes](./05-metin-siniflandirma-ve-naive-bayes.md), [HMM](./04-2-sozcuk-turu-etiketleme.md#hmm), PCFG | Lojistik regresyon, maksimum entropi, CRF, SVM, algılayıcı |

Ayırt edici modeller yüksek doğruluk verir ve çok sayıda dilbilimsel özelliği kolayca katar (s. 2–3).

**Bir sınıflandırıcının dört bileşeni** (s. 4):

1. **Özellik gösterimi:** $x=[x_1,\dots,x_n]$
2. **Sınıflandırma fonksiyonu:** $\hat y$ değerini hesaplar. Burada sigmoid.
3. **Amaç fonksiyonu:** Burada çapraz entropi kaybı.
4. **Eniyileme algoritması:** Burada stokastik gradyan inişi.

## İkili lojistik regresyon {#ikili}

Her özelliğin bir **ağırlığı** $w_i$ vardır. Pozitif ağırlık sınıfın lehine, negatif ağırlık aleyhine kanıttır. **Yanlılık** (*bias*) $b$ eklenir (s. 5–6):

$$
z=\sum_{i=1}^{n}w_ix_i+b=w\cdot x+b
$$

$z$ bir olasılık değildir, $-\infty$ ile $+\infty$ arasındadır.

### Sigmoid {#sigmoid}

$$
P(y=1\mid x)=\sigma(z)=\frac{1}{1+e^{-z}},\qquad P(y=0\mid x)=1-\sigma(z)=\sigma(-z)
$$

![Sigmoid eğrisi ve z sıfırdayken 0,5 karar sınırı](./gorseller/06-01-sigmoid.svg)

Sigmoid her sayıyı 0 ile 1 arasına taşır, uç değerleri bastırır ve türevlenebilir (s. 7–9).

**Logit**, sigmoidin tersidir: $\text{logit}(p)=\ln\frac{p}{1-p}$. Bu yüzden $z$'ye de logit denir (s. 9).

**Karar sınırı** (*decision boundary*): $P(y=1\mid x)>0{,}5$, yani $w\cdot x+b>0$ ise $\hat y=1$; değilse 0 (s. 10–11).

::: tip Alıştırma 1 — Soru
(a) $\sigma(2)=0{,}881$ ise $\sigma(-2)$ kaçtır? (b) $P(y=1)=0{,}8$ veren $z$ kaçtır?
:::

::: details Alıştırma 1 — Cevap
- (a) $1-0{,}881=\mathbf{0{,}119}$
- (b) $z=\ln(0{,}8/0{,}2)=\ln4\approx\mathbf{1{,}386}$
:::

### Duygu sınıflandırma örneği {#duygu-ornegi}

::: tip Örnek 1 — Soru
Altı özellikle temsil edilen bir film yorumunun olumlu olma olasılığını bul (s. 13–15). $b=0{,}1$.

| Özellik | Anlamı | Değer $x_i$ | Ağırlık $w_i$ |
| --- | --- | --- | --- |
| $x_1$ | Olumlu sözlük sözcüğü sayısı | 3 | 2,5 |
| $x_2$ | Olumsuz sözlük sözcüğü sayısı | 2 | −5,0 |
| $x_3$ | "no" geçiyor mu? | 1 | −1,2 |
| $x_4$ | 1. ve 2. kişi adılı sayısı | 3 | 0,5 |
| $x_5$ | "!" geçiyor mu? | 0 | 2,0 |
| $x_6$ | Sözcük sayısının logaritması, $\ln 66$ | 4,19 | 0,7 |
:::

::: info Örnek 1 — Cevap
$$
z=7{,}5-10-1{,}2+1{,}5+0+2{,}933+0{,}1=0{,}833
$$

$P(+\mid x)=\sigma(0{,}833)\approx\mathbf{0{,}70}$ ve $P(-\mid x)\approx0{,}30$. Tahmin: **olumlu**.
:::

::: tip Alıştırma 2 — Soru
Yoruma bir olumsuz sözcük daha eklenirse ($x_2=3$, diğerleri aynı kabul edilsin) tahmin ne olur?
:::

::: details Alıştırma 2 — Cevap
$z=0{,}833-5=-4{,}167$ ve $\sigma(-4{,}167)\approx0{,}015$. Tahmin **olumsuza** döner. $w_2$ mutlak değerce en büyük ağırlıktır.
:::

## Öğrenme: çapraz entropi kaybı {#capraz-entropi}

Öğrenmek için iki şey gerekir (s. 17): $\hat y$ ile gerçek $y$ arasındaki farkı ölçen bir **kayıp fonksiyonu** ve bunu azaltan bir **eniyileme algoritması**.

Doğru etiketin olasılığı tek formülle yazılır (s. 19): $p(y\mid x)=\hat y^{\,y}(1-\hat y)^{1-y}$. Logaritması alınıp işareti çevrilince **çapraz entropi kaybı** (*cross-entropy loss*) çıkar (s. 20):

$$
L_{CE}(\hat y,y)=-\big[y\log\hat y+(1-y)\log(1-\hat y)\big]
$$

Kayıp, doğru sınıfa verilen olasılığın negatif logaritmasıdır. Ortalama kare hata yeğlenmez, çünkü bu modelde dışbükey değildir (s. 18).

| Doğru sınıfa verilen olasılık | 1,0 | 0,8 | 0,5 | 0,2 | 0,1 | 0,01 |
| --- | --- | --- | --- | --- | --- | --- |
| Kayıp | 0 | 0,223 | 0,693 | 1,609 | 2,303 | 4,605 |

Kaynak: s. 21.

::: tip Örnek 2 — Soru
Örnek 1'deki yorumun gerçek etiketi (a) $y=1$ (b) $y=0$ ise kayıp kaçtır (s. 22–23)?
:::

::: info Örnek 2 — Cevap
- (a) $-\log(0{,}70)\approx\mathbf{0{,}36}$
- (b) $-\log(0{,}30)\approx\mathbf{1{,}2}$

Model olumluya eğilimlidir. Gerçek etiket olumsuzsa kayıp daha büyüktür.
:::

## Gradyan inişi {#gradyan-inisi}

Amaç, kaybı en küçük yapan $\theta=(w,b)$ değerlerini bulmaktır (s. 24). **Gradyan** fonksiyonun en hızlı arttığı yönü gösterir. **Gradyan inişi** (*gradient descent*) tersine gider:

$$
\theta^{t+1}=\theta^{t}-\eta\,\nabla L(f(x;\theta),y)
$$

$\eta$ **öğrenme oranıdır** (*learning rate*), bir üst parametredir (s. 26). Lojistik regresyonun kaybı **dışbükeydir** (*convex*): yerel en küçüklere takılma sorunu yoktur.

![Eğim negatifken sağa, pozitifken sola giderek en küçük noktaya yaklaşma](./gorseller/06-02-gradyan-inisi.svg)

Çok boyutta gradyan, her parametreye göre kısmi türevlerin vektörüdür (s. 27–28). Türev şaşırtıcı ölçüde yalındır (s. 29):

$$
\frac{\partial L_{CE}}{\partial w_j}=(\hat y-y)\,x_j,\qquad\frac{\partial L_{CE}}{\partial b}=\hat y-y
$$

Yani (tahmin hatası) × (girdi).

::: details Türevin çıkarılışı (s. 30)
$z=w\cdot x+b$ ve $\hat y=\sigma(z)$ için zincir kuralı uygulanır:

$$
\frac{\partial L}{\partial w_j}=\underbrace{-\left(\frac{y}{\hat y}-\frac{1-y}{1-\hat y}\right)}_{\partial L/\partial\hat y}\cdot\underbrace{\hat y(1-\hat y)}_{\partial\hat y/\partial z}\cdot\underbrace{x_j}_{\partial z/\partial w_j}
$$

$$
=-\big[y(1-\hat y)-(1-y)\hat y\big]x_j=-(y-\hat y)x_j=(\hat y-y)x_j
$$
:::

Bütün eğitim kümesinin gradyanı, örneklerin gradyanlarının toplamıdır (s. 31).

### Stokastik gradyan inişi {#sgd}

**Stokastik gradyan inişi** (*stochastic gradient descent*, SGD) parametreleri **her örnekten sonra** günceller (s. 32):

```text
θ = 0
durma koşuluna kadar:
  rastgele sırada her (x, y) örneği için:
    ŷ = f(x; θ)            # tahmin
    g = gradyan L(ŷ, y)    # kaybı artıran yön
    θ = θ − η · g          # ters yöne git
```

::: tip Örnek 3 — Soru
İki özellik var: $x_1$ olumlu, $x_2$ olumsuz sözcük sayısı. $w_1=w_2=b=0$, $\eta=0{,}1$. Aşağıdaki beş örnekle birer SGD adımı at (s. 33–37).

| Örnek | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 3 | 2 | 1 |
| 2 | 4 | 0 | 1 |
| 3 | 0 | 4 | 0 |
| 4 | 3 | 1 | 1 |
| 5 | 0 | 3 | 0 |
:::

::: info Örnek 3 — Cevap
**1. örnek ayrıntılı:** $z=0$, $\hat y=0{,}5$, hata $\hat y-y=-0{,}5$.

$$
\nabla=\begin{bmatrix}-0{,}5\cdot3\\-0{,}5\cdot2\\-0{,}5\end{bmatrix}=\begin{bmatrix}-1{,}5\\-1{,}0\\-0{,}5\end{bmatrix},\qquad\theta^2=\begin{bmatrix}0\\0\\0\end{bmatrix}-0{,}1\begin{bmatrix}-1{,}5\\-1{,}0\\-0{,}5\end{bmatrix}=\begin{bmatrix}0{,}15\\0{,}10\\0{,}05\end{bmatrix}
$$

**Bütün adımlar:**

| Örnek | $z$ | $\hat y$ | $\hat y-y$ | Yeni $w_1$ | Yeni $w_2$ | Yeni $b$ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0,000 | 0,500 | −0,500 | 0,150 | 0,100 | 0,050 |
| 2 | 0,650 | 0,657 | −0,343 | 0,287 | 0,100 | 0,084 |
| 3 | 0,484 | 0,619 | 0,619 | 0,287 | −0,148 | 0,022 |
| 4 | 0,737 | 0,676 | −0,324 | 0,384 | −0,115 | 0,055 |
| 5 | −0,291 | 0,428 | 0,428 | 0,384 | −0,243 | 0,012 |

$w_1$ pozitif, $w_2$ negatif oldu: Model olumlu ve olumsuz sözcüklerin rolünü öğrendi. İlk adımda $w_2$ yanlış yöne gitmişti, 3. örnek düzeltti.
:::

::: tip Alıştırma 3 — Soru
Örnek 3'ün son ağırlıklarıyla 6. bir örnek gelsin: $x_1=1$, $x_2=2$, $y=0$. Tahmini ve güncellenmiş ağırlıkları bul.
:::

::: details Alıştırma 3 — Cevap
$z=0{,}384-0{,}486+0{,}012=-0{,}090$, $\hat y=\sigma(-0{,}090)\approx0{,}478$. Tahmin 0, doğru; yine de hata $0{,}478$ olduğundan ağırlıklar değişir.

- $w_1=0{,}384-0{,}1\cdot0{,}478\cdot1\approx0{,}336$
- $w_2=-0{,}243-0{,}1\cdot0{,}478\cdot2\approx-0{,}339$
- $b=0{,}012-0{,}048\approx-0{,}036$
:::

### Mini yığın eğitimi {#mini-yigin}

| Yöntem | Güncelleme başına örnek | Özellik |
| --- | --- | --- |
| Stokastik | 1 | Sık ama oynak adımlar |
| Mini yığın (*mini-batch*) | $m$ (512, 1024 gibi) | Uygulamada en yaygını |
| Yığın (*batch*) | Bütün küme | İyi yön, pahalı adım |

Mini yığının kaybı ve gradyanı, örneklerin **ortalamasıdır** (s. 38–39):

$$
\frac{\partial\,Cost}{\partial w_j}=\frac1m\sum_{i=1}^{m}\left[\sigma(w\cdot x^{(i)}+b)-y^{(i)}\right]x_j^{(i)}
$$

::: tip Alıştırma 4 — Soru
Örnek 3'teki ilk iki örneği tek mini yığın ($m=2$) olarak kullan. $\theta=0$'dan başlayan tek adımın sonucu nedir?
:::

::: details Alıştırma 4 — Cevap
İki örnekte de $\hat y=0{,}5$, hata $-0{,}5$.

Ortalama gradyan: $w_1$: $(-1{,}5-2{,}0)/2=-1{,}75$; $w_2$: $(-1{,}0+0)/2=-0{,}5$; $b$: $-0{,}5$.

$\theta=[\mathbf{0{,}175};\,\mathbf{0{,}05};\,\mathbf{0{,}05}]$
:::

### Aşırı uyum ve düzenlileştirme {#duzenlilestirme}

**Aşırı uyum** (*overfitting*): Model, eğitim kümesindeki rastlantısal ayrıntılara uyar ve yeni veride başarısız olur. **Düzenlileştirme** (*regularization*) büyük ağırlıkları cezalandırır (s. 40):

$$
\hat\theta=\arg\max_\theta\sum_{i=1}^{m}\log P(y^{(i)}\mid x^{(i)})-\alpha R(\theta)
$$

$\alpha$ cezanın gücüdür. Kitap iki yaygın seçenek verir: L2, $R(\theta)=\sum_j\theta_j^2$ ağırlıkları küçültür; L1, $R(\theta)=\sum_j|\theta_j|$ birçoğunu sıfıra iter.

## Çok sınıflı lojistik regresyon {#cok-sinifli}

İkiden çok sınıf varsa (olumlu/olumsuz/yansız, sözcük türleri) **çok sınıflı lojistik regresyon** (*multinomial logistic regression*, *softmax regression*) kullanılır (s. 42).

### Softmax {#softmax}

**Softmax**, $k$ sayıyı toplamı 1 olan bir olasılık dağılımına çevirir (s. 43–44):

$$
\text{softmax}(z_i)=\frac{e^{z_i}}{\sum_{j=1}^{k}e^{z_j}}
$$

::: tip Örnek 4 — Soru
$z=[0{,}6;\,1{,}1;\,-1{,}5;\,1{,}2;\,3{,}2;\,-1{,}1]$ için softmax değerlerini bul (s. 45).
:::

::: info Örnek 4 — Cevap
| $z$ | 0,6 | 1,1 | −1,5 | 1,2 | 3,2 | −1,1 | Toplam |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $e^z$ | 1,822 | 3,004 | 0,223 | 3,320 | 24,533 | 0,333 | 33,235 |
| softmax | 0,055 | 0,090 | 0,007 | 0,100 | **0,738** | 0,010 | 1,000 |

En büyük değer öne çıkarılır: 3,2 ile 1,2 arasındaki 2 birimlik fark, olasılıkta $e^2\approx7{,}4$ kat olur.
:::

Her sınıfın kendi ağırlık vektörü vardır (s. 46):

$$
p(y=c\mid x)=\frac{\exp(w_c\cdot x+b_c)}{\sum_{j=1}^{k}\exp(w_j\cdot x+b_j)}
$$

![İkili modelde tek ağırlık vektörü, çok sınıflı modelde her sınıf için ayrı ağırlık satırı](./gorseller/06-03-lojistik-ikili-coklu.svg)

Böylece bir özellik her sınıf için ayrı ayrı kanıt olabilir (s. 47–48). "!" için: $w_{5,+}=3{,}5$; $w_{5,-}=3{,}1$; $w_{5,0}=-5{,}3$. Ünlem hem olumlu hem olumsuz metni destekler, yansız metnin aleyhinedir. İkili modelin tek ağırlığı bunu anlatamazdı.

### Öğrenme {#cok-sinifli-ogrenme}

$y$ bir **one-hot** vektördür: doğru sınıf $c$ için 1, diğerleri için 0. Kayıp ve gradyan (s. 49–51):

$$
L_{CE}(\hat y,y)=-\sum_{k=1}^{K}y_k\log\hat y_k=-\log\hat y_c,\qquad\frac{\partial L_{CE}}{\partial w_{k,i}}=-(y_k-\hat y_k)\,x_i
$$

::: tip Örnek 5 — Soru
Üç sınıf (+, −, yansız), $x=[2,3,4]$ ve yanlılık için eklenen 1. Doğru sınıf +, $\eta=0{,}1$, $W=0$. Bir güncelleme adımı at (s. 53).
:::

::: info Örnek 5 — Cevap
**1. Tahmin:** $z=[0,0,0]$, $\hat y=[1/3,1/3,1/3]$, $y=[1,0,0]$.

**2. Gradyan** $-(y_k-\hat y_k)x_i$: birinci satır için çarpan $-2/3$, diğerleri için $1/3$.

$$
\nabla=\begin{bmatrix}-\frac43&-2&-\frac83&-\frac23\\[2pt]\frac23&1&\frac43&\frac13\\[2pt]\frac23&1&\frac43&\frac13\end{bmatrix}
$$

**3. Güncelleme** $W-0{,}1\nabla$:

$$
W^2=\begin{bmatrix}0{,}133&0{,}2&0{,}267&0{,}067\\-0{,}067&-0{,}1&-0{,}133&-0{,}033\\-0{,}067&-0{,}1&-0{,}133&-0{,}033\end{bmatrix}
$$

Doğru sınıfın ağırlıkları arttı, diğerleri azaldı. Her sütunun toplamı 0'dır.
:::

::: warning Kaynak düzeltmesi
Sunumun 53. sayfasında üçüncü özellik `x1=4` yazılmıştır, doğrusu $x_3=4$. 52. sayfadaki ağırlık matrisinin son satırında da $b_n$ yerine $b_k$ olmalıdır: Yanlılık özellik değil sınıf sayısı kadardır.
:::

::: tip Alıştırma 5 — Soru
Örnek 5'teki güncellenmiş $W^2$ ile aynı $x$ için tahmini ve kaybı yeniden hesapla.
:::

::: details Alıştırma 5 — Cevap
$z_1$ $=(0{,}4\cdot2+0{,}6\cdot3+0{,}8\cdot4+0{,}2)/3$ $=2$, $z_2=z_3=-1$.

$\hat y_1=e^2/(e^2+2e^{-1})\approx\mathbf{0{,}909}$, $\hat y_2=\hat y_3\approx0{,}045$.

Kayıp $-\log(1/3)=1{,}099$'dan $-\log(0{,}909)\approx\mathbf{0{,}095}$'e düştü.
:::

## Özet {#ozet}

- Lojistik regresyon özellikleri ağırlıklarla çarpar, toplar ve sigmoidden geçirir. Eşik 0,5, yani $z=0$'dır.
- Çapraz entropi, doğru sınıfın olasılığının negatif logaritmasıdır. Lojistik regresyonda dışbükeydir.
- Gradyan = (tahmin − gerçek) × girdi. Güncelleme $\theta\leftarrow\theta-\eta\nabla L$.
- Düzenlileştirme aşırı uyumu azaltır.

| | İkili | Çok sınıflı |
| --- | --- | --- |
| Ağırlık | Vektör $w$ | Matris $W$, sınıf başına bir satır |
| Fonksiyon | Sigmoid | Softmax |
| Çıktı | Tek sayı | Toplamı 1 olan vektör |
| Gradyan | $(\hat y-y)x_j$ | $(\hat y_k-y_k)x_i$ |

## Kaynaklar

- `lec06-LogisticRegression.pdf`, s. 2–54. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır, hesaplar kodla yenilenmiştir. Alıştırmalar bu not için yazılmıştır, 2–5 sunumun verisinden yola çıkar.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 4](https://web.stanford.edu/~jurafsky/slp3/4.pdf), s. 2–20 ve 30–33.

## İlgili konular

- [Metin sınıflandırma ve Naive Bayes](./05-metin-siniflandirma-ve-naive-bayes.md)
- [CMP711 ders dizini](./index.md)
