# CNN görselleştirme ve anlama

Bu sayfa `lec6-understanding_convnets.pdf` sunumunun 5–139. sayfalarını aynı sırayla anlatır. Devamı [Çekişmeli örnekler](./06b-cekismeli-ornekler.md) sayfasındadır.

## Aktarım, değişmezlik ve eşdeğişirlik {#gosterim}

CNN, görüntüyü vektöre çeviren bir **kodlayıcıdır**. Milyonlarca parametre veriden öğrenilir, ama gösterimin "anlamı" açık değildir (s. 5–7).

- Katman yükseldikçe öteleme, ölçek ve döndürmeye karşı çıktı **daha değişmez** olur (s. 9).
- Sandalye görüntülerinde alt katman sağa ve sola bakan sandalyeleri ayrı, üst katman benzer gösterir (s. 10–11).
- İlk katmanlar geneldir; derin ağın son katmanları atılınca genel amaçlı bir kodlayıcı kalır (s. 12–15). Bkz. [aktarımla öğrenme](./05c-aktarimla-ogrenme.md#aktarim).

## Yorumlanabilirlik {#yorumlanabilirlik}

Neden gerekir? (s. 21–25) Modelin doğru nedenle doğru olduğunu denetlemek, modeli iyileştirmek, modelden öğrenmek, bilimde mekanizma bulmak, yasal açıklama yükümlülüğünü karşılamak.

| Yön (s. 17–20, 26–27) | Soru |
| --- | --- |
| **Model çözümlemesi** | Bu sınıfın tipik örneği modele göre nasıldır? |
| **Karar çözümlemesi** | **Bu** görüntü neden böyle sınıflandı? |
| **Veri** | Verinin hangi boyutları görev için önemlidir? |

## Nöron aktivasyonlarını görselleştirmek {#dogrudan-bakmak}

- **İlk katman süzgeçleri** (s. 30–31): Girdi kanalları RGB olduğu için görüntü gibi çizilebilir. Hemen her ağda kenar ve renk lekeleri çıkar.
- **Üst katman süzgeçleri** (s. 32): Girdileri piksel değil öznitelik kanallarıdır, çizimleri yorumlanamaz.
- **En çok uyaran yamalar** (s. 29, 38): Bir katman ve kanal seç, çok görüntü geçir, en yüksek aktivasyonu veren yamaları göster. Örneğin $128\times13\times13$ conv5'in 17. kanalı.
- **Son katmanda en yakın komşu** (s. 33–34): Piksel uzayında komşular renk ve konumca benzer. 4096 boyutlu öznitelik uzayında **anlamca** benzer.
- **t-SNE** (s. 35–37): Yerel uzaklıkları koruyarak 2 boyuta indirir. Yakın noktalar benzerdir, **uzak noktalar arasındaki uzaklık yorumlanmaz**.

## Sınıf aktivasyonlarını görselleştirmek {#onem}

### Örtme {#ortme}

Görüntünün bir bölümü kapatılır, kapatılan kare gezdirilir, sınıf olasılığındaki değişim ısı haritası olarak çizilir (s. 39–41). Olasılığı en çok düşüren bölge en önemlidir. Modelin içini bilmek gerekmez ama her konum için **ayrı ileri geçiş** ister.

### Belirginlik haritası {#belirginlik}

Sınıf puanı $S_c$, görüntü $I_0$ çevresinde birinci dereceden yaklaşıklanır (s. 42–46):

$$
S_c(I)\approx w^\top I+b,\qquad w=\frac{\partial S_c}{\partial I}\Big|_{I_0}
$$

**Belirginlik haritası** (*saliency map*): $M_{ij}=\max_{\text{kanal}}\lvert w_{ij}\rvert$. Tek geri geçiş yeter. **Softmax öncesi** puan kullanılır, çünkü olasılık başka sınıfların puanı düşünce de artar. Harita GrabCut ile birleşince etiketli maske olmadan nesne bölütlenebilir (s. 47).

::: tip Alıştırma 1 — Soru
Örtme ile belirginlik haritasını karşılaştır. $14\times14$ konumlu örtmenin maliyeti nedir?
:::

::: details Alıştırma 1 — Cevap
| | Örtme | Belirginlik |
| --- | --- | --- |
| Maliyet | Konum başına ileri geçiş: $14\cdot14=\mathbf{196}$ | **1** ileri + 1 geri |
| Modelin içi | Gerekmez | Gradyan gerekir |
| Ölçtüğü | Bölgeyi kaldırmanın gerçek etkisi | Çok küçük değişimin etkisi (yerel) |
| Görünüm | Kaba, yumuşak | İnce, gürültülü |
:::

### Güdümlü geri yayılım {#gudumlu}

Ara katmandaki tek nöronun piksellere göre gradyanı alınır. ReLU'larda yalnızca **pozitif** gradyanlar geçirilirse görüntü netleşir (*guided backpropagation*, s. 48–54).

| ReLU'da geri geçiş | Kural |
| --- | --- |
| Olağan | Girdi $>0$ ise geçir |
| Güdümlü | Girdi $>0$ **ve** gradyan $>0$ ise geçir |

Net görünmesi modelin kararını doğru açıkladığı anlamına gelmez.

### Sınıf aktivasyon haritası (CAM) {#cam}

**CAM** (*class activation mapping*, s. 55–63): Son evrişim katmanından sonra global ortalama havuzlama (GAP) ve tek tam bağlı katman varsa toplamların sırası değiştirilebilir:

$$
S_c=\sum_kw_{k,c}\underbrace{\frac1{HW}\sum_{h,w}f_{h,w,k}}_{F_k}=\frac1{HW}\sum_{h,w}\underbrace{\sum_kw_{k,c}f_{h,w,k}}_{M^c_{h,w}}
$$

$M^c$, sınıf puanının konumlara dağılımıdır. **Sınırı:** yalnızca GAP + FC yapısında ve **son** evrişim katmanında kullanılır.

### Grad-CAM {#grad-cam}

**Grad-CAM** (s. 64–70) bunu her katmana ve mimariye genelleştirir:

1. Bir katmanın aktivasyonlarını al: $A\in\mathbb R^{H\times W\times K}$.
2. Gradyanı hesapla: $\frac{\partial S_c}{\partial A}$.
3. Gradyanların global ortalaması ağırlıktır: $\alpha_k=\frac1{HW}\sum_{h,w}\frac{\partial S_c}{\partial A_{h,w,k}}$.
4. Harita: $M^c_{h,w}=\operatorname{ReLU}\big(\sum_k\alpha_kA_{h,w,k}\big)$.

ReLU, sınıfı **destekleyen** bölgeleri tutar; negatifler büyük olasılıkla başka sınıflara aittir. Görüntü altyazısı gibi sınıflandırma dışı modellerde de çalışır.

![Grad-CAM adımları](./gorseller/06-01-grad-cam.svg)

::: tip Alıştırma 2 — Soru
İki kanallı $2\times2$ harita: $A_1=\begin{pmatrix}2&0\\1&0\end{pmatrix}$, $A_2=\begin{pmatrix}0&3\\1&0\end{pmatrix}$. Gradyanlar $\frac{\partial S}{\partial A_1}=\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $\frac{\partial S}{\partial A_2}=\begin{pmatrix}-1&0\\-1&0\end{pmatrix}$. Grad-CAM haritası nedir?
:::

::: details Alıştırma 2 — Cevap
$\alpha_1=1$, $\alpha_2=\frac{-2}4=-0{,}5$.

$$
\operatorname{ReLU}\begin{pmatrix}2&-1{,}5\\0{,}5&0\end{pmatrix}=\begin{pmatrix}\mathbf2&\mathbf0\\\mathbf{0{,}5}&\mathbf0\end{pmatrix}
$$

Karar en çok sol üst köşeye dayanır.
:::

::: tip Alıştırma 3 — Soru
CAM'in, Grad-CAM'in özel hâli olduğunu göster.
:::

::: details Alıştırma 3 — Cevap
GAP + FC yapısında $S_c=\sum_kw_{k,c}\frac1{HW}\sum_{h,w}A_{h,w,k}$. Türev her konumda $\frac{\partial S_c}{\partial A_{h,w,k}}=\frac{w_{k,c}}{HW}$, ortalaması da aynıdır: $\alpha_k=\frac{w_{k,c}}{HW}$. Sabit $\frac1{HW}$ ve ReLU dışında harita CAM'dir.
:::

## Gradyan çıkışı {#gradyan-cikisi}

Geri yayılım "bu görüntünün neresi?" sorusunu yanıtlar. **Gradyan çıkışı** (*gradient ascent*) nöronu en çok uyaran **yapay** görüntüyü üretir (s. 71–72):

$$
I^*=\arg\max_I\;f(I)+R(I)
$$

Görüntü sıfırdan başlar, ağın ağırlıkları **sabittir**, güncellenen pikseldir. Düzenlileştirici $R$ olmazsa sonuç yüksek frekanslı gürültü olur.

- Yalın $R$: $-\lambda\lVert I\rVert_2^2$ (s. 73).
- Daha iyisi: arada Gauss bulanıklığı, küçük değerli ve küçük gradyanlı pikselleri sıfırlama (s. 76).
- **Çok yüzlü** görselleştirme: Bir nöron birden çok görünüşe yanıt verebilir, her biri için ayrı görüntü üretilir (s. 89–90).
- Piksel yerine bir **üretici ağın** gizil kodunu eniyilemek çok daha doğal görüntü verir (s. 121–122).

## Ön görüntüler {#on-goruntu}

Gösterim $\Phi$ **birebir değildir**; farklı görüntüler aynı kodu verebilir. Hangi görüntülerin aynı sayıldığı, gösterimin neyi attığını gösterir (s. 91–92). Verilen kodu üreten görüntü aranır (s. 93–96):

$$
\min_x\;\lVert\Phi(x)-\Phi_0\rVert_2^2+R_{TV}(x)
$$

$R_{TV}$, komşu piksel farklarını cezalandıran **toplam değişim** (*total variation*) terimidir; görüntüyü parçalı düzgün yapar. Alt katmanlardan neredeyse aynı görüntü, üst katmanlardan nesne parçalarının yeri değişmiş görüntüler döner (s. 97–119).

**Ters ağ** (Dosovitskiy ve Brox, s. 120): Kodu görüntüye çeviren devrik evrişimli ağ kareli hatayla eğitilir. En iyi çözüm koşullu beklenen değerdir, $\hat f(\phi_0)=\mathbb E[x\mid\phi=\phi_0]$. Bu yüzden çıktı **bulanıktır**: olası görüntülerin ortalamasıdır.

### Karikatürleştirme {#karikatur}

**Karikatürleştirme** (*DeepDream*, s. 123–125): Başlangıç gürültü değil, görüntünün kendisidir. Katmanın zaten gördüğü örüntüler güçlendirilir: $\min_x-\langle\Phi(x_0),\Phi(x)\rangle+R(x)$.

## Sinirsel sanat: stil aktarımı {#stil}

Ayırt edici ağların süzgeçleri "stili" de yakalar (s. 126–127). $x$ görüntüsü iki hedefe birden yaklaştırılır:

- **İçerik:** Üst katman aktivasyonları içerik görüntüsüyle aynı olsun (ön görüntüdeki gibi).
- **Stil:** **Kanallar arası ilintiler** stil görüntüsüyle aynı olsun. Bu, **Gram matrisidir**: $G_{kk'}=\sum_{h,w}f_{h,w,k}f_{h,w,k'}$.

Konum üzerinden toplandığı için Gram matrisi "ne, nerede" bilgisini atar, "hangi örüntüler birlikte" bilgisini tutar. Yavaş olan bu eniyileme, tek ileri geçişli bir ağla yaklaşıklanabilir (Ulyanov; Johnson).

::: tip Alıştırma 4 — Soru
Bir görüntünün bütün öznitelik konumlarını karıştırırsan Gram matrisi değişir mi? İçerik kaybı?
:::

::: details Alıştırma 4 — Cevap
Gram matrisi **değişmez**, çünkü toplam konum sırasından bağımsızdır. İçerik kaybı konum konum karşılaştırdığı için **artar**. Stil ile içeriğin ayrılabilmesi buna dayanır.
:::

## Özet {#ozet}

- İlk katman süzgeçleri okunur, üstteki okunmaz; onun yerine en çok uyaran yamalara bakılır.
- Örtme: çok ileri geçiş. Belirginlik: tek geri geçiş, $\lvert\partial S_c/\partial I\rvert$.
- CAM: $\sum_kw_{k,c}f_k$, yalnız GAP + FC. Grad-CAM: ağırlık yerine ortalama gradyan, sonra ReLU.
- Gradyan çıkışı pikselleri eğitir; doğal görünüm düzenlileştiriciden gelir.
- Ön görüntü, gösterimin neyi attığını gösterir.
- Stil = Gram matrisi, içerik = aktivasyon.

## Kaynaklar

- `lec6-understanding_convnets.pdf`, s. 5–139. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 9.10](https://www.deeplearningbook.org/contents/convnets.html).
- Karen Simonyan ve diğerleri, [*Deep Inside Convolutional Networks*](https://arxiv.org/abs/1312.6034), 2014. Ramprasaath Selvaraju ve diğerleri, [*Grad-CAM*](https://arxiv.org/abs/1610.02391), 2017.

## İlgili konular

- [Çekişmeli örnekler](./06b-cekismeli-ornekler.md)
- [CNN mimarileri](./05b-cnn-mimarileri.md)
- [GAN uygulamaları](./10b-gan-uygulamalari.md)
- [CMP784 ders dizini](./index.md)
