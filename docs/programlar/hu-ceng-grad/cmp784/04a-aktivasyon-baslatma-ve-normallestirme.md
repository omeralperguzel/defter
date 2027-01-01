# Aktivasyon, başlatma ve normalleştirme

Bu sayfa `lec4-training-deep-nets.pdf` sunumunun 10–54. sayfalarını aynı sırayla anlatır. Devamı [Düzenlileştirme](./04b-duzenlilestirme.md) sayfasındadır.

Bu sayfadaki bütün yöntemlerin ortak amacı aynıdır: **sinyal ve gradyan, katmanlar boyunca ne sönsün ne patlasın.**

## Aktivasyon fonksiyonları {#aktivasyon}

### Sigmoid ve tanh {#sigmoid-tanh}

**Sigmoid** sayıyı $[0,1]$ aralığına sıkıştırır. Nöronun "ateşleme hızı" gibi yorumlandığı için eskiden yaygındı. Üç sorunu vardır (s. 12–17):

1. **Doyma** (*saturation*): $\lvert x\rvert$ büyükken $\sigma'(x)\approx0$ olur, gradyan ölür. Türevin en büyük değeri bile $\sigma'(0)=0{,}25$'tir.
2. **Çıktısı sıfır merkezli değildir.** Aşağıda açıklanıyor.
3. $\exp$ hesabı görece pahalıdır.

Nöronun bütün girdileri pozitifse $\frac{\partial L}{\partial w_i}=\delta\,x_i$ olur. $\delta$ tek bir sayıdır, yani **bütün $w_i$ gradyanları aynı işaretlidir**. Hedef yön bir ağırlığı artırıp ötekini azaltmayı gerektiriyorsa güncelleme ancak **zikzak** çizerek oraya varır (s. 15–16). Girdi verisini sıfır ortalamalı yapmanın bir nedeni de budur.

**tanh** sıfır merkezlidir ama doyunca yine gradyanı öldürür (s. 18).

### ReLU ve türevleri {#relu}

| Ad | Formül | Kazanç | Bedel |
| --- | --- | --- | --- |
| ReLU (s. 19–22) | $\max(0,x)$ | Pozitif yanda doymaz, ucuz, uygulamada yaklaşık 6 kat hızlı yakınsar | Sıfır merkezli değil, **ölebilir** |
| Leaky ReLU (s. 23) | $\max(0{,}01x,\,x)$ | Ölmez | Eğim elle seçilir |
| PReLU (s. 24) | $\max(\alpha x,\,x)$ | $\alpha$ geri yayılımla **öğrenilir** | Ek parametre |
| ELU (s. 25) | $x>0$: $x$; değilse $\alpha(e^x-1)$ | Ölmez, ortalaması sıfıra yakın | $\exp$ gerekir |
| SELU (s. 26) | $\lambda\cdot\text{ELU}$, $\alpha\approx1{,}6733$, $\lambda\approx1{,}0507$ | Ortalama 0 ve varyans 1'e **kendiliğinden** çekilir | Özel başlatma ve tam bağlı yapı varsayar |
| Maxout (s. 27) | $\max(w_1^\top x+b_1,\,w_2^\top x+b_2)$ | ReLU'yu ve Leaky ReLU'yu kapsar, doymaz, ölmez | Parametre sayısı **iki katı** |
| GELU (s. 28) | $x\,\Phi(x)$ | Yumuşak, küçük negatifleri geçirir | Biraz daha pahalı |
| SiLU / Swish (s. 28) | $x\,\sigma(x)$ | Yumuşak, kendi kendini kapılar | Biraz daha pahalı |

$\Phi$ standart normal dağılımın birikimli dağılım fonksiyonudur.

![ReLU, Leaky ReLU, ELU, GELU ve SiLU eğrileri](./gorseller/04-01-aktivasyonlar.svg)

**Ölü ReLU** (*dead ReLU*): Nöron hiçbir veri noktasında pozitif girdi almıyorsa çıktısı da gradyanı da hep 0'dır. Gradyan 0 olduğu için ağırlıkları bir daha değişmez (s. 21). Çok büyük bir güncelleme adımı buna yol açabilir. Önlem: küçük öğrenme oranı, $0{,}01$ gibi hafif pozitif yanlılıkla başlatma veya Leaky ReLU (s. 22).

