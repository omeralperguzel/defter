# Sayısal hesaplama

Bu sayfa *Deep Learning* kitabının 4. bölümünü aynı sırayla özetler. Sayfa numaraları (s.) kitabın çevrim içi sürümüne aittir. Devamı [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md) sayfasındadır.

Öğrenme algoritmaları çözümü çoğunlukla formülle değil, **adım adım iyileştirerek** bulur. **Sayısal hesaplama** (*numerical computation*) bu adımların sonlu duyarlıklı sayılarla güvenle atılmasıyla ilgilenir (s. 78).

## Taşma ve alttan taşma {#tasma}

- **Alttan taşma** (*underflow*): Sıfıra çok yakın sayı 0'a yuvarlanır. Ardından bölme veya logaritma sonsuz ya da NaN verir.
- **Taşma** (*overflow*): Çok büyük sayı $\pm\infty$ olur.

Softmax ikisine de açıktır. Çözüm, bütün girdilerden en büyüğünü çıkarmaktır, sonuç değişmez (s. 78–79):

$$
\text{softmax}(x)_i=\frac{e^{x_i}}{\sum_je^{x_j}}=\text{softmax}(x-\max_jx_j)_i
$$

::: tip Örnek 1 — Soru
$x=(1000;\,1001;\,1002)$ için softmax'i hesapla. Doğrudan hesap neden bozulur?
:::

::: info Örnek 1 — Cevap
$e^{1000}$, 64 bitlik sayıların sınırını (yaklaşık $1{,}8\cdot10^{308}$) aşar ve $\infty/\infty=$ NaN oluşur.

En büyüğü çıkarınca $(-2;-1;0)$: üsteller 0,135; 0,368; 1, toplam 1,503. Sonuç **(0,090; 0,245; 0,665)**.
:::

$\log\text{softmax}$ da ayrı ve kararlı bir fonksiyonla hesaplanır. Önce softmax'i, sonra logaritmayı almak $\log0=-\infty$ verebilir.

## Kötü koşullanma {#kosullanma}

**Koşullanma** (*conditioning*), girdideki küçük değişimin çıktıyı ne kadar değiştirdiğidir. $f(x)=A^{-1}x$ için **koşul sayısı** (*condition number*), en büyük ve en küçük özdeğerin mutlak oranıdır (s. 80):

$$
\kappa=\max_{i,j}\left\lvert\frac{\lambda_i}{\lambda_j}\right\rvert
$$

Koşul sayısı büyükse ters alma, girdideki hatayı büyütür. Bu, matrisin kendi özelliğidir, yuvarlamadan doğmaz.

## Gradyan temelli eniyileme {#gradyan-inisi}

En küçültülen fonksiyona **amaç**, **maliyet** veya **kayıp fonksiyonu** (*loss function*) denir. **Gradyan** ($\nabla_xf$) en dik artış yönünü gösterir. **Gradyan inişi** (*gradient descent*) tersine adım atar (s. 80–84):

$$
x'=x-\epsilon\nabla_xf(x)
$$

$\epsilon$ **öğrenme oranıdır** (*learning rate*). Neden ters yön? Birim $u$ yönündeki türev $u^\top\nabla_xf=\lVert\nabla_xf\rVert\cos\theta$'dır ve $\cos\theta=-1$ iken en küçüktür.

Gradyanın 0 olduğu noktaya **kritik nokta** denir:

| Kritik nokta | Çevresi | Hesse özdeğerleri |
| --- | --- | --- |
| Yerel en küçük | Her yön yukarı | Hepsi pozitif |
| Yerel en büyük | Her yön aşağı | Hepsi negatif |
| **Eyer noktası** (*saddle point*) | Bazı yönler yukarı, bazıları aşağı | Karışık işaretli |

Sıfır olmayan özdeğerler aynı işaretli, ama en az biri 0 ise sınama sonuçsuz kalır (s. 87).

## Jacobi ve Hesse matrisleri {#jacobi-hesse}

