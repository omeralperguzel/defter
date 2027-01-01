# Derin öğrenmeye giriş

Bu sayfa `lec1-introduction.pdf` sunumunun 32–150. sayfalarını aynı sırayla anlatır. İlk 31 sayfa dersin işleyişiyle ilgili olduğu için atlanmıştır. Sayfa numaraları PDF sayfasını gösterir; slaytta basılı numara bazı yerlerde farklıdır.

## Derin öğrenme nedir? {#nedir}

LeCun, Bengio ve Hinton'un tanımıyla **derin öğrenme** (*deep learning*), **birden çok işlem katmanından** oluşan modellerin verinin **birden çok soyutlama düzeyindeki gösterimlerini** öğrenmesidir (s. 37).

## Kısa tarihçe {#tarihce}

| Yıl | Gelişme | Önemi |
| --- | --- | --- |
| 1943 | McCulloch ve Pitts nöronu (s. 39) | İlk hesaplama modeli. Girdi toplamı eşiği aşarsa 1, aşmazsa 0. AND, OR, NOT kapıları |
| 1958 | Rosenblatt'ın **algılayıcısı** (*perceptron*, s. 40) | Ağırlıkları veriden öğrenen ikili sınıflandırıcı |
| 1969 | Minsky ve Papert (s. 41) | Algılayıcı yalnız **doğrusal ayrılabilir** fonksiyonları gösterir, XOR'u çözemez |
| 1986 | Geri yayılım (s. 42) | Çok katmanlı ağların eğitimi |
| 1989 | Evrişimli ağlar, evrensel yaklaşım teoremi (s. 42) | Çok katmanlı ağ kuramsal olarak her sürekli fonksiyona yaklaşabilir |
| 1997 | LSTM (s. 42) | Uzun dizilerde bellek |
| 2006 | Hinton ve Salakhutdinov (s. 45) | **Katman katman denetimsiz ön eğitim**, derin ağların eğitilebildiğini gösterdi |
| 2012 | AlexNet (s. 48) | ImageNet'te büyük sıçrama |
| 2024 | Fizik ve Kimya Nobel ödülleri (s. 36) | Alanın bilimdeki etkisi |

Minsky ve Papert'in kitabı, yapay zekâya ilginin ve desteğin azaldığı **yapay zekâ kışının** (*AI winter*) nedeni sayılır. Sunum bu bağlantının **yanlış kurulduğunu** belirtir (s. 41).

### 1990'larda neden tutmadı? {#neden-tutmadi}

Az etiketli veriye karşı çok parametre, elle tasarlanan özelliklere güven, dışbükey olmayan eniyileme, yorumlanamayan "kara kutu", yavaş donanım ve SVM'lerin başarısı (s. 43).

### 2006 atılımı {#2006}

Hinton ve Salakhutdinov kaybolan gradyana ilk çözümü getirdi (s. 44–45). Ağ **katman katman, denetimsiz** kurulur; böylece ilk katmanlar uygun ağırlıklarla başlar. Denetimli eğitim bu ağırlıkları yalnızca biraz değiştirir.

### 2012 devrimi {#2012}

**ImageNet** yarışmasında (ILSVRC) 1,2 milyon eğitim görüntüsü ve 1000 sınıf vardır. Ölçü **ilk 5 hatasıdır** (*top-5 error*): Doğru sınıf modelin ilk beş tahmininde yoksa hata sayılır (s. 47).

2012'de AlexNet %15,3, ikinci ekip %26,1 hata yaptı. AlexNet 7 gizli katman ve 60 milyon parametre içeriyordu; **ReLU, veri artırma ve seyreltmeyi** bir araya getirdi (s. 48).

::: tip Alıştırma 1 — Soru
AlexNet'in ikinci ekibe göre hatayı mutlak ve göreli olarak ne kadar azalttığını bul.
:::

::: details Alıştırma 1 — Cevap
Mutlak: $26{,}1-15{,}3=\mathbf{10{,}8}$ yüzde puanı. Göreli: $10{,}8/26{,}1\approx\mathbf{\%41}$.
:::

### Son başarılar {#uygulamalar}

Nesne tespiti ve bölütleme, duruş tahmini, stil aktarımı, görüntü üretimi, çeviri, arama, soru yanıtlama, görüntü altyazılama, çizge ağları, Go ve StarCraft II, robotik, otonom sürüş, tıbbi görüntüleme, protein yapısı tahmini, GPT-4 ve Gemini gibi temel modeller (s. 49–81).

## Neden şimdi? {#neden-simdi}

