# Otomatik türev ve geri yayılım

Bu sayfa `lec3-mlp.pdf` sunumunun 64–139. sayfalarını aynı sırayla anlatır. Öncesi [Algılayıcı ve çok katmanlı ağlar](./03a-algilayici-ve-mlp.md), devamı [Word2vec](./03c-word2vec.md) sayfasındadır.

Gradyan inişi, iç içe geçmiş milyonlarca parametreli bir fonksiyonun türevini ister. Bunun üç yolu vardır (s. 64).

## Gradyanı hesaplamak {#uc-yol}

### Sayısal türev {#sayisal}

Türevin tanımı küçük bir $h$ ile uygulanır. **Merkezi fark** daha doğrudur (s. 65–68):

$$
\underbrace{\frac{\partial f}{\partial x_i}\approx\frac{f(x+he_i)-f(x)}{h}}_{\text{ileri fark, hata }O(h)},\qquad\underbrace{\frac{\partial f}{\partial x_i}\approx\frac{f(x+he_i)-f(x-he_i)}{2h}}_{\text{merkezi fark, hata }O(h^2)}
$$

Yuvarlama hatası vardır ve her parametre için ayrı ileri geçiş ister. Öğrenmede kullanılmaz, ama **gradyan kodunu sınamakta** çok yararlıdır ($h=10^{-6}$ gibi).

::: tip Örnek 1 — Soru
$f(x)=x^3$, $x=2$, $h=0{,}1$. İki farkı gerçek türevle karşılaştır.
:::

::: info Örnek 1 — Cevap
Gerçek: $3x^2=12$.

- İleri fark: $\frac{9{,}261-8}{0{,}1}=\mathbf{12{,}61}$, hata 0,61
- Merkezi fark: $\frac{9{,}261-6{,}859}{0{,}2}=\mathbf{12{,}01}$, hata 0,01
:::

### Simgesel türev {#simgesel}

Türev kuralları formül ağacına uygulanır, sonuç yeni bir **formüldür** (s. 69). İfadeler üstel büyüyebilir ve parçalı fonksiyonlarda çok sayıda durum doğar.

### Otomatik türev {#otomatik}

**Otomatik türev** (*automatic differentiation, AutoDiff*) simgesel kuralı **temel işlem düzeyinde** uygular ve ara sonucu hemen **sayıya** çevirip saklar (s. 70). Sonuç makine duyarlığında kesindir, formül büyümez.

| | Sayısal | Simgesel | Otomatik |
| --- | --- | --- | --- |
| Sonuç | Yaklaşık sayı | Formül | Kesin sayı |
| Bedel | Parametre başına ileri geçiş | İfade patlaması | İleri geçişin küçük bir katı |
| Kullanımı | Gradyan sınaması | Kâğıt üzerinde çözüm | **Eğitim** |

## Hesaplama çizgesi {#hesaplama-cizgesi}

**Hesaplama çizgesi** (*computational graph*) döngüsüz yönlü bir çizgedir. Her düğüm bir girdi, ara değer veya çıktıdır; düğümler topolojik sırayla numaralanır (s. 71).

Sunumun örneği: $y=f(x_1,x_2)=\ln(x_1)+x_1x_2-\sin(x_2)$, $x_1=2$, $x_2=5$.

![Örnek fonksiyonun hesaplama çizgesi ve ileri geçiş değerleri](./gorseller/03-02-hesaplama-cizgesi.svg)

| Düğüm | İşlem | Değer (s. 74–83) |
| --- | --- | --- |
| $v_0$ | $x_1$ | 2 |
| $v_1$ | $x_2$ | 5 |
| $v_2$ | $\ln v_0$ | 0,693 |
| $v_3$ | $v_0v_1$ | 10 |
| $v_4$ | $\sin v_1$ | −0,959 |
| $v_5$ | $v_2+v_3$ | 10,693 |
| $v_6=y$ | $v_5-v_4$ | **11,652** |

### İleri kip {#ileri-kip}

**İleri kipte** (*forward mode*) her düğümün **tek bir girdiye göre** türevi, değerle aynı yönde taşınır: $\dot v_i=\partial v_i/\partial x_1$ (s. 84–99).

::: tip Örnek 2 — Soru
İleri kiple $\partial y/\partial x_1$'i bul.
:::

::: info Örnek 2 — Cevap
Başlangıç: $\dot v_0=1$, $\dot v_1=0$.