- **Jacobi matrisi** (*Jacobian*): Vektörden vektöre $f:\mathbb R^m\to\mathbb R^n$ için birinci türevler, $J_{i,j}=\partial f_i/\partial x_j$ ($n\times m$).
- **Hesse matrisi** (*Hessian*): Skaler $f$ için ikinci türevler, $H_{i,j}=\partial^2f/\partial x_i\partial x_j$. Gradyanın Jacobi matrisidir. Türevler sürekliyse simetriktir (s. 84–85).

İkinci türev **eğriliği** (*curvature*) ölçer. Birim $d$ yönündeki eğrilik $d^\top Hd$'dir ve en büyük ile en küçük özdeğer arasında kalır.

### Adım ne kadar iyi gider? {#adim-boyu}

İkinci derece Taylor açılımına $x^{(0)}-\epsilon g$ konursa (s. 86):

$$
f(x^{(0)}-\epsilon g)\approx f(x^{(0)})-\underbrace{\epsilon\,g^\top g}_{\text{beklenen iniş}}+\underbrace{\tfrac12\epsilon^2g^\top Hg}_{\text{eğrilik düzeltmesi}}
$$

Son terim büyükse adım **yukarı** çıkabilir. $g^\top Hg>0$ iken en iyi adım:

$$
\epsilon^*=\frac{g^\top g}{g^\top Hg}
$$

En kötü durumda $g$, en büyük özdeğerin özvektörüyle hizalıdır ve $\epsilon^*=1/\lambda_{\max}$ olur. Yani **en dik yön, öğrenme oranını sınırlar**.

::: tip Örnek 2 — Soru
$f(x)=\frac12(x_1^2+5x_2^2)$, başlangıç $(1;1)$. Gradyanı, koşul sayısını ve en iyi adımı bul. $\epsilon=0{,}5$ seçilirse ne olur?
:::

::: info Örnek 2 — Cevap
- $g=(x_1;\,5x_2)=(1;5)$, $H=\text{diag}(1,5)$, $\kappa=\mathbf5$
- $\epsilon^*=\frac{1+25}{1\cdot1+5\cdot25}=\frac{26}{126}\approx\mathbf{0{,}206}$
- $\epsilon=0{,}5$: yeni nokta $(0{,}5;\,-1{,}5)$. Kayıp 3'ten **5,75'e çıkar**, çünkü $x_2$ yönünde $\epsilon>2/\lambda_{\max}=0{,}4$.

![Kötü koşullu çanakta gradyan inişinin zikzak yolu ve Newton adımı](./gorseller/00-05-kosul-sayisi.svg)
:::

### Newton yöntemi {#newton}

Taylor açılımının kritik noktasına doğrudan atlar (s. 90):

$$
x^*=x^{(0)}-H^{-1}\nabla_xf(x^{(0)})
$$

Örnek 2'de tek adımda $(0;0)$'a varır, çünkü fonksiyon karesel ve $H$ pozitif tanımlıdır. Eyer noktasının yakınında ise **zararlıdır**: Eyere de atlayabilir. Yalnız gradyan kullanan yöntemler **birinci dereceden**, Hesse kullananlar **ikinci derecedendir**.

Derin öğrenmede genel güvence azdır. **Lipschitz sürekliliği**, $\lvert f(x)-f(y)\rvert\le L\lVert x-y\rVert_2$, zayıf bir güvence verir. **Dışbükey** (*convex*) fonksiyonlarda her yerel en küçük geneldir, ama sinir ağlarının kaybı dışbükey değildir (s. 90–91).

::: tip Alıştırma 1 — Soru
$f(x)=x_1^2-x_2^2$ fonksiyonunun kritik noktasını ve türünü bul. $(0{,}1;\,0{,}1)$ noktasından bir Newton adımı nereye gider? Gradyan inişi ne yapar?
:::

::: details Alıştırma 1 — Cevap
Kritik nokta $(0;0)$, Hesse özdeğerleri 2 ve −2: **eyer noktası**.

Newton adımı: $x_i-\frac{\pm2x_i}{\pm2}=0$, yani **eyere gider**. Gradyan inişi $x_1$'i küçültür, ama $x_2$'yi **büyütür** ve eyerden uzaklaşır.
:::

## Kısıtlı eniyileme {#kisitli}

