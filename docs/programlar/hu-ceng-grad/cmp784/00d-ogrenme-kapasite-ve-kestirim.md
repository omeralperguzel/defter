# Öğrenme, kapasite ve kestirim

Bu sayfa *Deep Learning* kitabının 5. bölümünün ilk yarısını (5.1–5.4) özetler. Sayfa numaraları (s.) kitabın çevrim içi sürümüne aittir. Devamı [Olabilirlik ve Bayesçi öğrenme](./00e-olabilirlik-ve-bayesci-ogrenme.md) sayfasındadır.

## Öğrenme algoritması {#ogrenme-algoritmasi}

Mitchell'in tanımı: Bir program, **görev** $T$'deki **başarımı** $P$, **deneyim** $E$ ile artıyorsa öğreniyordur (s. 97).

| Öge | Soru | Örnekler |
| --- | --- | --- |
| Görev $T$ (s. 97–101) | Ne yapılacak? | Sınıflandırma, regresyon, çeviri, aykırılık bulma, örnek üretme, gürültü giderme, yoğunluk tahmini |
| Başarım $P$ (s. 101–102) | Nasıl ölçülecek? | Doğruluk, hata oranı, ortalama log olasılık. Her zaman **görülmemiş** veride ölçülür |
| Deneyim $E$ (s. 102–105) | Ne görülecek? | Etiketli veya etiketsiz veri kümesi, ortamla etkileşim |

- **Denetimsiz** (*unsupervised*) öğrenme $p(x)$'i veya yapısını öğrenir.
- **Denetimli** (*supervised*) öğrenme etiketli örneklerden $p(y\mid x)$'i öğrenir.
- **Pekiştirmeli** (*reinforcement*) öğrenmede veri sabit değildir, kararlar sonraki veriyi etkiler.

İlk ikisinin sınırı kesin değildir. Zincir kuralıyla $p(x)$ koşullu tahminlere bölünebilir, $p(y\mid x)$ de $p(x,y)$'den bulunabilir.

Veri **tasarım matrisinde** (*design matrix*) tutulur: $X\in\mathbb R^{m\times n}$, satırlar örnek, sütunlar özellik.

### Örnek: doğrusal regresyon {#dogrusal-regresyon}

Tahmin $\hat y=w^\top x$, ölçü ortalama karesel hatadır (*mean squared error*, MSE) (s. 105–108):

$$
\text{MSE}=\frac1m\lVert Xw-y\rVert_2^2
$$

Gradyan sıfırlanınca **normal denklemler** çıkar:

$$
w=(X^\top X)^{-1}X^\top y
$$

Yanlılık $b$, girdiye hep 1 olan bir özellik eklenerek aynı biçimde öğrenilir. Buradaki yanlılık (*bias*), aşağıdaki **istatistiksel yanlılıkla** aynı şey değildir.

::: tip Örnek 1 — Soru
$x=(1;2;3)$, $y=(2;3;5)$. Yanlılık terimi olmadan $w$'yi ve eğitim MSE'sini bul.
:::

::: info Örnek 1 — Cevap
$X^\top X=1+4+9=14$ ve $X^\top y=2+6+15=23$. $w=23/14\approx\mathbf{1{,}643}$.

Artıklar: $0{,}357$; $-0{,}286$; $0{,}071$. MSE $=\frac{0{,}128+0{,}082+0{,}005}{3}\approx\mathbf{0{,}071}$.
:::

## Kapasite, aşırı uyum ve eksik uyum {#kapasite}

Makine öğrenmesini eniyilemeden ayıran hedef **genellemedir** (*generalization*): Eğitimde görülmeyen veride iyi olmak. Eğitim hatası ile test hatasının ilişkilendirilebilmesi için örneklerin **bağımsız ve aynı dağılımdan** (*i.i.d.*) geldiği varsayılır (s. 108–109).

İki ayrı iş vardır:

1. Eğitim hatasını küçültmek. Başarılamazsa **eksik uyum** (*underfitting*).
2. Eğitim ile test hatası **arasındaki farkı** küçültmek. Başarılamazsa **aşırı uyum** (*overfitting*).

**Kapasite** (*capacity*), modelin uydurabildiği fonksiyonların genişliğidir. Örneğin polinomun derecesi artınca **hipotez uzayı** (*hypothesis space*) büyür (s. 109–113).

![Kapasite arttıkça eğitim ve genelleme hatası](./gorseller/00-06-kapasite-egrisi.svg)

