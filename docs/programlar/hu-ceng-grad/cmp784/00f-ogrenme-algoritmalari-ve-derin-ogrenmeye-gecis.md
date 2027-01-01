# Öğrenme algoritmaları ve derin öğrenmeye geçiş

Bu sayfa *Deep Learning* kitabının 5.7–5.11 bölümlerini özetler ve [bütün 5. bölümü toparlayan tabloyla](#bolum-5-ozeti) biter. Sayfa numaraları (s.) kitabın çevrim içi sürümüne aittir.

## Denetimli yöntemler {#denetimli}

### Lojistik regresyon {#lojistik}

Olasılık 0 ile 1 arasında olmalıdır. Doğrusal çıktı sigmoidden geçirilir (s. 138):

$$
p(y=1\mid x;\theta)=\sigma(\theta^\top x)
$$

Adı regresyon olsa da **sınıflandırıcıdır**. Kapalı çözümü yoktur, negatif log olabilirlik gradyan inişiyle küçültülür.

### Destek vektör makinesi ve çekirdek yöntemi {#svm}

**SVM** (*support vector machine*) olasılık değil sınıf verir: $w^\top x+b$ pozitifse bir sınıf, negatifse öbürü (s. 139–141). $w$ örneklerin birleşimi olarak yazılınca yalnız nokta çarpımları kalır. Bunların yerine bir **çekirdek** (*kernel*) konur:

$$
f(x)=b+\sum_i\alpha_i\,k(x,x^{(i)}),\qquad k(x,x')=\phi(x)\cdot\phi(x')
$$

**Çekirdek hilesi** (*kernel trick*) iki şey kazandırır: $x$'e göre doğrusal olmayan model dışbükey eniyilemeyle öğrenilir ve $\phi(x)$ hiç hesaplanmaz. En yaygın çekirdek Gauss'tur (*RBF*), bir tür **şablon eşlemedir**.

$\alpha_i\ne0$ olan örneklere **destek vektörü** denir, tahmin için yalnız onlar gerekir. Zayıf yanı, eğitim maliyetinin veri sayısıyla hızla artmasıdır.

::: tip Örnek 1 — Soru
$k(x,z)=(x^\top z)^2$ ve $\phi(x)=(x_1^2;\,\sqrt2x_1x_2;\,x_2^2)$. $x=(1;2)$, $z=(3;1)$ için iki yolun eşitliğini göster.
:::

::: info Örnek 1 — Cevap
- Çekirdekle: $(3+2)^2=\mathbf{25}$
- Açık yolla: $\phi(x)=(1;\,2\sqrt2;\,4)$, $\phi(z)=(9;\,3\sqrt2;\,1)$, çarpım $9+12+4=\mathbf{25}$

Çekirdek 2 boyutta çalışır. RBF'de $\phi$ sonsuz boyutludur, ama $k$ yine tek işlemdir.
:::

### En yakın komşu ve karar ağacı {#knn-ve-agac}

- **$k$ en yakın komşu** (*k-NN*): Eğitim yoktur, test anında en yakın $k$ örneğe bakılır. Kapasitesi yüksektir. Sonsuz veride 1-NN'in hatası Bayes hatasının **iki katını** aşmaz. Zayıf yanları test maliyeti ve hangi özelliğin önemli olduğunu öğrenememesidir (s. 141–142).
- **Karar ağacı** (*decision tree*): Girdi uzayını eksenlere paralel bölgelere ayırır, her yaprağa bir çıktı verir. $x_1>x_2$ gibi eğik bir sınırı çok sayıda basamakla taklit eder (s. 142).

## Denetimsiz yöntemler {#denetimsiz}

Amaç verinin **yalın bir gösterimini** bulmaktır. Üç yalınlık ölçütü vardır: düşük boyut, seyreklik, bileşenlerin bağımsızlığı (s. 142–145).

- **PCA:** Veriyi, bileşenleri **ilintisiz** (*decorrelated*) olacak biçimde döndürür: $z=W^\top x$ için $\text{Var}[z]$ köşegendir. İlintisizlik bağımsızlıktan zayıftır, doğrusal olmayan ilişkiler kalabilir (s. 145–148). Türetimi [doğrusal cebir](./00a-dogrusal-cebir.md#pca) sayfasındadır.
- **$k$-ortalama** (*k-means*): Her örneği $k$ merkezden en yakınına bağlar. Gösterimi one-hot'tır, yani uç noktada bir seyrek koddur (s. 148–149).

$k$-ortalama iki adımı yineler: (1) her örnek en yakın merkeze atanır, (2) her merkez, örneklerinin ortalamasına taşınır.

::: tip Örnek 2 — Soru
Noktalar 1, 2, 8, 9 ve başlangıç merkezleri 1 ile 2. $k$-ortalamayı yakınsayana dek yürüt.
:::

::: info Örnek 2 — Cevap
| Tur | Küme 1 | Küme 2 | Yeni merkezler |
| --- | --- | --- | --- |
| 1 | 1 | 2, 8, 9 | 1; 6,33 |
| 2 | 1, 2 | 8, 9 | 1,5; 8,5 |
| 3 | 1, 2 | 8, 9 | değişmez |

Sonuç başlangıca bağlı olabilir. Ayrıca kümelemenin tek "doğru" cevabı yoktur: Kırmızı araba, kırmızı kamyon, gri araba ve gri kamyon renge göre de türe göre de ikiye ayrılabilir. **Dağıtık gösterim** iki özelliği birden tutar.
:::

## Stokastik gradyan inişi {#sgd}

Kayıp örneklerin ortalamasıdır, tam gradyan $O(m)$ işlem ister. **SGD** (*stochastic gradient descent*) gradyanın bir beklenen değer olduğunu kullanır ve küçük bir **mini yığından** kestirir (s. 149–151):

$$
g=\frac1{m'}\nabla_\theta\sum_{i=1}^{m'}L(x^{(i)},y^{(i)},\theta),\qquad\theta\leftarrow\theta-\epsilon g
$$

$m'$ eğitim kümesi büyüse de sabit kalabilir. Böylece **adım başına maliyet veri sayısından bağımsızdır**. Çekirdek yöntemlerinde ise $m\times m$ çekirdek matrisi gerekir. Derin öğrenmenin büyük veride öne geçmesinin bir nedeni budur.

## Algoritmanın yapı taşları {#tarif}

Hemen her öğrenme algoritması dört parçadan kurulur (s. 151–152):

| Parça | Doğrusal regresyon | Derin sınıflandırıcı |
| --- | --- | --- |
| Veri | $X$, $y$ | Görüntüler, etiketler |
| Maliyet | Gauss negatif log olabilirliği | Çapraz entropi + ağırlık sönümü |
| Eniyileme | Normal denklemler | SGD, [Adam](./04c-eniyileme.md) |
| Model | $w^\top x+b$ | CNN, Transformer |

Parçalar büyük ölçüde bağımsız değiştirilebilir. Model doğrusal olmaktan çıkınca maliyet genellikle dışbükeyliğini yitirir ve yinelemeli eniyileme gerekir.

## Derin öğrenmeyi doğuran zorluklar {#zorluklar}

### Boyut laneti {#boyut-laneti}

Her eksen 10 parçaya bölünürse bölge sayısı 1 boyutta 10, 2 boyutta 100, $d$ boyutta $10^d$ olur. Örnekler bölgelerin çok azına düşer (**boyut laneti**, *curse of dimensionality*, s. 152–154).

### Yerel sabitlik yetmez {#yerel-sabitlik}

Klasik yöntemler **düzgünlük** varsayar: $f(x+\epsilon)\approx f(x)$. $k$-NN, RBF çekirdeği ve karar ağacı böyledir. Bunlarla $O(k)$ bölgeyi ayırmak için $O(k)$ örnek gerekir (s. 154–157).

Dama tahtası gibi çok bölgeli ama **düzenli** bir fonksiyonda yerel yöntem görmediği kareyi bilemez. Derin öğrenme ek bir varsayım getirir: Veri, **ögelerin hiyerarşik birleşiminden** doğmuştur. Uygun koşullarda $O(k)$ örnekle $O(2^k)$ bölge ayrılabilir.

### Manifold öğrenme {#manifold}

**Manifold**, yüksek boyutlu uzayın içinde, yerel olarak düşük boyutlu görünen bağlantılı bölgedir (s. 157–162). **Manifold varsayımı** iki gözleme dayanır:

1. Rastgele pikseller neredeyse hiç görüntüye benzemez. Gerçek veri uzayın küçük bir bölümünde **yoğunlaşır**.
2. Örnekler birbirine **sürekli dönüşümlerle** bağlanır: Işığı azalt, nesneyi döndür.

![İki boyutlu uzayda tek boyutlu bir manifold](./gorseller/00-08-manifold.svg)

Bu varsayım [otokodlayıcıların](./09a-otokodlayicilar.md), [GAN'ların](./10a-gan-temelleri.md) ve gizil uzayda gezinmenin gerekçesidir.

::: tip Alıştırma 1 — Soru
Hangi uzayda $k$-NN daha iyi çalışır: ham piksellerde mi, eğitilmiş bir CNN'in son katman özelliklerinde mi? Manifold varsayımıyla açıkla.
:::

::: details Alıştırma 1 — Cevap
**CNN özelliklerinde.** Piksel uzayında Öklid uzaklığı manifold boyunca değil, boşluktan ölçülür. Bir piksellik kayma bile büyük uzaklık yaratır. CNN, manifoldu düzleştirip aynı anlamdaki örnekleri yakınlaştırır.
:::

## 5. bölümün özeti {#bolum-5-ozeti}

| Kavram | Ana formül veya fikir | Ne işe yarar? | Derste nerede? |
| --- | --- | --- | --- |
| [Görev, başarım, deneyim](./00d-ogrenme-kapasite-ve-kestirim.md#ogrenme-algoritmasi) | $T$, $P$, $E$ | Öğrenmeyi tanımlar | [Lec2](./02a-ogrenme-ve-dogrusal-siniflandirma.md) |
| [Doğrusal regresyon](./00d-ogrenme-kapasite-ve-kestirim.md#dogrusal-regresyon) | $w=(X^\top X)^{-1}X^\top y$ | En yalın tam örnek | [Lec2](./02b-regresyon-genelleme-ve-mle.md) |
| [Kapasite](./00d-ogrenme-kapasite-ve-kestirim.md#kapasite) | Eksik uyum ↔ aşırı uyum | Model boyu seçimi | [Lec2](./02b-regresyon-genelleme-ve-mle.md), [Lec4](./04b-duzenlilestirme.md) |
| [Bedava yemek yok](./00d-ogrenme-kapasite-ve-kestirim.md#nfl) | Ortalamada herkes eşit | Varsayım gereğini gösterir | [Lec5: evrişimin varsayımları](./05a-evrisim-katmani.md) |
| [Düzenlileştirme](./00d-ogrenme-kapasite-ve-kestirim.md#duzenlilestirme) | $J+\lambda w^\top w$ | Genelleme hatasını azaltır | [Lec4](./04b-duzenlilestirme.md) |
| [Doğrulama kümesi](./00d-ogrenme-kapasite-ve-kestirim.md#dogrulama) | Eğitim / doğrulama / test | Üst parametre seçer | [Lec4](./04c-eniyileme.md) |
| [Yanlılık ve varyans](./00d-ogrenme-kapasite-ve-kestirim.md#yanlilik-varyans) | MSE = yanlılık² + varyans | Hatanın kaynağını ayırır | [Lec2](./02b-regresyon-genelleme-ve-mle.md) |
| [MLE](./00e-olabilirlik-ve-bayesci-ogrenme.md#mle) | $\arg\max\sum\log p$ | Kayıp fonksiyonu üretir | Bütün dersler |
| [MAP ve Bayes](./00e-olabilirlik-ve-bayesci-ogrenme.md#map) | log olabilirlik + log önsel | Cezayı önselle açıklar | [Lec11: VAE](./11a-vae.md) |
| [Çekirdek yöntemi](#svm) | $b+\sum\alpha_ik(x,x^{(i)})$ | Doğrusal olmayan sınır | [Lec2](./02b-regresyon-genelleme-ve-mle.md) |
| [PCA, $k$-ortalama](#denetimsiz) | Düşük boyut, one-hot kod | Gösterim öğrenme | [Lec9](./09a-otokodlayicilar.md), [Lec11: VQ-VAE](./11b-vq-vae.md) |
| [SGD](#sgd) | $\theta\leftarrow\theta-\epsilon g$ | Büyük veride eğitim | [Lec3](./03a-algilayici-ve-mlp.md), [Lec4](./04c-eniyileme.md) |
| [Boyut laneti](#boyut-laneti) | $10^d$ bölge | Yerel yöntemlerin sınırı | [Lec9](./09a-otokodlayicilar.md) |
| [Manifold](#manifold) | Veri düşük boyutta yoğunlaşır | Gizil uzayın gerekçesi | [Lec9](./09a-otokodlayicilar.md)–[11](./11a-vae.md) |

## Özet {#ozet}

- Klasik yöntemler doğrusal sınır, çekirdek, komşuluk veya eksen bölmesi kullanır.
- Algoritma = veri + maliyet + eniyileme + model.
- SGD'nin adım maliyeti veri sayısından bağımsızdır.
- Yerel düzgünlük yüksek boyutta yetmez. Derin öğrenme hiyerarşik birleşim ve manifold varsayımlarını ekler.

## Kaynaklar

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 5](https://www.deeplearningbook.org/contents/ml.html), s. 137–162. Renkli araç ve dama tahtası örnekleri kitaptandır. Sayısal örnekler ve alıştırma bu not için yazılmıştır.

## İlgili konular

- [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md)
- [Derin öğrenmeye giriş](./01-derin-ogrenmeye-giris.md)
- [CMP784 ders dizini](./index.md)