Bazen $x$'in yalnız bir $S$ kümesinde aranması istenir, örneğin $\lVert x\rVert\le1$. Üç yol vardır (s. 91–94): adımdan sonra $S$'ye izdüşürmek, sorunu kısıtsız bir soruya çevirmek veya **KKT** (*Karush-Kuhn-Tucker*) yaklaşımı.

Kısıtlar $g^{(i)}(x)=0$ ve $h^{(j)}(x)\le0$ ise **genelleştirilmiş Lagrange fonksiyonu**:

$$
L(x,\lambda,\alpha)=f(x)+\sum_i\lambda_ig^{(i)}(x)+\sum_j\alpha_jh^{(j)}(x),\qquad\alpha_j\ge0
$$

**KKT koşulları** en iyi noktada gereklidir:

1. $L$'nin $x$'e göre gradyanı 0'dır.
2. Bütün kısıtlar sağlanır.
3. $\alpha\ge0$ ve $\alpha\odot h(x)=0$ (**tamamlayıcı gevşeklik**).

Üçüncü koşula göre ya çözüm sınırdadır ($h=0$), ya da kısıt etkisizdir ($\alpha=0$).

### Örnek: doğrusal en küçük kareler {#en-kucuk-kareler}

$f(x)=\frac12\lVert Ax-b\rVert_2^2$ için gradyan $\nabla_xf=A^\top(Ax-b)$ ve Hesse $A^\top A$'dır (s. 94).

::: tip Örnek 3 — Soru
$A=[1;2]$, $b=[1;3]$. (a) $x=0$'dan $\epsilon=0{,}1$ ile üç adım at. (b) $x^2\le1$ kısıtı eklenirse çözüm ve çarpan nedir?
:::

::: info Örnek 3 — Cevap
**(a)** $A^\top A=5$ ve $A^\top b=7$, yani gradyan $5x-7$.

$x$: $0\to0{,}7\to1{,}05\to\mathbf{1{,}225}$. Kısıtsız çözüm $7/5=1{,}4$'tür ve [sözde tersle bulunan](./00a-dogrusal-cebir.md#sozde-ters) değerle aynıdır.

**(b)** $1{,}4$ kısıtı bozar, çözüm sınırdadır: $x=\mathbf1$. $L=f+\lambda(x^2-1)$ için $5x-7+2\lambda x=0$, buradan $\lambda=\mathbf1$. Pozitif çarpan kısıtın etkin olduğunu gösterir.
:::

Genel çözüm $x=(A^\top A+2\lambda I)^{-1}A^\top b$'dir. Bu, **$L^2$ düzenlileştirmesiyle aynı biçimdedir**: Norm kısıtı ile ağırlık cezası birbirinin karşılığıdır.

::: tip Alıştırma 2 — Soru
$x+y\ge1$ koşuluyla $x^2+y^2$'yi KKT ile en küçült.
:::

::: details Alıştırma 2 — Cevap
$h=1-x-y\le0$ ve $L=x^2+y^2+\alpha(1-x-y)$. $2x=\alpha$, $2y=\alpha$, yani $x=y$.

$\alpha=0$ olsa $(0;0)$ kısıtı bozardı. Kısıt etkindir: $x=y=\mathbf{0{,}5}$, $\alpha=\mathbf1$.
:::

## Özet {#ozet}

- Softmax'te en büyük girdi çıkarılır, log-softmax tek parça hesaplanır.
- Gradyan inişi en dik iniş yönünde $\epsilon$ büyüklüğünde adım atar.
- Hesse özdeğerlerinin işareti kritik noktanın türünü, büyüklüğü güvenli öğrenme oranını belirler.
- Koşul sayısı büyükse gradyan inişi zikzak çizer. Newton yöntemi eğriliği hesaba katar ama eyere çekilebilir.
- KKT, kısıtları çarpanlarla amaca ekler. Etkin olmayan kısıtın çarpanı 0'dır.

## Kaynaklar

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 4](https://www.deeplearningbook.org/contents/numerical.html), s. 78–95. Örnek 3'ün kurulumu 4.5'ten alınmıştır. Sayılar ve diğer örnekler bu not için yazılmıştır.

## İlgili konular

- [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md)
- [Eniyileme](./04c-eniyileme.md)
- [CMP784 ders dizini](./index.md)