**Hangisi?** (s. 28) CNN'lerde ReLU, Transformer'larda GELU, EfficientNet tarzı bloklarda SiLU yaygındır. Seçim mimari, normalleştirme ve donanımla birlikte yapılır.

**Kaynaktan fark:** 28. sayfada üç sütunun başlığı da "ReLU" yazılmış. Formüllere göre ikincisi **GELU**, üçüncüsü **SiLU**'dur.

::: tip Alıştırma 1 — Soru
10 katmanlı ağda her katman gradyanı yalnızca aktivasyon türeviyle çarpsın. Sigmoid için en iyi durumda ilk katmana ulaşan çarpan nedir? Etkin yoldaki ReLU için nedir?
:::

::: details Alıştırma 1 — Cevap
Sigmoid: en fazla $0{,}25^{10}\approx\mathbf{9{,}5\cdot10^{-7}}$. ReLU: $1^{10}=\mathbf1$. Derin ağlarda ReLU'nun tercih edilmesinin ana nedeni budur. (Gerçekte ağırlıklar da çarpana girer.)
:::

## Veri ön işleme {#on-isleme}

- **Benzer varyans:** Girdi boyutlarının ölçekleri çok farklıysa gradyanlar da farklı ölçekte olur ve tek bir öğrenme oranı hepsine uymaz (s. 30).
- **İlintisizlik:** Girdiler ne kadar ilintisizse eniyileme o kadar kolaydır. Dizilerde girdi doğası gereği ilintilidir, bu beklenmez (s. 31).

| İşlem | Hesap | Sonuç |
| --- | --- | --- |
| Sıfır merkezleme (s. 32) | $X-\mu$ | Ortalama 0 |
| Ölçekleme (s. 32) | $(X-\mu)/\sigma$ | Her boyutun varyansı 1 |
| PCA (s. 33) | Özvektörlere izdüşüm | Kovaryans köşegen |
| Beyazlatma (*whitening*, s. 33) | PCA + özdeğerin köküne bölme | Kovaryans birim matris |

**Görüntülerde yalnızca merkezlenir** (s. 35): AlexNet ortalama görüntüyü ($32\times32\times3$ gibi bir dizi), VGG kanal ortalamasını (3 sayı) çıkarır. Pikseller zaten aynı ölçektedir, bu yüzden varyans ölçekleme, PCA ve beyazlatma yaygın değildir.

**Dikkat:** Ortalama yalnızca **eğitim** kümesinden hesaplanır, aynı değer doğrulama ve sınamada kullanılır.

## Ağırlık başlatma {#baslatma}

### Neden sıfır olmaz? {#simetri}

$W=0$ (veya hepsi aynı değer) ise aynı katmandaki bütün nöronlar aynı çıktıyı ve aynı gradyanı alır, hep aynı kalır. Katman tek nörona iner. Buna **simetri sorunu** denir ve rastgele başlatmayla kırılır (s. 37–38).

### Ölçek neden önemli? {#olcek}

10 katmanlı, katman başına 500 nöronlu tanh ağında (s. 40–45):

| Başlatma | Aktivasyonlar | Gradyan |
| --- | --- | --- |
| $0{,}01\cdot\mathcal N(0,1)$ | Katman katman **sıfıra** iner | Ağırlık gradyanı girdiyle çarpıldığı için o da söner |
| $1{,}0\cdot\mathcal N(0,1)$ | Neredeyse hepsi $\pm1$'de **doymuş** | Türev sıfır |
| Xavier: $\mathcal N(0,1)/\sqrt{n_\text{in}}$ | Varyans korunur | Akar |
| Xavier + ReLU | Yine sıfıra iner | Söner |
| He: $\mathcal N(0,1)/\sqrt{n_\text{in}/2}$ + ReLU | Varyans korunur | Akar |

### Xavier ve He {#xavier-he}

$y=\sum_{i=1}^{n}w_ix_i$ olsun. $w$ ile $x$ bağımsız, sıfır ortalamalı ve eş dağılımlıysa:

