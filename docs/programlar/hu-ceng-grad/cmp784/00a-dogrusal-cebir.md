# Doğrusal cebir

Bu sayfa *Deep Learning* kitabının 2. bölümünü aynı sırayla özetler. Sayfa numaraları (s.) kitabın çevrim içi sürümüne aittir. Devamı [Olasılık ve bilgi kuramı](./00b-olasilik-ve-bilgi-kurami.md) sayfasındadır.

Sinir ağının bir katmanı matris çarpımıdır, kaybın türevi vektördür, verinin yapısı özdeğerlerde görünür. Bu yüzden derin öğrenmenin dili **doğrusal cebirdir** (*linear algebra*).

## Temel nesneler {#nesneler}

| Nesne | Yazım | Örnek |
| --- | --- | --- |
| Skaler (*scalar*) | $s\in\mathbb R$ | Öğrenme oranı |
| Vektör (*vector*) | $x\in\mathbb R^n$ | Bir örneğin özellikleri |
| Matris (*matrix*) | $A\in\mathbb R^{m\times n}$ | Katman ağırlıkları: $m$ satır, $n$ sütun |
| Tensör (*tensor*) | $A_{i,j,k}$ | Renkli görüntü: kanal × yükseklik × genişlik |

**Devrik** (*transpose*) satırlarla sütunları değiştirir: $(A^\top)_{i,j}=A_{j,i}$. Matrise vektör eklenince vektör her satıra (veya sütuna) kopyalanır. Buna **yayma** (*broadcasting*) denir (s. 29–32).

## Matris çarpımı {#carpim}

$A$ ($m\times n$) ile $B$ ($n\times p$) çarpılabilir, sonuç $m\times p$ olur (s. 32):

$$
C_{i,j}=\sum_k A_{i,k}B_{k,j}
$$

Dağılma ve birleşme özelliği vardır, **değişme özelliği yoktur**: Genelde $AB\ne BA$. Ayrıca $(AB)^\top=B^\top A^\top$. **Öge çarpımı** (*Hadamard product*, $A\odot B$) ayrı bir işlemdir ve aynı boyut ister.

$Ax=b$, her satırı bir denklem olan bir **doğrusal denklem sistemidir**.

::: tip Alıştırma 1 — Soru
Mini yığın $X$ ($32\times100$), ağırlık $W$ ($100\times50$), yanlılık $b$ ($1\times50$). $XW+b$ hangi boyuttadır ve $b$ nasıl eklenir?
:::

::: details Alıştırma 1 — Cevap
$XW$ boyutu $32\times50$'dir. $b$ yayılarak 32 satırın her birine eklenir. Sonuç $\mathbf{32\times50}$: her örnek için 50 birimin girdisi.
:::

## Ters, bağımlılık ve germe {#ters}

**Ters matris** $A^{-1}A=I$ eşitliğini sağlar ve $x=A^{-1}b$ çözümünü verir. Pratikte sayısal hata nedeniyle ters açıkça hesaplanmaz, kuramsal araç olarak kullanılır (s. 34–35).

$Ax=\sum_i x_iA_{:,i}$ yazılırsa çarpım, **sütunların doğrusal birleşimidir**. Buradan (s. 35–37):

- **Germe** (*span*): Bir vektör kümesinin bütün doğrusal birleşimleri. $Ax=b$'nin çözümü, $b$ **sütun uzayındaysa** vardır.
- **Doğrusal bağımsızlık** (*linear independence*): Hiçbir vektör diğerlerinin birleşimi değildir.
- $A^{-1}$'in var olması için $A$ **kare** olmalı ve sütunları bağımsız olmalıdır. Sütunları bağımlı kare matrise **tekil** (*singular*) denir.

Çözüm sayısı 0, 1 veya sonsuzdur. İki çözüm varsa aralarındaki doğrunun her noktası da çözümdür.

## Normlar {#normlar}

**Norm**, vektörün büyüklüğünü ölçer (s. 37–38):

$$
\lVert x\rVert_p=\Big(\sum_i\lvert x_i\rvert^p\Big)^{1/p}
$$

