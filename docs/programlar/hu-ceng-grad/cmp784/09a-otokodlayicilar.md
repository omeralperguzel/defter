# Üretici modeller ve otokodlayıcılar

Bu sayfa `lec9-generative-models-part1.pdf` sunumunun 4–100. sayfalarını aynı sırayla anlatır. Devamı [Özbağlanımlı modeller](./09b-ozbaglanimli-modeller.md) sayfasındadır.

## Gözetimli ve gözetimsiz öğrenme {#gozetimsiz}

| | Gözetimli | Gözetimsiz |
| --- | --- | --- |
| Veri | $(x,y)$ | Yalnızca $x$ |
| Amaç | $x\to y$ fonksiyonu | Verinin gizli yapısı |
| Örnek | Sınıflandırma, tespit, bölütleme, altyazı | Kümeleme, boyut indirgeme, öznitelik öğrenme, yoğunluk kestirimi |

(s. 4–14)

## Ayırt edici ve üretici modeller {#uretici-ayirt-edici}

Yoğunluk fonksiyonu normalleştirilmiştir, $\int p(x)\,dx=1$; bu yüzden değerler olasılık kütlesi için **yarışır**. Fark, **neyin** yarıştığıdır (s. 15–29):

| Model | Öğrendiği | Yarışan | Ne yapılır? |
| --- | --- | --- | --- |
| **Ayırt edici** (*discriminative*) | $p(y\mid x)$ | Aynı görüntünün etiketleri | Etiketleme, etiketli öznitelik öğrenme |
| **Üretici** (*generative*) | $p(x)$ | Bütün görüntüler | Aykırıyı bulma, etiketsiz öznitelik, **örnekleme** |
| **Koşullu üretici** | $p(x\mid y)$ | Aynı etiketli görüntüler | Aykırıyı reddederek etiketleme, etikete göre üretme |

Ayırt edici model anlamsız girdiyi **reddedemez**: kedi–köpek sınıflandırıcısı soyut bir desene de olasılık dağıtır. Üretici model ona düşük $p(x)$ verir. Bayes kuralı üçünü bağlar:

$$
p(x\mid y)=\frac{p(y\mid x)}{p(y)}\,p(x)
$$

Ayırt edici model, koşulsuz üretici model ve etiket önseli birlikte koşullu üretici modeli verir.

::: tip Alıştırma 1 — Soru
Sınıflandırıcı bir gürültü görüntüsüne "kedi, 0,98" diyor. $p(x)$ bilinseydi ne yapılabilirdi?
:::

::: details Alıştırma 1 — Cevap
$p(y\mid x)$ yalnızca etiketler arasında normalleştirilir, $x$'in olağan olup olmadığını söylemez. $p(x)$ eşiğin altındaysa girdi **aykırı** sayılıp reddedilirdi. Uyarı: Gerçek derin üretici modellerin $p(x)$'i de aykırı veride güvenilmez olabilir.
:::

## Üretici modelleme {#uretici-modelleme}

