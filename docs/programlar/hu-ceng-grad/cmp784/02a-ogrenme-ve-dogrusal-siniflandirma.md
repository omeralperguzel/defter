# Öğrenme ve doğrusal sınıflandırma

Bu sayfa `lec2-ml-overview.pdf` sunumunun 6–115. sayfalarını aynı sırayla anlatır. Devamı [Regresyon, genelleme ve MLE](./02b-regresyon-genelleme-ve-mle.md) sayfasındadır. Kuramsal arka plan [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md) sayfasındadır.

## Öğrenme nedir? {#ogrenme}

Girdi $x$ ile çıktı $y$ arasında $y=f(x)$ ilişkisi olduğu varsayılır. $f$'nin biçimi seçilip $\theta$ ile parametrelenir, sonra $\hat f$ eğitim kümesi $D=\{(x_i,y_i)\}$'den **kestirilir** (s. 8–9). Biçimi iyi seçmek alan bilgisi ister.

Gözlemden sonuç çıkarmaya **görgül çıkarım** (*empirical inference*) denir. Aynı noktalardan yalın bir doğru da, hepsinden geçen karmaşık bir eğri de geçirilebilir (s. 10–14).

**Gösterim seçimi belirleyicidir.** Sunum el yazısı 8 ve 9 rakamlarını gösterir, sonra bütün görüntülerin piksellerini **aynı sırayla karıştırır**. Bilgi kaybolmaz, ama insan için ayırt etmek neredeyse olanaksızlaşır (s. 15–35).

::: tip Alıştırma 1 — Soru
Piksellerin yeri bütün görüntülerde aynı biçimde karıştırılırsa (a) tam bağlantılı ağ, (b) evrişimli ağ nasıl etkilenir?
:::

::: details Alıştırma 1 — Cevap
- (a) **Etkilenmez.** Girdilerin sırasının önemi yoktur, ağırlıklar aynı biçimde yer değiştirir.
- (b) **Bozulur.** Evrişim, komşu piksellerin ilişkili olduğunu varsayar ve karıştırma bu varsayımı yıkar.
:::

**Genelleme sorunu:** 1, 2, 4, 7, … dizisi 11 (farklar 1, 2, 3, 4), 12 ($a_{n+2}=a_{n+1}+a_n+1$) veya 13 (son üçün toplamı) ile sürdürülebilir. Yalnız veriye bakarak doğrusu **bilinemez** (*induction problem*). Ek varsayım gerekir (s. 36–37).

## Öğrenme problemlerinin türleri {#turler}

| Tür | Girdi | Görev | Örnek |
| --- | --- | --- | --- |
| Denetimli (s. 40) | $(x,y)$ çiftleri | Hedefi tahmin et: sınıflandırma (kesikli), regresyon (gerçel) | Yüz algılama |
| Denetimsiz (s. 41) | Yalnız $x$ | Yapıyı bul: kümeleme, özellik çıkarma, boyut indirgeme | Konu modelleme |
| Yarı denetimli (s. 42) | Az etiketli, çok etiketsiz | Etiketsiz veriyle tahmini iyileştir | Etkileşimli bölütleme |
| Pekiştirmeli (s. 43) | Ortamla etkileşim, ödül | Uzun vadeli toplam ödülü artır | TD-Gammon |

LeCun'un benzetmesi: Zekâ bir pastaysa denetimsiz öğrenme **pastanın kendisi**, denetimli öğrenme kreması, pekiştirmeli öğrenme üstündeki kirazdır (s. 44).

## Görüntü sınıflandırma {#goruntu-siniflandirma}

Bilgisayar görüntüyü 0–255 arası sayılardan oluşan bir dizi olarak görür ($300\times100\times3$ gibi). Sayılar ile anlam arasındaki boşluğa **anlamsal boşluk** (*semantic gap*) denir (s. 46–47). Zorluklar: bakış açısı, ışık, biçim bozulması, örtülme, karmaşık arka plan, sınıf içi çeşitlilik (s. 48–53).

