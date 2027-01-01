# Algılayıcı ve çok katmanlı ağlar

Bu sayfa `lec3-mlp.pdf` sunumunun 5–62. sayfalarını aynı sırayla anlatır. Devamı [Otomatik türev ve geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md) sayfasındadır.

## Algılayıcı {#algilayici}

Tek bir **nöron** üç iş yapar: girdileri ağırlıklandırır, yanlılığı ekler, doğrusal olmayan bir fonksiyondan geçirir (s. 6–7):

$$
a(x)=b+\sum_iw_ix_i=b+w^\top x,\qquad h(x)=g(a(x))
$$

$a$ **aktivasyon öncesi değer** (*pre-activation*), $g$ **aktivasyon fonksiyonudur** (*activation function*). $g$ çıktının aralığını belirler. $b$ yalnızca geçişin yerini kaydırır, $w$ ise yönünü ve dikliğini belirler (s. 8).

::: tip Örnek 1 — Soru
$x=(2;3;-1;5)$, $w=(0{,}1;\,0{,}5;\,2{,}5;\,0{,}2)$, $b=3$. Sigmoid nöronun çıktısı nedir (s. 11–13)?
:::

::: info Örnek 1 — Cevap
$a=0{,}2+1{,}5-2{,}5+1+3=3{,}2$ ve $h=\frac1{1+e^{-3{,}2}}\approx\mathbf{0{,}96}$.
:::

### Aktivasyon fonksiyonları {#aktivasyonlar}

| Fonksiyon | Formül | Aralık | Özellik |
| --- | --- | --- | --- |
| Doğrusal (s. 9) | $a$ | $(-\infty,\infty)$ | Sıkıştırma yok, tek başına derinliği boşa çıkarır |
| Sigmoid (s. 10) | $\frac1{1+e^{-a}}$ | $(0,1)$ | Hep pozitif, sınırlı, kesin artan |
| tanh (s. 14) | $\frac{e^a-e^{-a}}{e^a+e^{-a}}$ | $(-1,1)$ | Sıfır merkezli, sınırlı, kesin artan |
| ReLU (s. 15) | $\max(0,a)$ | $[0,\infty)$ | Üstten sınırsız, **seyrek** aktivasyon |

**Kaynaktan fark:** Slayt ReLU için "kesin artan" der. ReLU $a<0$ iken sabittir, yani yalnızca **azalmayandır**.

### Karar sınırı ve kapasite {#karar-siniri}

Sigmoid nöron $p(y=1\mid x)$'i verir ve lojistik regresyonla aynıdır. Çıktı 0,5'i aşınca 1 denir. Bu, $w^\top x+b>0$ demektir; **karar sınırı doğrusaldır** (s. 16).

Tek nöron OR ve AND'i çözer, **XOR'u çözemez**. Girdiyi daha iyi bir gösterime çevirmek gerekir: $\text{XOR}(x_1,x_2)$, $\text{AND}(\bar x_1,x_2)$ ve $\text{AND}(x_1,\bar x_2)$ eksenlerinde doğrusal ayrılabilir (s. 17–18).

::: tip Alıştırma 1 — Soru
Basamak aktivasyonlu ($a>0$ ise 1, değilse 0) üç nöronla XOR'u kur. Ağırlıkları yaz ve dört girdiyi dene.
:::

::: details Alıştırma 1 — Cevap
- $h_1=\text{AND}(\bar x_1,x_2)$: $-x_1+x_2-0{,}5>0$
- $h_2=\text{AND}(x_1,\bar x_2)$: $x_1-x_2-0{,}5>0$
- $o=\text{OR}(h_1,h_2)$: $h_1+h_2-0{,}5>0$

| $x_1,x_2$ | $h_1$ | $h_2$ | $o$ |
| --- | --- | --- | --- |
| 0, 0 | 0 | 0 | **0** |
| 0, 1 | 1 | 0 | **1** |
| 1, 0 | 0 | 1 | **1** |
| 1, 1 | 0 | 0 | **0** |
:::

### Çok çıktılı algılayıcı {#cok-ciktili}

Çok sınıfta sınıf başına bir çıktı gerekir. **Softmax** çıktıları pozitif ve toplamı 1 yapar: $p(y=c\mid x)=\frac{e^{a_c}}{\sum_{c'}e^{a_{c'}}}$. Olasılığı en yüksek sınıf seçilir (s. 21).

## Çok katmanlı algılayıcı {#mlp}