Üretici modelden iki şey beklenir (s. 31): **örnekleme** ($x\sim p$ gerçek görünsün) ve **yoğunluk kestirimi** (gerçek $x$'e yüksek $p$). Kullanımları: görüntü, ses, video ve metin üretimi, kayıpsız ve kayıplı sıkıştırma, sonraki görevler için gösterim (s. 32–57).

## Neden gözetimsiz öğrenme? {#gizli-etkenler}

- $Y$, $X$'in **nedenlerinden** biriyse $p(x)$'in en iyi modeli $Y$'yi gizli etken olarak içermek zorundadır (s. 59). Üç kümeli karışım öğrenildikten sonra sınıf başına **tek** etiketli örnek yeter (s. 60).
- **Çözük gösterim** (*disentangling*, s. 61): Etkenleri atmak yerine hepsini ayrı eksenlerde tut.
- **Boyut laneti** (s. 62): Verinin ortam boyutu yüksek, **içkin boyutu** düşüktür (manifold varsayımı).

### Üretici modellerin soy ağacı {#soy-agaci}

| Aile (s. 63) | Yoğunluk | Örnek |
| --- | --- | --- |
| Olasılıksal olmayan | – | Seyrek kodlama, otokodlayıcı |
| Açık, **hesaplanabilir** | Tam $p(x)$ | NADE, PixelRNN, akış modelleri |
| Açık, **hesaplanamayan** | Yaklaşık (alt sınır) | VAE, Boltzmann makinesi |
| **Örtük** | Yok, yalnız örnek | GAN |

## Seyrek kodlama {#seyrek-kodlama}

**Seyrek kodlama** (*sparse coding*, Olshausen ve Field 1996) her örneği sözlükteki az sayıda temelin toplamı olarak yazar (s. 65–69):

$$
\min_{a,\phi}\sum_{n}\Big\lVert x_n-\sum_{k=1}^{K}a_{nk}\phi_k\Big\rVert_2^2+\lambda\sum_n\sum_k\lvert a_{nk}\rvert
$$

İlk terim yeniden kurma hatası, ikincisi seyreklik cezasıdır. **Dönüşümlü** çözülür: $\phi$ sabitken $a$ bir Lasso problemidir; $a$ sabitken $\phi$ dışbükey karesel programdır. Sınamada sözlük sabittir ama yeni yama için $a$ **yine eniyilemeyle** bulunur.

Doğal görüntü yamalarında temeller **kenar algılayıcı** olur; beynin V1 nöronlarına benzer (s. 72–73).

Kod çözme $x'=g(a)$ **açık ve doğrusal**, kodlama $a=f(x)$ **örtük ve doğrusal değildir** (s. 74–75). Gösterim seyrek ve **aşırı tamdır** ($K>D$).

::: tip Alıştırma 2 — Soru
Tek temel $\phi=1$, $x=2$. $\min_a(x-a)^2+\lambda\lvert a\rvert$ çözümünü $\lambda=1$ ve $\lambda=5$ için bul.
:::

::: details Alıştırma 2 — Cevap
$a>0$ için türev $-2(x-a)+\lambda=0$, $a=x-\frac\lambda2$. Negatif çıkarsa çözüm 0'dır (yumuşak eşikleme).

$\lambda=1$: $a=\mathbf{1{,}5}$. $\lambda=5$: $2-2{,}5<0$, $a=\mathbf0$. L1 cezası katsayıyı **tam sıfır** yapabilir.
:::

## Otokodlayıcı {#otokodlayici}

**Otokodlayıcı** (*autoencoder*) girdisini çıktıda yeniden kurmayı öğrenir (s. 76–80):

$$
h(x)=\sigma(b+Wx),\qquad \hat x=\sigma(c+W^*h(x))
$$

$W^*=W^\top$ seçilirse **bağlı ağırlık** (*tied weights*) olur. Seyrek kodlamadan farkı, kodlayıcının da tek ileri geçişlik **açık** bir fonksiyon olmasıdır.

![Otokodlayıcı ve kısıt seçenekleri](./gorseller/09-01-otokodlayici.svg)

**Kısıt şarttır.** Yoksa ağ özdeşliği öğrenir ve kod işe yaramaz. Kısıtlar: dar orta katman (*undercomplete*), seyreklik, gürültü.

| Girdi | Kayıp (s. 81) |
| --- | --- |
| İkili | $-\sum_k\big(x_k\log\hat x_k+(1-x_k)\log(1-\hat x_k)\big)$ |
| Gerçek değerli | $\frac12\sum_k(\hat x_k-x_k)^2$, çıktı doğrusal |

**PCA ile ilişkisi** (s. 82): Gizli ve çıktı katmanları doğrusal, kayıp kareli hataysa $K$ gizli birim ilk $K$ temel bileşenin **gerdiği uzayı** öğrenir; ağırlık vektörleri dik olmak zorunda değildir. Doğrusal olmayan birimler PCA'nın doğrusal olmayan genellemesini verir.

::: tip Alıştırma 3 — Soru
$x=(1,0,1)$, $\hat x=(0{,}9;\,0{,}2;\,0{,}7)$. İkili yeniden kurma kaybını hesapla.
:::

::: details Alıştırma 3 — Cevap
$-\ln0{,}9-\ln0{,}8-\ln0{,}7=0{,}105+0{,}223+0{,}357=\mathbf{0{,}685}$.
:::

## Gürültü gideren otokodlayıcı {#gurultu-gideren}

*Denoising autoencoder* (s. 83–86): Girdi bozulur ($\tilde x$; elemanlar $\nu$ olasılıkla sıfırlanır ya da Gauss gürültüsü eklenir), kayıp **temiz** girdiyle hesaplanır:

$$
\tilde x\sim p(\tilde x\mid x),\qquad \min\;\ell\big(x,\,g(f(\tilde x))\big)
$$

Özdeşlik artık çözüm değildir. Ağ eksik parçayı ötekilerden tahmin etmek için verinin yapısını öğrenmek zorundadır. Bozma arttıkça süzgeçler daha büyük ve belirgin yapılar yakalar. Bu fikir [difüzyon modellerinin](./11c-difuzyon-modelleri.md) ve [MAE'nin](./12b-karsitsal-ogrenme-mae-ve-clip.md) temelidir.

::: tip Alıştırma 4 — Soru
Gizli katmanı girdisinden geniş (aşırı tam) bir otokodlayıcı neden yine de işe yarayabilir?
:::

::: details Alıştırma 4 — Cevap
Boyut tek kısıt değildir. Seyreklik cezası her örnekte az sayıda birimin etkin olmasını, girdi gürültüsü ise bozulmuş girdiden temizini bulmayı ister. İkisi de özdeşliği **pahalı veya yetersiz** kılar.
:::

## Öngörücü seyrek ayrıştırma {#psd}

*Predictive sparse decomposition* (s. 87–88), seyrek kodlamaya hızlı bir kodlayıcı ekler:

$$
\min_{D,W,z}\lVert Dz-x\rVert_2^2+\lambda\lVert z\rVert_1+\lVert\sigma(Wx)-z\rVert_2^2
$$

Eğitimden sonra kod, eniyileme yapmadan $\sigma(Wx)$ ile bulunur.

## Yığılmış otokodlayıcı {#yigilmis}

**Yığılmış** (*stacked*, s. 89–94): Katmanlar **açgözlü** biçimde sırayla eğitilir; her katman alttakinin kodunu yeniden kurar. Sonra kod çözücüler atılır, kodlayıcı yığını etiketlerle **ince ayar** görür. Bugünkü ön eğitimin atasıdır; ReLU, iyi başlatma ve BN ile katman katman eğitim gereksizleşti.

## Derin otokodlayıcı ve anlamsal karma {#derin-otokodlayici}

**Derin otokodlayıcı** (Hinton ve Salakhutdinov 2006, s. 95–99): $25\times25$ yüz yamalarını 2000–1000–500–30 katmanlarıyla 30 sayıya indirir; yeniden kurma 30 boyutlu PCA'dan belirgin biçimde iyidir. **Anlamsal karma** (*semantic hashing*): Belge 20 bitlik koda çevrilir, benzer belgeler komşu adreslerde durur ve aramasız bulunur.

## Özet {#ozet}

- Ayırt edici $p(y\mid x)$, üretici $p(x)$, koşullu üretici $p(x\mid y)$. Üretici model girdiyi reddedebilir.
- Seyrek kodlama: doğrusal kod çözme, eniyilemeyle kodlama, L1.
- Otokodlayıcı kısıtsız bırakılırsa özdeşliği öğrenir.
- Doğrusal otokodlayıcı ≈ PCA alt uzayı.
- Gürültü gideren otokodlayıcı bozuktan temizi üretir.
- Otokodlayıcı üretici model değildir: gizil uzaydan örneklemenin yolu yoktur. [VAE](./11a-vae.md) bunu çözer.

## Kaynaklar

- `lec9-generative-models-part1.pdf`, s. 4–100. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 13.4](https://www.deeplearningbook.org/contents/linear_factors.html), [Bölüm 14](https://www.deeplearningbook.org/contents/autoencoders.html), [Bölüm 15](https://www.deeplearningbook.org/contents/representation.html).
- Pascal Vincent ve diğerleri, *Extracting and Composing Robust Features with Denoising Autoencoders*, ICML 2008.

## İlgili konular

- [Özbağlanımlı modeller](./09b-ozbaglanimli-modeller.md)
- [Doğrusal cebir](./00a-dogrusal-cebir.md)
- [VAE](./11a-vae.md)
- [CMP784 ders dizini](./index.md)