Kedi tanıyan kural elle yazılamaz. **Veri güdümlü yaklaşım** izlenir: veri topla, sınıflandırıcı eğit, ayrı bir test kümesinde ölç (s. 54–55).

## En yakın komşu sınıflandırıcısı {#knn}

**En yakın komşu** (*nearest neighbor*) sınıflandırıcısı eğitimde veriyi saklar, testte en benzer görüntünün etiketini verir (s. 56–62).

$$
d_1(a,b)=\sum_p\lvert a_p-b_p\rvert\;\;(L^1,\text{ Manhattan}),\qquad d_2(a,b)=\sqrt{\sum_p(a_p-b_p)^2}\;\;(L^2,\text{ Öklid})
$$

### k en yakın komşu {#k-nn}

**$k$ en yakın komşu** (*k-NN*) en yakın $k$ örneğin oyunu alır. $k$ büyüdükçe sınır düzgünleşir, aykırı örneklerin etkisi azalır (s. 67).

| | k-NN | Derin ağ |
| --- | --- | --- |
| Eğitim | Yok denecek kadar ucuz | Pahalı |
| Test | Veri sayısıyla **doğrusal** artar | Ucuz ve sabit |

Genelde test hızı daha önemlidir, yani k-NN'in maliyeti "ters" taraftadır (s. 64).

::: tip Örnek 1 — Soru
Uzaklık Öklid iken 1-NN'in ve 5-NN'in **eğitim** kümesindeki doğruluğu nedir (s. 69–70)?
:::

::: info Örnek 1 — Cevap
- 1-NN: **%100**. Her örneğin en yakını kendisidir. Aynı girdiye farklı etiket verilmişse istisna olur.
- 5-NN: **%100 olmayabilir.** Örneğin kendisi beş oydan yalnız biridir.

Bu nedenle eğitim doğruluğu $k$'yi seçmeye yaramaz, hep 1'i seçerdi.
:::

### Üst parametreler ve çapraz doğrulama {#ust-parametre}

$k$ ve uzaklık ölçüsü **üst parametredir**. Test kümesinde denemek "çok kötü bir fikirdir": Test kümesi genelleme başarımının vekilidir ve yalnız en sonda kullanılır (s. 71–74). Seçim **doğrulama kümesinde** veya çapraz doğrulamayla yapılır. Sunumdaki 5 katlı örnekte en iyi değer $k\approx7$'dir (s. 75–77).

k-NN ham görüntüde **kullanılmaz** (s. 78): Testi yavaştır ve piksel uzaklığı yanıltıcıdır; kaydırılmış, örtülmüş veya rengi değişmiş üç görüntü asıl görüntüye eşit uzaklıkta çıkabilir. Buna karşılık **evrişimli ağ özellikleri** üzerinde iyi çalışır (s. 79–80).

## Öğrenme problemi {#ogrenme-problemi}

Üç adım (s. 82, 100):

1. **Hipotez sınıfı:** Hangi fonksiyonlara izin verilecek?
2. **Kestirim** (*estimation*): Eldeki örneklerle parametreler nasıl ayarlanacak?
3. **Model seçimi:** Hipotez sınıfı değişmeli mi?

Örneğin 64 pikselli ikili rakam için doğrusal sınıflandırıcı $\hat y=\text{sign}(\theta\cdot x)$, her pikselin oyunu ağırlıklandıran bir **uzmanlar birleşimidir** (s. 83–84).

**Algılayıcı algoritması** yalnız yanıldığında günceller (s. 85):

$$
\theta\leftarrow\theta+y\,x\qquad(\text{tahmin yanlışsa},\;y\in\{-1,1\})
$$

::: tip Alıştırma 2 — Soru
$\theta=[0;0]$, $x=[2;1]$, $y=-1$. $\text{sign}(0)=1$ kabul et. Güncellemeden sonra aynı örneği sınıflandır. Güncelleme neden doğru yöndedir?
:::

::: details Alıştırma 2 — Cevap
Tahmin 1, yanlış. $\theta\leftarrow[-2;-1]$. Yeni skor $-4-1=-5$, tahmin **−1, doğru**.

