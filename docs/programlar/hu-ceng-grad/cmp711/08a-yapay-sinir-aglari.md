# Yapay sinir ağları

Bu sayfa `lec08-NN_NeuralLanguageModels.pdf` sunumunun 1–55. sayfalarını aynı sırayla anlatır. Devamı [İleri beslemeli sinirsel dil modeli](./08b-ileri-beslemeli-sinirsel-dil-modeli.md) sayfasındadır.

**Yapay sinir ağı** (*neural network*), küçük hesaplama birimlerinden oluşan bir ağdır. Matematiği [lojistik regresyonla](./06-lojistik-regresyon.md) büyük ölçüde ortaktır ama daha güçlüdür. Çok katmanlı ağların kullanımına **derin öğrenme** (*deep learning*) denir (s. 3).

## Birimler {#birimler}

Bir birim, girdilerin ağırlıklı toplamını alır, yanlılığı ekler ve bir **aktivasyon fonksiyonu** uygular (s. 4):

$$
z=w\cdot x+b,\qquad y=a=f(z)
$$

::: tip Örnek 1 — Soru
$w=[0{,}2;\,0{,}3;\,0{,}9]$, $b=0{,}5$, $x=[0{,}5;\,0{,}6;\,0{,}1]$. Sigmoid biriminin çıktısı nedir (s. 5)?
:::

::: info Örnek 1 — Cevap
$z$ $=0{,}5\cdot0{,}2+0{,}6\cdot0{,}3+0{,}1\cdot0{,}9+0{,}5$ $=0{,}87$ ve $y=\sigma(0{,}87)\approx\mathbf{0{,}70}$

![Örnekteki değerlerle tek bir birimin hesabı](./gorseller/08-01-sinir-birimi.svg)
:::

### Aktivasyon fonksiyonları {#aktivasyon}

![Sigmoid, tanh ve ReLU eğrileri](./gorseller/08-02-aktivasyon-fonksiyonlari.svg)

| Fonksiyon | Formül | Türev | Not |
| --- | --- | --- | --- |
| Sigmoid (s. 6) | $\frac{1}{1+e^{-z}}$ | $\sigma(z)(1-\sigma(z))$ | Çıktıyı olasılığa çevirir |
| tanh (s. 7) | $\frac{e^z-e^{-z}}{e^z+e^{-z}}$ | $1-\tanh^2(z)$ | Gizli katmanda neredeyse hep sigmoidden iyi |
| ReLU (s. 8) | $\max(z,0)$ | $z<0$ ise 0, değilse 1 | En yaygın ve en yalın |

Sigmoid ve tanh, büyük $|z|$ için doyuma ulaşır ve türevleri sıfıra yaklaşır. Bu, **kaybolan gradyan** (*vanishing gradient*) sorununa yol açar. ReLU'nun türevi pozitif bölgede 1'dir.

**Algılayıcı** (*perceptron*) daha eski bir birimdir, çıktısı ikilidir: $w\cdot x+b>0$ ise 1, değilse 0 (s. 9).

::: tip Alıştırma 1 — Soru
$z=-2$ ve $z=2$ için sigmoid, tanh ve ReLU çıktılarını bul.
:::

::: details Alıştırma 1 — Cevap
| $z$ | Sigmoid | tanh | ReLU |
| --- | --- | --- | --- |
| −2 | 0,119 | −0,964 | 0 |
| 2 | 0,881 | 0,964 | 2 |
:::

## XOR problemi {#xor}

| $x_1$ | $x_2$ | AND | OR | XOR |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

Tek algılayıcı AND ve OR'u hesaplar (s. 10–11): OR için $w=[1,1]$, $b=0$; AND için $w=[1,1]$, $b=-1$.

XOR'u ise hesaplayamaz. Algılayıcının karar sınırı $w_1x_1+w_2x_2+b=0$ **doğrusudur** ve XOR **doğrusal olarak ayrılabilir** (*linearly separable*) değildir (s. 12).

::: tip Örnek 2 — Soru
İki ReLU gizli birim ve bir ReLU çıktı birimiyle XOR'u hesapla: $h_1=\text{ReLU}(x_1+x_2)$, $h_2=\text{ReLU}(x_1+x_2-1)$, $y=\text{ReLU}(h_1-2h_2)$ (s. 13–14).
:::