| Düğüm | Kural | Değer |
| --- | --- | --- |
| $\dot v_2$ | $\frac1{v_0}\dot v_0$ | 0,5 |
| $\dot v_3$ | $\dot v_0v_1+v_0\dot v_1$ | 5 |
| $\dot v_4$ | $\cos(v_1)\dot v_1$ | 0 |
| $\dot v_5$ | $\dot v_2+\dot v_3$ | 5,5 |
| $\dot v_6$ | $\dot v_5-\dot v_4$ | **5,5** |

Denetim: $\frac1{x_1}+x_2=0{,}5+5$. $\partial y/\partial x_2$ için **bütün geçiş yeniden** yapılır.
:::

$m$ girdi için $m$ ileri geçiş gerekir. Sinir ağında girdi sayısı bütün ağırlıklar, yani milyonlardır; çıktı ise tek kayıptır (s. 100–101).

### Geri kip {#geri-kip}

**Geri kipte** (*reverse mode*) her düğüm için **çıktının o düğüme göre** türevi (*adjoint*, $\bar v_i=\partial y/\partial v_i$) sondan başa hesaplanır (s. 102–129):

$$
\bar v_i=\sum_{j\,\in\,\text{ardıllar}(i)}\bar v_j\,\frac{\partial v_j}{\partial v_i}
$$

::: tip Örnek 3 — Soru
Geri kiple iki kısmi türevi birden bul.
:::

::: info Örnek 3 — Cevap
| Düğüm | Kural | Değer |
| --- | --- | --- |
| $\bar v_6$ | başlangıç | 1 |
| $\bar v_5$ | $\bar v_6\cdot1$ | 1 |
| $\bar v_4$ | $\bar v_6\cdot(-1)$ | −1 |
| $\bar v_3$ | $\bar v_5\cdot1$ | 1 |
| $\bar v_2$ | $\bar v_5\cdot1$ | 1 |
| $\bar v_1$ | $\bar v_3v_0+\bar v_4\cos(v_1)$ | $2-0{,}284=\mathbf{1{,}716}$ |
| $\bar v_0$ | $\bar v_3v_1+\bar v_2\frac1{v_0}$ | $5+0{,}5=\mathbf{5{,}5}$ |

**Tek** geri geçiş iki türevi de verdi. $v_0$ ve $v_1$ iki yola girdiği için katkılar **toplandı**.
:::

| | İleri kip | Geri kip |
| --- | --- | --- |
| Bir geçişte | Bir girdiye göre bütün çıktılar | Bir çıktının bütün girdilere göre türevi |
| $m$ girdi, $n$ çıktı için geçiş | $m$ | $n$ |
| Ne zaman? | $m\ll n$ | $m\gg n$ (sinir ağı, $n=1$) |
| Bellek | Az | Ara değerler **saklanır** |

Geri kipin sinir ağındaki adı **geri yayılımdır** (*backpropagation*).

::: tip Alıştırma 1 — Soru
$y=(x_1+x_2)\cdot\max(x_2,x_3)$, $x=(1;\,2;\,-4)$. Geri kiple üç türevi bul.
:::

::: details Alıştırma 1 — Cevap
İleri: $p=3$, $q=\max(2,-4)=2$, $y=6$. Geri: $\bar p=q=2$, $\bar q=p=3$.

- $\bar x_1=\mathbf2$
- $\bar x_2=2+3\cdot1=\mathbf5$ (iki yol)
- $\bar x_3=\mathbf0$. En büyük işlemi gradyanı yalnız kazanana **yönlendirir**.
:::

### Ayrıntı düzeyi {#ayrinti}

AutoDiff temel işlem düzeyinde ya da bir katmanı tek düğüm sayan **karmaşık fonksiyon** düzeyinde yapılabilir (s. 130). Kitaplıklar hız ve kararlılık için softmax ile çapraz entropiyi tek düğümde birleştirir.

## Uygulamada geri yayılım {#vektor-bicimi}

$y=\text{sigmoid}(Wx+b)$ gibi bir katman yalnız iki şey bilir (s. 131–133):

$$
\underbrace{\frac{\partial\mathcal L}{\partial x}}_{\text{geriye ver}}=\underbrace{\Big(\frac{\partial y}{\partial x}\Big)^\top}_{\text{yerel Jacobi}}\underbrace{\frac{\partial\mathcal L}{\partial y}}_{\text{gelen gradyan}}
$$

Aynı kural $W$ ve $b$ için de geçerlidir. Katmanın ağın geri kalanını bilmesi gerekmez.

**Jacobi matrisi açıkça kurulmaz** (s. 134–137). Öge öge sigmoidde çıktının $i$. ögesi yalnız $i$. girdiye bağlıdır, yani Jacobi **köşegendir** ve çarpım öge çarpımına iner: $\frac{\partial\mathcal L}{\partial x}=y\odot(1-y)\odot\frac{\partial\mathcal L}{\partial y}$.