$y(\theta+yx)\cdot x=y\theta\cdot x+\lVert x\rVert^2$, yani her güncelleme doğru yönde $\lVert x\rVert^2$ kadar ilerletir.
:::

## Doğrusal sınıflandırıcı {#dogrusal}

CIFAR-10 görüntüsü $32\times32\times3=3072$ sayıdır, 10 sınıf için skor (s. 88–91):

$$
f(x,W)=Wx+b,\qquad W:10\times3072,\;\;x:3072\times1,\;\;b:10\times1
$$

::: tip Örnek 2 — Soru
4 pikselli görüntü $x=[56;231;24;2]$, üç sınıf (s. 92):

$$
W=\begin{bmatrix}0{,}2&-0{,}5&0{,}1&2{,}0\\1{,}5&1{,}3&2{,}1&0{,}0\\0&0{,}25&0{,}2&-0{,}3\end{bmatrix},\qquad b=\begin{bmatrix}1{,}1\\3{,}2\\-1{,}2\end{bmatrix}
$$

Kedi, köpek ve gemi skorlarını bul.
:::

::: info Örnek 2 — Cevap
- Kedi: $11{,}2-115{,}5+2{,}4+4+1{,}1=\mathbf{-96{,}8}$
- Köpek: $84+300{,}3+50{,}4+0+3{,}2=\mathbf{437{,}9}$
- Gemi: $0+57{,}75+4{,}8-0{,}6-1{,}2=\mathbf{60{,}75}$

Görüntü kedi, ama model köpek diyor. **Kaynaktan fark:** Slaytta gemi skoru 61,95 yazar. Bu, yanlılığın ($-1{,}2$) eklenmemiş hâlidir.
:::

İki yorum (s. 93–97):

- **Görsel:** $W$'nin her satırı bir sınıfın **şablonudur**. Sınıf başına tek şablon, çok biçimli sınıfları tutamaz: At şablonunda sağa ve sola bakan atlar karışıp "iki başlı at" oluşur.
- **Geometrik:** Her satır 3072 boyutlu uzayda bir düzlem tanımlar, skor düzleme dik yönde artar.

Doğrusal sınır yetmezse $x_1^2$, $x_1x_2$ gibi "polinom uzmanları" eklenir. Derece 8'e çıkınca sınır eğitim noktalarına göre kıvrılır (s. 98–99).

## Kayıp fonksiyonu {#kayip}

**Sıfır-bir kaybı** yanlış tahmini 1, doğruyu 0 sayar (s. 102). Parçalı sabit olduğu için türevi yararsızdır. Yerine **çok sınıflı SVM kaybı** (*multiclass SVM, hinge loss*) kullanılabilir (s. 103):

$$
L_i=\sum_{j\ne y_i}\max(0,\;s_j-s_{y_i}+1)
$$

Doğru sınıfın skoru, her yanlış sınıfınkini en az **1 pay** (*margin*) ile geçmelidir.

::: tip Örnek 3 — Soru
| Skor | Kedi görüntüsü | Araba görüntüsü | Kurbağa görüntüsü |
| --- | --- | --- | --- |
| kedi | **3,2** | 1,3 | 2,2 |
| araba | 5,1 | **4,9** | 2,5 |
| kurbağa | −1,7 | 2,0 | **−3,1** |

Her örneğin SVM kaybını ve ortalamayı bul (s. 104–107).
:::

::: info Örnek 3 — Cevap
- Kedi: $\max(0;2{,}9)+\max(0;-3{,}9)=\mathbf{2{,}9}$
- Araba: $\max(0;-2{,}6)+\max(0;-1{,}9)=\mathbf0$
- Kurbağa: $\max(0;\,2{,}2+3{,}1+1)+\max(0;\,2{,}5+3{,}1+1)=6{,}3+6{,}6=\mathbf{12{,}9}$

Ortalama $\frac{2{,}9+0+12{,}9}3\approx\mathbf{5{,}27}$.

**Kaynaktan fark:** Slayt son örnekte 5,3 ve 5,6 yazıp 10,9 ve ortalama 4,6 bulur. Kendi formülündeki $+1$ payı eklenmemiştir.
:::