- **Gösterim kapasitesi**, ailenin içerdiği fonksiyonlardır. **Etkin kapasite**, eniyileyicinin gerçekten bulabildikleridir ve daha küçük olabilir.
- **Occam'ın usturası:** Gözlemi eşit açıklayan hipotezlerden yalın olanı seçilir.
- **VC boyutu**, ikili sınıflandırıcının her etiketlemesini ayırabildiği en büyük nokta sayısıdır. Kuramsal sınırlar derin ağlarda çok gevşektir.
- **Parametrik olmayan** modelin (örneğin en yakın komşu) kapasitesi veriyle büyür.
- **Bayes hatası:** Gerçek dağılımı bilen kusursuz tahmincinin bile yaptığı hata. Gürültüden kaynaklanır, inilemeyecek alt sınırdır (s. 113–114).

::: tip Alıştırma 1 — Soru
(a) Eğitim hatası %1, doğrulama hatası %15. (b) Eğitim hatası %14, doğrulama hatası %15, insan hatası %2. Her durumda sorun nedir, ne denenir?
:::

::: details Alıştırma 1 — Cevap
- (a) Fark büyük: **aşırı uyum.** Daha çok veri, [düzenlileştirme](./04b-duzenlilestirme.md), daha küçük kapasite.
- (b) Fark küçük, ama iki hata da insanınkinden yüksek: **eksik uyum.** Daha büyük model, daha uzun veya daha iyi eniyileme, daha zayıf düzenlileştirme.
:::

### Bedava öğle yemeği yok {#nfl}

**No free lunch** teoremi: Olası **bütün** veri dağılımlarının ortalamasında her sınıflandırıcı aynı hatayı yapar (s. 114–116). Evrensel en iyi algoritma yoktur. Amaç, karşılaştığımız dağılımlarda işleyen varsayımlar seçmektir.

### Düzenlileştirme {#duzenlilestirme}

**Düzenlileştirme** (*regularization*), eğitim hatasını değil **genelleme hatasını** azaltmayı amaçlayan her değişikliktir (s. 116–118). Örneğin ağırlık sönümü (*weight decay*):

$$
J(w)=\text{MSE}_{\text{eğitim}}+\lambda w^\top w
$$

$\lambda=0$ tercihsizdir, büyük $\lambda$ ağırlıkları küçülmeye zorlar. Bu, hipotez uzayından fonksiyon silmeden **tercih** bildirmektir.

::: tip Alıştırma 2 — Soru
Örnek 1'de $\lambda=14/3$ ile ağırlık sönümü uygulanırsa $w$ ne olur? Eğitim hatası artar mı?
:::

::: details Alıştırma 2 — Cevap
$\frac2m(14w-23)+2\lambda w=0$, yani $w=\frac{23}{14+m\lambda}=\frac{23}{14+14}\approx\mathbf{0{,}821}$. Ağırlık yarıya iner.

Eğitim hatası **artar**, çünkü 1,643 zaten en küçük noktaydı. Kazanç yalnız yeni veride görülebilir.
:::

## Üst parametreler ve doğrulama {#dogrulama}

**Üst parametre** (*hyperparameter*) algoritmanın kendisinin öğrenmediği ayardır: polinom derecesi, $\lambda$, öğrenme oranı (s. 118–120).

Kapasiteyi denetleyen ayar eğitim kümesinde seçilirse hep en büyük kapasite seçilir. Bu yüzden veri üçe ayrılır:

| Küme | Görevi |
| --- | --- |
| Eğitim | Parametreleri öğrenmek |
| Doğrulama (*validation*) | Üst parametreleri seçmek |
| Test | En sonda, bir kez genelleme hatasını ölçmek |

Küçük veride **$k$ katlı çapraz doğrulama** (*k-fold cross-validation*) kullanılır. Veri $k$ parçaya bölünür, her parça bir kez test olur, hatalar ortalanır. Bedeli $k$ kat hesap ve varyansının yansız bir kestiricisinin olmamasıdır.

## Kestiriciler, yanlılık ve varyans {#kestirici}

**Nokta kestirici** (*point estimator*) verinin bir fonksiyonudur: $\hat\theta_m=g(x^{(1)},\dots,x^{(m)})$. Veri rastgele olduğu için $\hat\theta$ da rastgeledir (s. 120–122).