$$
\operatorname{Var}(y)=n\operatorname{Var}(w)\operatorname{Var}(x)
$$

$\operatorname{Var}(y)=\operatorname{Var}(x)$ istenirse **Xavier** başlatması çıkar: $\operatorname{Var}(w)=\frac1{n_\text{in}}$. Türetim aktivasyonu **doğrusal** sayar. tanh sıfır çevresinde doğrusala yakın olduğu için işe yarar (s. 43).

ReLU girdilerin yarısını sıfırlar, ikinci moment yarıya iner. **He** başlatması bunu 2 ile telafi eder (s. 45):

$$
\operatorname{Var}(w)=\frac2{n_\text{in}},\qquad \sigma_w=\sqrt{\tfrac2{n_\text{in}}}
$$

**Kaynaktan fark:** 43. sayfadaki metin ağırlıkların $\sqrt{\text{fan-in}}$ ile **doğru** orantılı seçileceğini söyler. Aynı sayfadaki kod ise $\sqrt{\text{fan-in}}$'e **böler**. Doğrusu bölmektir: girdi sayısı arttıkça ağırlıklar küçülmelidir.

::: tip Alıştırma 2 — Soru
500 girdili, 10 katmanlı ağda ilk katmana gelen sinyalin standart sapması 1'dir. (a) $0{,}01\cdot\mathcal N(0,1)$ başlatma ve sıfır çevresinde doğrusal sayılan tanh, (b) Xavier ve ReLU için 10. katman sonundaki ölçeği kestir. (c) He başlatmasında $\sigma_w$ kaçtır?
:::

::: details Alıştırma 2 — Cevap
- (a) Katman başına çarpan $0{,}01\sqrt{500}=0{,}2236$. On katmanda $0{,}2236^{10}\approx\mathbf{3{,}1\cdot10^{-7}}$.
- (b) İkinci moment her katmanda yarılanır: $2^{-10}$. Kök ortalama kare $2^{-5}\approx\mathbf{0{,}031}$.
- (c) $\sqrt{2/500}\approx\mathbf{0{,}063}$.
:::

## Yığın normalleştirme {#yigin-normallestirme}

Fikir: "Birim Gauss aktivasyon istiyorsan öyle yap." **Yığın normalleştirme** (*batch normalization*, BN) her boyutu ayrı ayrı, mini yığın üzerinden normalleştirir (s. 47–50):

$$
\hat x^{(k)}=\frac{x^{(k)}-\mu_B^{(k)}}{\sqrt{(\sigma_B^{(k)})^2+\epsilon}},\qquad
y^{(k)}=\gamma^{(k)}\hat x^{(k)}+\beta^{(k)}
$$

- **$\gamma$ ve $\beta$ neden var?** tanh girdisinin hep birim Gauss olması en iyisi olmayabilir. Ağ $\gamma=\sigma_B$, $\beta=\mu_B$ öğrenerek **özdeşliğe dönebilir**, yani normalleştirmeyi geri alabilir (s. 50).
- **Nereye konur?** Tam bağlı veya evrişim katmanından **sonra**, doğrusal olmayan fonksiyondan **önce** (s. 49).
- **Yararı** (s. 51): Gradyan akışı iyileşir, daha yüksek öğrenme oranı kullanılabilir, başlatmaya bağımlılık azalır. Yığın istatistiği gürültülü olduğu için hafif bir düzenlileştirici etkisi de vardır.
- **Sınamada** (s. 52): İstatistik yığından hesaplanmaz. Eğitim sırasında tutulan **hareketli ortalama** kullanılır. Böylece bir örneğin tahmini, yanındaki örneklere bağlı olmaz.

::: tip Alıştırma 3 — Soru
Bir nöronun mini yığındaki değerleri $2, 4, 6, 8$. $\gamma=2$, $\beta=1$, $\epsilon\approx0$. BN çıktılarını bul. Sınamada hareketli ortalama $\mu=4$, $\sigma^2=4$ ise $x=8$ için çıktı nedir?
:::

::: details Alıştırma 3 — Cevap
$\mu_B=5$, $\sigma_B^2=\frac{9+1+1+9}4=5$, $\sigma_B\approx2{,}236$.