| Norm | Formül | Kullanım |
| --- | --- | --- |
| $L^2$ | $\sqrt{x^\top x}$ | Öklid uzaklığı |
| $L^2$ karesi | $x^\top x$ | Türevi yalın ($2x$). Ağırlık sönümünde kullanılır |
| $L^1$ | $\sum_i\lvert x_i\rvert$ | Sıfır ile sıfıra yakını ayırmak gerektiğinde, seyreklik için |
| $L^\infty$ | $\max_i\lvert x_i\rvert$ | En büyük bileşen. [FGSM](./06b-cekismeli-ornekler.md) saldırısının sınırı |
| Frobenius | $\sqrt{\sum_{i,j}A_{i,j}^2}$ | Matrisin büyüklüğü |

$L^2$ karesi sıfır yakınında çok yavaş büyür, $L^1$ her yerde aynı hızla büyür. "Sıfırdan farklı öge sayısı" bazen $L^0$ diye anılır ama norm değildir: Vektörü $\alpha$ ile çarpmak bu sayıyı değiştirmez.

Nokta çarpımı açıyla da yazılır: $x^\top y=\lVert x\rVert_2\lVert y\rVert_2\cos\theta$.

::: tip Örnek 1 — Soru
(Kitabın resmî alıştırması) $u$ bir **birim vektör**, $x$ herhangi bir nokta. $\alpha u$ doğrusu üzerinde $x$'e en yakın $y$ noktasını bul. Sonucu $x=[2;\,1]$, $u=[0{,}6;\,0{,}8]$ için hesapla.
:::

::: info Örnek 1 — Cevap
$y=\alpha u$ yazıp uzaklığın karesini en küçültürüz:

$$
\lVert x-\alpha u\rVert^2=x^\top x-2\alpha\,x^\top u+\alpha^2
$$

Burada $u^\top u=1$ kullanıldı. Türevi sıfıra eşitleyince $-2x^\top u+2\alpha=0$, yani $\alpha=x^\top u$ ve $\mathbf{y=(x^\top u)\,u}$. Bu işleme **izdüşüm** (*projection*) denir.

Sayılarla: $\alpha=2\cdot0{,}6+1\cdot0{,}8=2$ ve $y=[\mathbf{1{,}2};\,\mathbf{1{,}6}]$. Artık $x-y=[0{,}8;\,-0{,}6]$, $u$'ya diktir: $0{,}8\cdot0{,}6-0{,}6\cdot0{,}8=0$.

![x noktasının u doğrultusundaki izdüşümü](./gorseller/00-01-izdusum.svg)
:::

## Özel matrisler {#ozel-matrisler}

- **Köşegen** (*diagonal*): Yalnız köşegeni doludur. $\text{diag}(v)x=v\odot x$ olduğundan çarpımı ve tersi ucuzdur.
- **Simetrik** (*symmetric*): $A=A^\top$. Uzaklık matrisleri ve çoğu Hesse matrisi böyledir.
- **Dik** (*orthogonal*) matris: Satırları ve sütunları **birimdiktir** (*orthonormal*), $A^\top A=AA^\top=I$. Dolayısıyla $A^{-1}=A^\top$ (s. 38–40).

## Özdeğer ayrışımı {#ozdeger}

$Av=\lambda v$ eşitliğini sağlayan $v\ne0$ **özvektör** (*eigenvector*), $\lambda$ **özdeğerdir** (*eigenvalue*). $A$ bu doğrultuyu döndürmez, yalnızca ölçekler. Gerçel simetrik her matris ayrıştırılabilir (s. 40–42):

$$
A=Q\Lambda Q^\top
$$

$Q$ dik özvektör matrisi, $\Lambda$ köşegen özdeğer matrisidir.

| Özdeğerler | Ad | Sonuç |
| --- | --- | --- |
| Hepsi $>0$ | Pozitif tanımlı (*positive definite*) | $x\ne0$ için $x^\top Ax>0$ |
| Hepsi $\ge0$ | Yarı pozitif tanımlı | $x^\top Ax\ge0$ |
| En az biri 0 | Tekil | Tersi yok |