::: tip Örnek 4 — Soru
$x,y\in\mathbb R^{2048}$ olan sigmoid katmanında 100 örneklik yığın için Jacobi kaç ögelidir? 4 baytlık sayılarla ne kadar yer tutar?
:::

::: info Örnek 4 — Cevap
$100\cdot2048=204.800$ girdi ve çıktı: **204.800 × 204.800** $\approx4{,}19\cdot10^{10}$ öge, yaklaşık **168 GB**. Köşegen olduğu bilinince yalnız 204.800 sayı yeter.
:::

Doğrusal katman $z=Wx+b$ için:

$$
\frac{\partial\mathcal L}{\partial W}=\frac{\partial\mathcal L}{\partial z}x^\top,\qquad\frac{\partial\mathcal L}{\partial b}=\frac{\partial\mathcal L}{\partial z},\qquad\frac{\partial\mathcal L}{\partial x}=W^\top\frac{\partial\mathcal L}{\partial z}
$$

Gradyan, parametreyle **aynı boyuttadır**. Sınavda boyut denetimi için iyi bir yoldur.

::: tip Alıştırma 2 — Soru
$x=[1;2]$, $W=\begin{bmatrix}1&0\\-1&1\end{bmatrix}$, $b=0$, $z=Wx$, $h=\text{ReLU}(z)$, $\mathcal L=\frac12\lVert h-t\rVert^2$, $t=[0;3]$. $\partial\mathcal L/\partial W$ ve $\partial\mathcal L/\partial x$'i bul.
:::

::: details Alıştırma 2 — Cevap
İleri: $z=[1;1]$, $h=[1;1]$, $\mathcal L=\frac12(1+4)=2{,}5$.

Geri: $\frac{\partial\mathcal L}{\partial h}=h-t=[1;-2]$. İki birim de etkin: $\frac{\partial\mathcal L}{\partial z}=[1;-2]$.

$$
\frac{\partial\mathcal L}{\partial W}=\begin{bmatrix}1\\-2\end{bmatrix}[1\;\;2]=\begin{bmatrix}1&2\\-2&-4\end{bmatrix},\qquad\frac{\partial\mathcal L}{\partial x}=W^\top\begin{bmatrix}1\\-2\end{bmatrix}=\begin{bmatrix}3\\-2\end{bmatrix}
$$
:::

## Geri yayılım: sık sorulanlar {#sik-sorulanlar}

- **Yalnız belirli katmanlarda mı çalışır?** Hayır, türevlenebilir her fonksiyonda çalışır.
- **Maliyeti nedir?** Ortalama olarak ileri geçişin yaklaşık **iki katı**.
- **İleri geçişin eşleniği midir?** Evet (s. 138–139):

| İleri geçişte | Geri geçişte |
| --- | --- |
| Toplama | **Kopyalama**: gradyan her girdiye aynen gider |
| Kopyalama | **Toplama**: dallardan gelen gradyanlar toplanır |
| Çarpma | Öteki girdiyle çarpma |
| En büyük | Yalnız kazanana iletme |

## Özet {#ozet}

- Sayısal türev sınama, simgesel türev formül, otomatik türev eğitim içindir.
- İleri kip girdi sayısı kadar, geri kip çıktı sayısı kadar geçiş ister. Kayıp tek olduğundan geri kip kazanır.
- Her düğümde: gelen gradyan × yerel türev. Birden çok yol varsa toplanır.
- Jacobi kurulmaz, doğrudan vektör-Jacobi çarpımı hesaplanır.
- Bedeli bellektir: ileri geçişin ara değerleri saklanır.

## Kaynaklar

- `lec3-mlp.pdf`, s. 64–139. PDF bu depoda bulunmaz. Örnek 2, 3 ve 4 sunumdan alınmış ve yeniden hesaplanmıştır. Örnek 1 ve alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 6.5](https://www.deeplearningbook.org/contents/mlp.html).
- Christopher Olah, [Calculus on Computational Graphs](http://colah.github.io/posts/2015-08-Backprop/). Dersin okuma listesindedir.

## İlgili konular

- [Algılayıcı ve çok katmanlı ağlar](./03a-algilayici-ve-mlp.md)
- [RNN eğitimi](./07b-rnn-egitimi.md)
- [CMP711: Yapay sinir ağlarında geri yayılım](../cmp711/08a-yapay-sinir-aglari.md#hesaplama-cizgeleri)
- [CMP784 ders dizini](./index.md)