$\hat x=(-1{,}342;\,-0{,}447;\,0{,}447;\,1{,}342)$ ve $y=2\hat x+1=\mathbf{(-1{,}683;\,0{,}106;\,1{,}894;\,3{,}683)}$.

Sınamada $\hat x=(8-4)/2=2$, $y=\mathbf5$. Aynı girdi eğitimde 3,683 vermişti. Bu fark, modeli sınama kipine almayı unutmanın neden hata yarattığını gösterir.
:::

## Öteki normalleştirme yöntemleri {#ln-gn-rms}

$N$ örnek, $C$ kanal, $H\times W$ uzam boyutlu veride yöntemler yalnızca **hangi eksenler üzerinden** istatistik aldıklarıyla ayrılır (s. 53–54):

![BN, LN, IN ve GN yöntemlerinin istatistik aldığı eksenler](./gorseller/04-02-normallestirme.svg)

| Yöntem | İstatistik | Yaygın kullanım |
| --- | --- | --- |
| BatchNorm | Yığın (ve uzam), kanal başına | CNN, yeterince büyük yığın |
| LayerNorm | Öznitelikler, örnek başına | Diziler, Transformer |
| InstanceNorm | Uzam; örnek ve kanal başına | Stil aktarımı |
| GroupNorm | Kanal grupları, örnek başına | Görü, küçük yığın |
| RMSNorm | Özniteliklerin yalnızca RMS'i | Yeni büyük dizi modelleri |

$$
\text{LN}(x)=\gamma\frac{x-\mu}{\sqrt{\sigma^2+\epsilon}}+\beta,\qquad
\text{RMSNorm}(x)=\gamma\frac{x}{\sqrt{\frac1d\sum_ix_i^2+\epsilon}}
$$

RMSNorm ortalamayı çıkarmaz, bu yüzden daha basit ve ucuzdur. **Ağırlık normalleştirme** (*weight normalization*) aktivasyonu değil, $w=g\frac{v}{\lVert v\rVert}$ ile ağırlığı yeniden parametreler.

::: tip Alıştırma 4 — Soru
Transformer'larda neden BatchNorm yerine LayerNorm kullanılır?
:::

::: details Alıştırma 4 — Cevap
LayerNorm her örneği kendi öznitelikleriyle normalleştirir. Bu yüzden:

- Yığın boyutuna bağlı değildir, yığın 1 olsa da çalışır.
- Değişken uzunluklu dizilerde dolgu konumları istatistiği bozmaz.
- Eğitim ile sınama **aynı hesabı** yapar, hareketli ortalama gerekmez. Sözcük sözcük üretimde bu önemlidir.
:::

## Özet {#ozet}

- Sigmoid: doyar, sıfır merkezli değil, pahalı. ReLU: doymaz ve ucuz, ama ölebilir.
- Girdiler hep pozitifse ağırlık gradyanları aynı işaretli olur ve eniyileme zikzak çizer.
- Görüntüde ön işleme: yalnızca ortalamayı çıkar.
- Xavier $\operatorname{Var}(w)=1/n_\text{in}$ (tanh), He $2/n_\text{in}$ (ReLU).
- BN: yığın üzerinden normalleştir, $\gamma,\beta$ ile geri açma izni ver, sınamada hareketli ortalama kullan.
- LN ve RMSNorm yığından bağımsızdır.

## Kaynaklar

- `lec4-training-deep-nets.pdf`, s. 10–54. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 6.3](https://www.deeplearningbook.org/contents/mlp.html), [Bölüm 8.4 ve 8.7.1](https://www.deeplearningbook.org/contents/optimization.html).
- Sergey Ioffe ve Christian Szegedy, [*Batch Normalization*](https://arxiv.org/abs/1502.03167), 2015.
- Kaiming He ve diğerleri, [*Delving Deep into Rectifiers*](https://arxiv.org/abs/1502.01852), 2015.

## İlgili konular

- [Düzenlileştirme](./04b-duzenlilestirme.md)
- [Otomatik türev ve geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md)
- [CNN mimarileri](./05b-cnn-mimarileri.md)
- [CMP784 ders dizini](./index.md)