::: info Örnek 2 — Cevap
| $x_1,x_2$ | $h_1$ | $h_2$ | $y$ |
| --- | --- | --- | --- |
| 0, 0 | 0 | 0 | **0** |
| 0, 1 | 1 | 0 | **1** |
| 1, 0 | 1 | 0 | **1** |
| 1, 1 | 2 | 1 | **0** |

![XOR noktaları girdi uzayında ayrılamazken gizli uzayda ayrılır](./gorseller/08-03-xor-cozumu.svg)

Gizli katman (0,1) ile (1,0) noktalarını aynı yere taşır ve problemi ayrılabilir yapar. Gizli katman, girdinin **yararlı bir gösterimini** kurar.
:::

::: tip Alıştırma 2 — Soru
(a) NAND fonksiyonunu ($x_1$ AND $x_2$ değilse 1) hesaplayan bir algılayıcı bul. (b) Örnek 2'de ReLU'lar yerine doğrusal birimler ($f(z)=z$) kullanılsaydı XOR hesaplanabilir miydi?
:::

::: details Alıştırma 2 — Cevap
- (a) $w=[-1,-1]$, $b=1{,}5$: toplamlar 1,5; 0,5; 0,5; −0,5 ve çıktılar 1, 1, 1, 0.
- (b) **Hayır.** $y$ $=(x_1+x_2)-2(x_1+x_2-1)$ $=2-x_1-x_2$ olur, yine tek bir doğrusal fonksiyondur. Doğrusal olmayan aktivasyon şarttır.
:::

## İleri beslemeli ağlar {#ileri-beslemeli}

**İleri beslemeli ağda** (*feedforward network*) döngü yoktur, her katman çıktısını bir sonrakine verir. Katmanlar **tam bağlantılıdır** (*fully connected*) (s. 16). Döngülü ağlar [RNN](./09a-tekrarlayan-sinir-aglari.md) sayfasındadır.

![Girdi, gizli ve çıktı katmanları](./gorseller/08-04-ileri-beslemeli-ag.svg)

Girdi katmanı sayılmaz, bu ağ **2 katmanlıdır** (s. 17–18):

$$
h=g(Wx+b),\qquad z=Uh,\qquad y=\text{softmax}(z)
$$

| Nicelik | Boyut |
| --- | --- |
| $x$ | $n_0\times1$ |
| $W$, $b$ | $n_1\times n_0$, $n_1\times1$ |
| $h$ | $n_1\times1$ |
| $U$ | $n_2\times n_1$ |
| $y$ | $n_2\times1$ |

$W_{ji}$, $x_i$ girdisinden $h_j$ birimine giden ağırlıktır. $x_0=1$ yapay girdisi eklenirse $b$ ayrıca yazılmaz: $h=\sigma(Wx)$ (s. 19).

**Çok katmanlı yazım** (s. 20–21): $a^{[0]}=x$ ve her katman için

$$
z^{[i]}=W^{[i]}a^{[i-1]}+b^{[i]},\qquad a^{[i]}=g^{[i]}(z^{[i]}),\qquad\hat y=a^{[n]}
$$

Ara katmanlarda çoğunlukla ReLU veya tanh, çıktıda sigmoid veya softmax kullanılır.

::: tip Alıştırma 3 — Soru
$n_0=100$, $n_1=50$, $n_2=3$ olan ağda kaç parametre vardır? (Çıktı katmanında yanlılık yok.)
:::

::: details Alıştırma 3 — Cevap
$W$: $50\cdot100=5000$; $b$: 50; $U$: $3\cdot50=150$. Toplam **5200**.
:::

## NLP'de sınıflandırma {#siniflandirma}

İkili lojistik regresyon, sigmoid çıktılı **1 katmanlı** ağdır. Çok sınıflı lojistik regresyon, softmax çıktılı 1 katmanlı ağdır (s. 24–25). Araya gizli katman eklenince özellikler arasındaki etkileşimler de öğrenilir.

Duygu çözümlemesinde girdi iki yolla verilebilir:

| | Elle yazılmış özellikler (s. 27) | Gömmeler (s. 28–30) |
| --- | --- | --- |
| "dessert was great" | Sözcük sayısı 3, olumlu sözcük 1, "no" sayısı 0 | Üç gömmenin ortalaması |
| $x$ boyutu | Özellik sayısı $n$ | Gömme boyutu $d$ |
| Emek | Uzman bilgisi | Özellikler veriden öğrenilir |