$$
\text{yanlılık}(\hat\theta)=\mathbb E[\hat\theta]-\theta,\qquad\text{SE}(\hat\theta)=\sqrt{\text{Var}(\hat\theta)}
$$

Kitabın örnekleri (s. 122–127):

| Kestirici | Beklenen değer | Sonuç |
| --- | --- | --- |
| Bernoulli ortalaması $\hat\theta=\frac1m\sum x^{(i)}$ | $\theta$ | Yansız, varyansı $\frac1m\theta(1-\theta)$ |
| Gauss ortalaması $\hat\mu=\frac1m\sum x^{(i)}$ | $\mu$ | Yansız, varyansı $\frac{\sigma^2}m$ |
| $\hat\sigma^2=\frac1m\sum(x^{(i)}-\hat\mu)^2$ | $\frac{m-1}m\sigma^2$ | Yanlı, varyansı olduğundan **küçük** gösterir |
| $\tilde\sigma^2=\frac1{m-1}\sum(x^{(i)}-\hat\mu)^2$ | $\sigma^2$ | Yansız |

Ortalamanın standart hatası $\sigma/\sqrt m$'dir. %95 güven aralığı yaklaşık $\hat\mu\pm1{,}96\,\text{SE}$ olur.

::: tip Örnek 2 — Soru
Model 1000 test örneğinin 900'ünü doğru bildi. Doğruluğun %95 güven aralığı nedir? Aynı kümede %91 alan bir model kesin olarak daha iyi midir?
:::

::: info Örnek 2 — Cevap
$\text{SE}=\sqrt{\frac{0{,}9\cdot0{,}1}{1000}}\approx0{,}0095$. Aralık $0{,}90\pm0{,}019$, yani **%88,1–%91,9**.

%91 bu aralığın içindedir. Bu ölçümle **kesin konuşulamaz**.
:::

### Yanlılık-varyans dengesi {#yanlilik-varyans}

$$
\text{MSE}=\mathbb E[(\hat\theta-\theta)^2]=\text{yanlılık}(\hat\theta)^2+\text{Var}(\hat\theta)
$$

Kapasite artınca genelde yanlılık düşer, varyans yükselir. Toplamları U biçimli genelleme eğrisini verir: Eksik uyumda yanlılık, aşırı uyumda varyans baskındır (s. 127–128).

::: tip Alıştırma 3 — Soru
Gerçek ortalama $\mu=1$ ve örnek ortalamasının varyansı 1. $\hat\mu$ yerine $0{,}5\hat\mu$ kullanmak MSE'yi nasıl değiştirir? Bu hep böyle midir?
:::

::: details Alıştırma 3 — Cevap
$\hat\mu$: yanlılık 0, varyans 1, MSE **1**. $0{,}5\hat\mu$: yanlılık $-0{,}5$, varyans $0{,}25$, MSE $0{,}25+0{,}25=\mathbf{0{,}5}$.

Yanlı kestirici burada daha iyidir. $\mu=10$ olsaydı yanlılığın karesi 25 olur, daha kötü çıkardı. Düzenlileştirme de aynı pazarlığı yapar.
:::

**Tutarlılık** (*consistency*): $m\to\infty$ iken $\hat\theta_m\to\theta$. Yansızlık tutarlılığı gerektirmez: Yalnız ilk örneği döndüren kestirici yansızdır, ama veri arttıkça iyileşmez (s. 128–129).

## Özet {#ozet}

- Öğrenme görev, başarım ölçüsü ve deneyimle tanımlanır.
- Asıl hedef genelleme hatasıdır. Eksik uyumda eğitim hatası, aşırı uyumda aradaki fark büyüktür.
- Hiçbir algoritma her dağılımda en iyi değildir. Düzenlileştirme tercih bildirir.
- Üst parametre doğrulama kümesinde, son ölçüm test kümesinde yapılır.
- MSE = yanlılık² + varyans. Biraz yanlılık, varyansı yeterince düşürüyorsa kazançtır.

## Kaynaklar

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 5](https://www.deeplearningbook.org/contents/ml.html), s. 96–129. Kestirici tablosu kitabın örneklerinden özetlenmiştir. Sayısal örnekler ve alıştırmalar bu not için yazılmıştır.

## İlgili konular

- [Olabilirlik ve Bayesçi öğrenme](./00e-olabilirlik-ve-bayesci-ogrenme.md)
- [Regresyon, genelleme ve MLE](./02b-regresyon-genelleme-ve-mle.md)
- [CMP784 ders dizini](./index.md)