$\lVert x\rVert_2=1$ iken $x^\top Ax$'in en büyük değeri en büyük özdeğerdir, en küçüğü en küçük özdeğer.

::: tip Örnek 2 — Soru
$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ matrisinin özdeğer ve özvektörlerini bul. Pozitif tanımlı mı?
:::

::: info Örnek 2 — Cevap
$\det(A-\lambda I)=(2-\lambda)^2-1=0$ denkleminden $\lambda_1=\mathbf3$, $\lambda_2=\mathbf1$.

Özvektörler $\frac1{\sqrt2}[1;1]$ ve $\frac1{\sqrt2}[1;-1]$. İkisi diktir ve özdeğerler pozitif olduğu için $A$ **pozitif tanımlıdır**.

![Birim çemberin A altında elipse dönüşmesi](./gorseller/00-02-ozvektorler.svg)
:::

## Tekil değer ayrışımı {#svd}

Özdeğer ayrışımı yalnız kare matrisler içindir. **SVD** (*singular value decomposition*) **her** gerçel matriste vardır (s. 42–43):

$$
A=UDV^\top
$$

$A$ ($m\times n$) için $U$ ($m\times m$) ve $V$ ($n\times n$) dik, $D$ ($m\times n$) köşegendir. $D$'nin köşegeni **tekil değerlerdir**. $U$'nun sütunları $AA^\top$'nin, $V$'ninkiler $A^\top A$'nın özvektörleridir. Sıfırdan farklı tekil değerler, $A^\top A$'nın özdeğerlerinin kareköküdür.

### Moore-Penrose sözde tersi {#sozde-ters}

Kare olmayan matrisin tersi yoktur, yerine **sözde ters** (*pseudoinverse*) kullanılır: $A^+=VD^+U^\top$. $D^+$, sıfır olmayan tekil değerlerin tersini alıp devriğini alarak bulunur (s. 43–44).

- Sütun sayısı satırdan **fazlaysa** $x=A^+y$, çözümler içinde normu en küçük olandır.
- Satır sayısı **fazlaysa** tam çözüm olmayabilir. $A^+y$, $\lVert Ax-y\rVert_2$'yi en küçültür: en küçük kareler çözümü.

::: tip Alıştırma 2 — Soru
$A=\begin{bmatrix}1\\2\end{bmatrix}$, $y=\begin{bmatrix}1\\3\end{bmatrix}$. $Ax=y$'nin tam çözümü var mı? En küçük kareler çözümünü bul.
:::

::: details Alıştırma 2 — Cevap
İlk satır $x=1$, ikinci satır $x=1{,}5$ ister. **Tam çözüm yok.**

$A$'nın sütunu bağımsız olduğundan $A^+=(A^\top A)^{-1}A^\top=\frac15[1\;\;2]$ ve $x=\frac{1+6}{5}=\mathbf{1{,}4}$.
:::

## İz ve determinant {#iz-ve-determinant}

**İz** (*trace*) köşegen toplamıdır: $\text{Tr}(A)=\sum_iA_{i,i}$. Frobenius normu $\lVert A\rVert_F=\sqrt{\text{Tr}(AA^\top)}$ biçiminde yazılır. Çarpımda sıra döndürülebilir: $\text{Tr}(ABC)=\text{Tr}(CAB)=\text{Tr}(BCA)$ (s. 44–45).

**Determinant**, özdeğerlerin çarpımıdır. Mutlak değeri, dönüşümün hacmi kaç kat değiştirdiğini gösterir. 0 ise en az bir boyut ezilmiştir, 1 ise hacim korunur (s. 45).

Örnek 2'deki matriste $\text{Tr}(A)=4=3+1$ ve $\det(A)=3=3\cdot1$.

## Örnek: temel bileşenler çözümlemesi {#pca}

**PCA** (*principal components analysis*), veriyi az kayıpla daha az sayıyla saklar. Kitap bunu yalnız doğrusal cebirle türetir (s. 45–50).