**Havuzlama** (*pooling*), değişken sayıda gömmeyi tek vektöre indirger. Ortalama havuzlama: $x=\frac1n\sum_{i=1}^{n}e(w_i)$. En büyük havuzlama her boyutun en büyüğünü alır.

Çıktıda iki sınıf için tek sigmoid, üç sınıf için softmax kullanılır (s. 26, 29). Girdide hazır word2vec, GloVe veya BERT gömmesi kullanmaya **ön eğitim** (*pretraining*) denir (s. 30).

::: tip Alıştırma 4 — Soru
$e(\text{not})=[-1;2]$, $e(\text{very})=[0;1]$, $e(\text{good})=[4;0]$. "not very good" için ortalama ve en büyük havuzlamayı hesapla. "very good, not" ile fark olur mu?
:::

::: details Alıştırma 4 — Cevap
Ortalama: $[3/3;3/3]=[\mathbf1;\mathbf1]$. En büyük: $[\mathbf4;\mathbf2]$.

**Fark olmaz.** İki havuzlama da sırayı yok sayar, bu yönden sözcük torbasına benzer.
:::

## Eğitim {#egitim}

Kayıp yine [çapraz entropidir](./06-lojistik-regresyon.md#capraz-entropi), eniyileme gradyan inişiyle yapılır (s. 32). Zorluk şudur: Kayıp ağın **sonunda** hesaplanır, ama ilk katmandaki ağırlıkların da türevi gerekir. Çözüm **hatanın geri yayılımıdır** (*error backpropagation*) (s. 33, 39).

Her $(x,y)$ örneği için (s. 34–36):

1. **İleri geçiş:** $\hat y$ ve kayıp hesaplanır.
2. **Geri geçiş:** Her ağırlığın kayba etkisi, çıktıdan girdiye doğru hesaplanır.
3. Ağırlıklar gradyanın ters yönünde güncellenir.

## Hesaplama çizgeleri {#hesaplama-cizgeleri}

**Hesaplama çizgesi** (*computation graph*) bir ifadeyi tek tek işlemlere ayırır. Geri geçiş **zincir kuralını** kullanır: $f(x)=u(v(x))$ ise $\frac{df}{dx}=\frac{du}{dv}\cdot\frac{dv}{dx}$ (s. 41–45). Kısaca her düğümde: **aşağı akış gradyanı = yukarıdan gelen gradyan × yerel gradyan**.

::: tip Örnek 3 — Soru
$L(a,b,c)=c(a+2b)$. $a=3$, $b=1$, $c=-2$ için $L$ değerini ve üç kısmi türevi bul (s. 42–47).
:::

::: info Örnek 3 — Cevap
**İleri:** $d=2b=2$, $e=a+d=5$, $L=ce=-10$.

**Geri:**

- $\frac{\partial L}{\partial e}=c=-2$ ve $\frac{\partial L}{\partial c}=e=\mathbf5$
- $\frac{\partial L}{\partial a}=\frac{\partial L}{\partial e}\frac{\partial e}{\partial a}=-2\cdot1=\mathbf{-2}$
- $\frac{\partial L}{\partial d}=-2\cdot1=-2$
- $\frac{\partial L}{\partial b}=\frac{\partial L}{\partial d}\frac{\partial d}{\partial b}=-2\cdot2=\mathbf{-4}$

![İleri geçişin değerleri ve geri geçişin türevleriyle hesaplama çizgesi](./gorseller/08-05-hesaplama-cizgesi.svg)
:::

::: tip Alıştırma 5 — Soru
$L=(a+b)(b+1)$, $a=2$, $b=1$. Hesaplama çizgesiyle $\partial L/\partial a$ ve $\partial L/\partial b$ türevlerini bul. $b$ iki yola girerse ne yapılır?
:::

::: details Alıştırma 5 — Cevap
$p=a+b=3$, $q=b+1=2$, $L=6$. $\frac{\partial L}{\partial p}=q=2$, $\frac{\partial L}{\partial q}=p=3$.

- $\partial L/\partial a=2\cdot1=\mathbf2$
- $\partial L/\partial b=2\cdot1+3\cdot1=\mathbf5$. Yolların katkıları **toplanır**.
:::

### İki katmanlı ağda geri yayılım {#iki-katmanli-geri-yayilim}

2 girdi, 2 ReLU gizli birim, 1 sigmoid çıktı (s. 48–54):

$$
z^{[1]}=W^{[1]}x+b^{[1]},\quad a^{[1]}=\text{ReLU}(z^{[1]}),\quad z^{[2]}=W^{[2]}a^{[1]}+b^{[2]},\quad\hat y=a^{[2]}=\sigma(z^{[2]})
$$

**Çıktı katmanı** (s. 51–52):

$$
\frac{\partial L}{\partial z^{[2]}}=a^{[2]}-y,\qquad\frac{\partial L}{\partial w^{[2]}_{1j}}=(a^{[2]}-y)\,a^{[1]}_j,\qquad\frac{\partial L}{\partial b^{[2]}_1}=a^{[2]}-y
$$

**Gizli katman** (s. 53–54):

$$
\frac{\partial L}{\partial w^{[1]}_{ji}}=\underbrace{(a^{[2]}-y)}_{\text{hata}}\cdot\underbrace{w^{[2]}_{1j}}_{\text{pay}}\cdot\underbrace{\mathbb 1[z^{[1]}_j\ge0]}_{\text{ReLU}}\cdot\underbrace{x_i}_{\text{girdi}}
$$

ReLU'nun 0'daki türevi matematiksel olarak tanımsızdır. Sunum 1 alır, bu bir uzlaşımdır.

::: tip Alıştırma 6 — Soru
$x=[2;1]$, $y=1$. $W^{[1]}=\begin{bmatrix}1&-1\\0{,}5&1\end{bmatrix}$, $b^{[1]}=[0;-1]$, $W^{[2]}=[1;\,-0{,}5]$, $b^{[2]}=0$. Bütün gradyanları bul.
:::

::: details Alıştırma 6 — Cevap
**İleri:** $z^{[1]}=[2-1;\;1+1-1]=[1;1]$, $a^{[1]}=[1;1]$, $z^{[2]}=1-0{,}5=0{,}5$, $\hat y=0{,}622$, kayıp $0{,}474$.

**Geri:** $\hat y-y=-0{,}378$.

| Parametre | Gradyan |
| --- | --- |
| $w^{[2]}_{11}$, $w^{[2]}_{12}$, $b^{[2]}$ | −0,378; −0,378; −0,378 |
| $w^{[1]}_{11}$, $w^{[1]}_{12}$, $b^{[1]}_1$ | $-0{,}378\cdot1\cdot[2;1;1]=$ −0,755; −0,378; −0,378 |
| $w^{[1]}_{21}$, $w^{[1]}_{22}$, $b^{[1]}_2$ | $-0{,}378\cdot(-0{,}5)\cdot[2;1;1]=$ 0,378; 0,189; 0,189 |

$z^{[1]}_1$ negatif olsaydı birinci gizli birimin bütün gradyanları 0 olurdu.
:::

### Öğrenmenin ayrıntıları {#ogrenme-ayrintilari}

- **Seyreltme** (*dropout*): Eğitimde bazı birimler ve bağlantıları rastgele kapatılır. Aşırı uyumu azaltır.
- **Parametre / üst parametre:** $W$ ve $b$ gradyan inişiyle öğrenilir. Öğrenme oranı, mini yığın boyu, katman ve birim sayısı, aktivasyon türü ise **geliştirme kümesinde** seçilir (s. 55).

## Özet {#ozet}

- Birim: ağırlıklı toplam, yanlılık, doğrusal olmayan aktivasyon.
- Tek algılayıcı yalnızca doğrusal sınır çizer. Gizli katman yeni bir gösterim kurarak XOR'u çözer.
- İleri beslemeli ağ: $h=g(Wx+b)$, $y=\text{softmax}(Uh)$.
- Geri yayılım, hesaplama çizgesinde zincir kuralını sondan başa uygular.
- Çıktı katmanında hata terimi $a^{[2]}-y$'dir, önceki katmanlara ağırlık ve aktivasyon türeviyle çarpılarak taşınır.

## Kaynaklar

- `lec08-NN_NeuralLanguageModels.pdf`, s. 1–55 ve 66. PDF bu depoda bulunmaz. Örnekler sunumdan alınmış ve yeniden hesaplanmıştır. Alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 6](https://web.stanford.edu/~jurafsky/slp3/6.pdf), s. 2–25.

## İlgili konular

- [Lojistik regresyon](./06-lojistik-regresyon.md)
- [İleri beslemeli sinirsel dil modeli](./08b-ileri-beslemeli-sinirsel-dil-modeli.md)
- [CMP711 ders dizini](./index.md)