Araya **gizli katman** (*hidden layer*) eklenir. $L$ gizli katmanlı **MLP** (*multi-layer perceptron*) (s. 23–25):

$$
\begin{aligned}
h^{(0)}(x)&=x\\
a^{(k)}(x)&=b^{(k)}+W^{(k)}h^{(k-1)}(x)\\
h^{(k)}(x)&=g(a^{(k)}(x)),\qquad k=1,\dots,L\\
h^{(L+1)}(x)&=o(a^{(L+1)}(x))=f(x)
\end{aligned}
$$

$g$ gizli katman aktivasyonu, $o$ çıktı aktivasyonudur (sınıflandırmada sigmoid veya softmax, regresyonda doğrusal).

![İki girdili, üç gizli birimli ağ ve katman hesapları](./gorseller/03-01-mlp.svg)

::: tip Alıştırma 2 — Soru
784 girdi, 256 ve 128 birimlik iki gizli katman, 10 çıktı. Yanlılıklarla birlikte kaç parametre vardır?
:::

::: details Alıştırma 2 — Cevap
| Katman | Hesap | Parametre |
| --- | --- | --- |
| 1 | $784\cdot256+256$ | 200.960 |
| 2 | $256\cdot128+128$ | 32.896 |
| Çıktı | $128\cdot10+10$ | 1.290 |
| Toplam | | **235.146** |
:::

## Evrensel yaklaşım teoremi {#evrensel-yaklasim}

Gizli birimler birleşince sırt, tepe ve rastgele biçimli kapalı bölgeler çizilebilir (s. 26–28). **Evrensel yaklaşım teoremi** (*universal approximation*, Hornik 1991): Doğrusal çıktılı, **tek gizli katmanlı** ağ, yeterli birimle her sürekli fonksiyona (sınırlı bir bölgede) istenen yakınlıkta yaklaşır (s. 29).

Teorem şunları **söylemez**:

- Kaç birim gerektiğini (üstel sayıda olabilir)
- Öğrenme algoritmasının o ağırlıkları **bulabileceğini**
- Bulunan ağın genelleyeceğini

::: tip Alıştırma 3 — Soru
Tek gizli katman her sürekli fonksiyona yetiyorsa neden derin ağ kullanılır?
:::

::: details Alıştırma 3 — Cevap
Bazı fonksiyonları sığ ağla göstermek için **üstel** sayıda birim gerekirken derin ağda çok daha azı yeter, çünkü ara sonuçlar yeniden kullanılır. Ayrıca derinlik, verinin hiyerarşik olduğu varsayımını taşır ve uygulamada daha iyi geneller.
:::

## Sinir ağlarını uygulamak: kaybı ölçmek {#kayip}

Örnek problem: Sıcaklık ve rüzgâr hızından uçuşun gecikip gecikmeyeceğini tahmin et (s. 31–36). Toplam kayıp, örneklerin ortalamasıdır:

$$
J(\theta)=\frac1N\sum_i\ell\big(f(x^{(i)};\theta),y^{(i)}\big)
$$

**İkili çapraz entropi** (*binary cross-entropy*, s. 37) ve **ortalama karesel hata** (s. 38):

$$
J_{CE}=-\frac1N\sum_i\Big[y^{(i)}\log f(x^{(i)})+(1-y^{(i)})\log\big(1-f(x^{(i)})\big)\Big],\qquad J_{MSE}=\frac1N\sum_i\big(f(x^{(i)})-y^{(i)}\big)^2
$$

**Kaynaktan fark:** Slaytta çapraz entropinin başındaki eksi işareti yoktur. Eksi olmadan ifade log olabilirliktir ve en küçültülmez, en **büyütülür**.

::: tip Örnek 2 — Soru
Tahminler $(0{,}05;\,0{,}02;\,0{,}96;\,0{,}35)$, gerçekler $(1;0;1;1)$ (s. 35). İki kaybı hesapla.
:::

::: info Örnek 2 — Cevap
| Tahmin | Gerçek | Çapraz entropi | Karesel hata |
| --- | --- | --- | --- |
| 0,05 | 1 | $-\log0{,}05=2{,}996$ | 0,9025 |
| 0,02 | 0 | $-\log0{,}98=0{,}020$ | 0,0004 |
| 0,96 | 1 | $-\log0{,}96=0{,}041$ | 0,0016 |
| 0,35 | 1 | $-\log0{,}35=1{,}050$ | 0,4225 |
| **Ortalama** | | **1,027** | **0,332** |