Üç etken birleşti (s. 82–89):

1. **Büyük veri.** Sunumdaki tabloda bir atılım, kullandığı **veri kümesinden ortalama 3 yıl**, **algoritmasından ortalama 18 yıl** sonra gelmiştir (s. 84). Darboğaz çoğunlukla veriydi. Örneğin GoogLeNet (2014) ImageNet'i (2010) ve evrişimli ağları (1989) kullandı.
2. **Güçlü donanım.** Matris çarpımı ve evrişim GPU'da koşut yürür (s. 85).
3. **Derin ağı eğitmenin işleyen yolları** (s. 86–88):

| Sorun | Çözüm | Ayrıntı |
| --- | --- | --- |
| Aşırı uyum | Seyreltme (*dropout*) | [Düzenlileştirme](./04b-duzenlilestirme.md#seyreltme) |
| Zor eniyileme | Yığın normalleştirme (*batch normalization*) | [Başlatma ve normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md#yigin-normallestirme) |
| Çok derin ağın bozulması | Artık bağlantı (*residual connection*) | [CNN mimarileri](./05b-cnn-mimarileri.md#resnet) |

Hazır yazılım çatıları da yaygınlaşmayı hızlandırdı (s. 89).

## Öyleyse derin öğrenme nedir? Üç ana fikir {#uc-ana-fikir}

Derin öğrenme üç fikrin birleşimidir (s. 91):

1. Hiyerarşik birleşimlilik
2. Uçtan uca öğrenme
3. Dağıtık gösterim

### 1. Hiyerarşik birleşimlilik {#birlesimlilik}

Karmaşık bir fonksiyon iki yolla kurulabilir (s. 96–99):

| | Doğrusal birleşim | **Bileşke** (*composition*) |
| --- | --- | --- |
| Biçim | $f(x)=\sum_i\alpha_ig_i(x)$ | $f(x)=g_1(g_2(\dots g_n(x)))$ |
| Örnek | Çekirdek yöntemleri, topluluklar | Derin öğrenme |
| Yapı | Geniş ve sığ | Katmanlı |

Dünyadaki sinyaller de hiyerarşiktir (s. 95):

- **Görü:** piksel → kenar → doku → motif → parça → nesne
- **Konuşma:** örnek → spektral bant → biçimlendirici → ses birimi → sözcük
- **Dil:** karakter → sözcük → öbek → cümle → öykü

Evrişimli ağlarda ilk katmanlar kenar ve renkleri, orta katmanlar köşe ve parçaları, son katmanlar nesneleri gösterir (s. 100–102). Memelilerin görme korteksi de aşamalı çalışır (s. 103).

![Sığ ve derin öğrenme akışı](./gorseller/01-01-sig-ve-derin.svg)

### 2. Uçtan uca öğrenme {#uctan-uca}

| | Geleneksel (s. 93, 105) | Ara dönem (s. 106) | Derin öğrenme (s. 107–109) |
| --- | --- | --- | --- |
| Özellik çıkarıcı | Elle tasarlanır: SIFT/HOG, MFCC, sözcük torbası | Kısmen denetimsiz öğrenilir: $k$-ortalama, Gauss karışımı | **Öğrenilir** |
| Sınıflandırıcı | Öğrenilir | Öğrenilir | Öğrenilir |
| Ortak hedef | Yok | Yok | Bütün katmanlar **aynı kaybı** küçültür |

**Uçtan uca** (*end-to-end*) ağda her katman, girdiyi daha üst düzey bir gösterime çevirir. Üst düzey özellikler daha geneldir ve değişimlere karşı daha **değişmezdir** (*invariant*). Alt düzey özellikler sınıflar arasında paylaşılır (s. 108).

### 3. Dağıtık gösterim {#dagitik-gosterim}

| | Yerel (*localist*, s. 111) | **Dağıtık** (*distributed*, s. 112) |
| --- | --- | --- |
| Kural | Her kavrama bir nöron | Her kavram çok nöronla, her nöron çok kavramda |
| Artısı | Anlaması ve kodlaması kolay | Az nöronla çok kavram, benzerlik bilgisi |
| Eksisi | Bileşenli veride çok verimsiz | Tek nörona bakarak yorumlamak zor |

::: tip Örnek 1 — Soru
4 şekil, 5 renk ve 3 boyut olsun. Her birleşimi ayırt etmek için yerel ve dağıtık gösterimde kaç nöron gerekir?
:::

::: info Örnek 1 — Cevap
- Yerel: her birleşime bir nöron, $4\cdot5\cdot3=\mathbf{60}$
- Dağıtık: her özelliğe bir nöron, $4+5+3=\mathbf{12}$

Dağıtık gösterim, hiç görülmemiş "büyük mor üçgen" birleşimini de ifade edebilir.
:::

Yer sınıflandırma için eğitilen bir ağın içinde, etiket verilmediği hâlde **nesne algılayan birimler** ortaya çıkmıştır (s. 113).

## Temel modeller çağı {#temel-modeller}

Uçtan uca sıfırdan eğitim artık eskisi kadar yaygın değildir (s. 115–116). **Temel model** (*foundation model*) büyük veriyle bir kez eğitilir, sonra göreve göre **ince ayarlanır** ya da doğrudan kullanılır. Birleşimlilik ve dağıtık gösterim geçerliliğini korur.

::: tip Alıştırma 2 — Soru
Aktivasyonları $f(z)=z$ olan 10 katmanlı bir ağ hiyerarşik birleşimliliğin yararını sağlar mı?
:::

::: details Alıştırma 2 — Cevap
**Hayır.** $W_{10}\cdots W_2W_1x=Wx$ olur, yani bütün ağ tek bir doğrusal katmana iner. Katmanlar arasında **doğrusal olmayan** dönüşüm şarttır.
:::

## Derin öğrenmenin yararları ve sorunları {#kazanclar-ve-sorunlar}

### Yararları {#yararlar}

(s. 117) Genellikle daha yüksek başarım ve uzman özelliği bulunmayan alanlarda (derinlik kamerası, çok bantlı görüntü, gen ifadesi) çalışabilme.

### Sorunları {#sorunlar}

Başlıca itirazlar ve yanıtları (s. 118–122):

| Sorun | Açıklama | Yaygın yanıt |
| --- | --- | --- |
| Dışbükey değil | Farklı başlangıç farklı yerel en küçüğe götürür, kuramsal güvence yok | "İlginç öğrenme problemleri zaten dışbükey değildir" |
| Hatanın yeri belirsiz | Boru hattında her aşama ayrı sınanır, uçtan uca sistemde sınanamaz | Özellikleri görselleştir, ara katmanlara kayıp ekle, ön eğit |
| Yeniden üretme zor | Rastgelelik ve dışbükey olmama sonucu | Ortak kütüphane ve çatılar |

Son bölüm abartılı başlıklara karşı uyarır. 1958'de algılayıcı için yazılanlar bugünkülere benzer (s. 123). Görüntü üretiminde 2022'de "fincandaki kaşık" ile "kaşıktaki fincan" ayırt edilemiyordu (s. 137–138). Bugünün video modelleri de gerçekçi görünse bile **fiziksel sağduyuda** zayıftır (s. 144).

::: tip Alıştırma 3 — Soru
Görüntü altyazılayan uçtan uca bir model yanlış cümle kuruyor. Nesne tespiti, sözcük seçimi ve cümle kurma aşamalarından oluşan bir boru hattına göre hatayı bulmak neden daha zordur?
:::

::: details Alıştırma 3 — Cevap
Boru hattında bir aşamaya doğru girdi (*oracle*) verilip yalnız o aşama ölçülebilir. Uçtan uca modelin ara gösterimlerinin **anlamı önceden belli değildir**, doğru değerleri de yoktur. Hata görme kısmından da dil kısmından da gelmiş olabilir. Karşılığında aşamalar arasında hata birikmesi azalır ve bütün sistem tek hedefle eniyilenir.
:::

## Özet {#ozet}

- Derin öğrenme, gösterimleri çok katmanda veriden öğrenir.
- Algoritmaların çoğu eskidir. 2012 sonrası sıçramayı **veri, GPU ve eğitim teknikleri** sağladı.
- Üç ana fikir: hiyerarşik birleşimlilik, uçtan uca öğrenme, dağıtık gösterim.
- Dağıtık gösterim, birleşimleri toplam kadar nöronla ifade eder; yerel gösterim çarpım kadar nöron ister.
- Başlıca sorunlar: dışbükey olmama, hatanın yerini bulma, yeniden üretme.

## Kaynaklar

- `lec1-introduction.pdf`, s. 32–150. PDF bu depoda bulunmaz. Örnek ve alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 1](https://www.deeplearningbook.org/contents/intro.html).

## İlgili konular

- [Öğrenme ve doğrusal sınıflandırma](./02a-ogrenme-ve-dogrusal-siniflandirma.md)
- [Algılayıcı ve çok katmanlı ağlar](./03a-algilayici-ve-mlp.md)
- [CMP784 ders dizini](./index.md)