Kayıp en az 0, en çok $\infty$'dur (s. 108).

::: tip Alıştırma 3 — Soru
Eğitimin başında bütün skorlar yaklaşık 0 ise $C$ sınıfta SVM kaybı kaç olmalıdır? Bu bilgi ne işe yarar?
:::

::: details Alıştırma 3 — Cevap
Her yanlış sınıf $\max(0,0-0+1)=1$ katkı yapar: $\mathbf{C-1}$. CIFAR-10 için 9. İlk kayıp bundan çok farklıysa kodda hata aranır.
:::

## Ağırlık düzenlileştirme {#duzenlilestirme}

$L=0$ veren $W$ **tek değildir**: $W$ iki katına çıkınca araba örneğinin kaybı yine 0'dır (s. 109–110). Hangisinin yeğleneceğini düzenlileştirme söyler (s. 111):

$$
L=\frac1N\sum_i\sum_{j\ne y_i}\max\big(0,f(x_i;W)_j-f(x_i;W)_{y_i}+1\big)+\lambda R(W)
$$

| Ad | $R(W)$ |
| --- | --- |
| $L^2$ | $\sum_{k,l}W_{k,l}^2$ |
| $L^1$ | $\sum_{k,l}\lvert W_{k,l}\rvert$ |
| Elastik ağ (*elastic net*) | $\sum_{k,l}\beta W_{k,l}^2+\lvert W_{k,l}\rvert$ |

::: tip Örnek 4 — Soru
$x=[1;1;1;1]$, $w_1=[1;0;0;0]$, $w_2=[0{,}25;0{,}25;0{,}25;0{,}25]$ (s. 112). Skorlar aynı mı? $L^2$ ve $L^1$ hangisini yeğler?
:::

::: info Örnek 4 — Cevap
İkisinde de $w^\top x=1$.

- $L^2$: $R(w_1)=1$, $R(w_2)=4\cdot0{,}0625=\mathbf{0{,}25}$. $w_2$'yi seçer, **ağırlığı yayar**.
- $L^1$: ikisinde de 1. Ayırt etmez.

$w_2$ bütün girdilere bakar, tek bir girdinin bozulmasına daha dayanıklıdır.
:::

Görgül kaybı küçültmek neden mantıklıdır? Eğitim ve test örnekleri **aynı** bilinmeyen $P(x,y)$ dağılımından bağımsız çekiliyorsa eğitim kaybı, **beklenen kaybın** vekilidir (s. 113–115):

$$
\underbrace{\frac1n\sum_i\text{Loss}(y_i,f(x_i;\theta))}_{\text{görgül (eğitim)}}\;\approx\;\underbrace{\mathbb E_{(x,y)\sim P}\big[\text{Loss}(y,f(x;\theta))\big]}_{\text{beklenen (test)}}
$$

## Özet {#ozet}

- Öğrenme = hipotez sınıfı + kestirim ölçütü + model seçimi.
- k-NN ezberler: eğitimi ucuz, testi pahalı, ham pikselde zayıftır.
- Doğrusal sınıflandırıcı sınıf başına bir şablondur.
- SVM kaybı doğru sınıfın 1 pay ile önde olmasını ister.
- Düzenlileştirme, aynı kaybı veren ağırlıklar arasında seçim yapar. $L^2$ ağırlığı yayar.

## Kaynaklar

- `lec2-ml-overview.pdf`, s. 6–115. PDF bu depoda bulunmaz. Örnekler sunumdan alınmış ve yeniden hesaplanmıştır, iki farkın nedeni yerinde açıklanmıştır. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 5](https://www.deeplearningbook.org/contents/ml.html), s. 96–120.

## İlgili konular

- [Regresyon, genelleme ve MLE](./02b-regresyon-genelleme-ve-mle.md)
- [Öğrenme algoritmaları ve derin öğrenmeye geçiş](./00f-ogrenme-algoritmalari-ve-derin-ogrenmeye-gecis.md)
- [CMP784 ders dizini](./index.md)