Emin olunan yanlış tahmini (0,05) çapraz entropi çok daha ağır cezalandırır.
:::

## Sinir ağlarını eğitmek {#egitim}

Öğrenme bir eniyileme problemidir (s. 40): $\theta^*=\arg\min_\theta\frac1T\sum_t\ell(f(x^{(t)};\theta),y^{(t)})+\lambda\Omega(\theta)$. Asıl ilgilendiğimiz sınıflandırma hatasının türevi yararsız olduğundan kayıp onun **vekilidir** (*surrogate*).

**Gradyan inişi:** Rastgele bir noktadan başla, gradyanı hesapla, tersine adım at, yinele (s. 41–47).

### Stokastik gradyan inişi {#sgd}

Gradyanın kaç örnekten hesaplanacağı bir seçimdir (s. 48–51):

| | Tek örnek (SGD) | **Mini yığın** | Bütün veri |
| --- | --- | --- | --- |
| Gradyan | Gürültülü kestirim | Daha doğru kestirim | Tam |
| Yakınsama | Dalgalı | Daha düzgün, daha büyük öğrenme oranına izin verir | Düzgün |
| GPU | Verimsiz | **Koşut hesap** | Bellek yetmez |

Eğitim verisinin tamamından bir kez geçmeye **dönem** (*epoch*) denir (s. 48–51). SGD için üç şey gerekir: kayıp fonksiyonu, parametre gradyanlarını hesaplama yolu, düzenlileştirici ve gradyanı.

::: tip Alıştırma 4 — Soru
50.000 örnek, yığın boyu 128, 20 dönem. Kaç güncelleme yapılır? (Son eksik yığın da kullanılıyor.)
:::

::: details Alıştırma 4 — Cevap
Dönem başına $\lceil50000/128\rceil=391$ adım (390 tam, 1 eksik yığın). Toplam $391\cdot20=\mathbf{7820}$.
:::

## Sinir ağı yeniden: modüllerin bileşkesi {#moduller}

Sinir ağı, parametreli ve doğrusal olmayan fonksiyonların iç içe geçmesidir (s. 53, 62):

$$
a_L(x;\theta_{1,\dots,L})=h_L\big(h_{L-1}(\dots h_1(x,\theta_1)\dots),\theta_L\big)
$$

**Modül** girdi alır, çıktı verir, öğrenilen parametre taşıyabilir (s. 58). Tek koşul, **hemen her yerde** birinci türevinin olmasıdır. ReLU bu yüzden kullanılabilir.

| Bağlantı biçimi | Ad | Dikkat edilecek |
| --- | --- | --- |
| Zincir (s. 54) | İleri beslemeli | Yok |
| Döngüsüz çizge (DAG, s. 55) | Dallı ağ, atlama bağlantısı | Doğru sıra (topolojik sıralama) |
| Döngülü (s. 56) | Tekrarlayan ağ | [Zamanda açma](./07b-rnn-egitimi.md) |

- **İleri geçiş:** Modüller sırayla gezilir, birinin çıktısı ötekinin girdisidir. Girdiler **saklanır**, geri geçişte gerekir (s. 60).
- **Geri geçiş:** Bağlantılar ters çevrilir, aktivasyon yerine onun gradyanı kullanılır (s. 61).

## Özet {#ozet}

- Nöron: $g(w^\top x+b)$. Karar sınırı doğrusaldır, XOR için gizli katman gerekir.
- MLP: $h^{(k)}=g(b^{(k)}+W^{(k)}h^{(k-1)})$.
- Evrensel yaklaşım varlık teoremidir; birim sayısı, öğrenme ve genelleme için güvence vermez.
- Çapraz entropi, kendinden emin yanlışı ağır cezalandırır.
- Mini yığın gradyanı, doğruluk ile hız arasında dengedir.
- Türevlenebilir modüllerden kurulan her döngüsüz çizge aynı yöntemle eğitilir.

## Kaynaklar

- `lec3-mlp.pdf`, s. 5–62. PDF bu depoda bulunmaz. Örnekler sunumdan alınmış ve yeniden hesaplanmıştır. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 6](https://www.deeplearningbook.org/contents/mlp.html).

## İlgili konular

- [Otomatik türev ve geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md)
- [Aktivasyon, başlatma ve normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md)
- [CMP711: Yapay sinir ağları](../cmp711/08a-yapay-sinir-aglari.md)
- [CMP784 ders dizini](./index.md)