**Kurulum:** $x\in\mathbb R^n$ noktası $c\in\mathbb R^l$ koduna çevrilir, $l<n$. Çözücü doğrusaldır: $g(c)=Dc$. $D$'nin sütunları birimdik seçilir.

1. **En iyi kod:** $\lVert x-Dc\rVert^2=x^\top x-2x^\top Dc+c^\top c$ ifadesinin $c$'ye göre türevi sıfırlanınca $c=D^\top x$ bulunur. Bu, Örnek 1'deki izdüşümün çok boyutlu hâlidir.
2. **Yeniden kurma:** $r(x)=DD^\top x$.
3. **En iyi $D$:** $l=1$ için bütün noktalardaki toplam hata en küçültülür:

$$
d^*=\arg\min_d\lVert X-Xdd^\top\rVert_F^2=\arg\max_d\text{Tr}(d^\top X^\top Xd)\quad\text{koşul: }d^\top d=1
$$

Çözüm, $X^\top X$'in **en büyük özdeğerine** ait özvektördür. Genel $l$ için en büyük $l$ özdeğerin özvektörleri alınır.

::: tip Örnek 3 — Soru
Ortalaması sıfır dört nokta: $(2,1)$, $(1,2)$, $(-1,-2)$, $(-2,-1)$. Tek boyuta indiren PCA doğrultusunu bul, $(2,1)$ noktasını kodla ve geri kur.
:::

::: info Örnek 3 — Cevap
$X^\top X=\begin{bmatrix}10&8\\8&10\end{bmatrix}$, özdeğerleri **18** ve **2**. En büyüğünün özvektörü $d=\frac1{\sqrt2}[1;1]$.

- Kod: $c=d^\top x=\frac{2+1}{\sqrt2}\approx\mathbf{2{,}12}$
- Geri kurma: $cd=[\mathbf{1{,}5};\,\mathbf{1{,}5}]$
- Korunan değişim: $\frac{18}{18+2}=\mathbf{\%90}$

![Dört nokta ve birinci temel bileşen](./gorseller/00-03-pca.svg)
:::

::: tip Alıştırma 3 — Soru
Veri ortalaması sıfırlanmadan PCA uygulanırsa ne ters gider?
:::

::: details Alıştırma 3 — Cevap
$X^\top X$ kovaryansla orantılı olmaktan çıkar. İlk özvektör, değişimin en çok olduğu doğrultu yerine çoğunlukla **ortalamaya** doğru bakar. Bu yüzden önce ortalama çıkarılır.
:::

## Özet {#ozet}

- Katman hesabı matris çarpımıdır. Boyutlar $(m\times n)(n\times p)=m\times p$ kuralıyla denetlenir.
- $L^2$ büyük değerleri, $L^1$ sıfırdan uzaklaşmayı cezalandırır. $L^1$ seyreklik sağlar.
- Birim vektöre izdüşüm: $(x^\top u)u$.
- Simetrik matris $Q\Lambda Q^\top$ biçiminde ayrışır. Özdeğerlerin işareti tanımlılığı verir.
- SVD her matriste vardır. Sözde ters en küçük kareler çözümünü verir.
- PCA, $X^\top X$'in en büyük özdeğerli özvektörlerine izdüşümdür.

## Kaynaklar

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 2](https://www.deeplearningbook.org/contents/linear_algebra.html), s. 29–50. PCA türetimi 2.12'den özetlenmiştir.
- Örnek 1, kitabın [2. bölüm alıştırmasından](https://www.deeplearningbook.org/linear_algebra.pdf) uyarlanmıştır (Ian Goodfellow, 13 Temmuz 2016, [BSD 3-Clause](https://github.com/goodfeli/dlbook_exercises/blob/master/LICENSE)). Sayısal kısmı, diğer örnekler ve alıştırmalar bu not için yazılmıştır.

## İlgili konular

- [Olasılık ve bilgi kuramı](./00b-olasilik-ve-bilgi-kurami.md)
- [Sayısal hesaplama](./00c-sayisal-hesaplama.md)
- [Otokodlayıcılar](./09a-otokodlayicilar.md)
- [CMP784 ders dizini](./index.md)
