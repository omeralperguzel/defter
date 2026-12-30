# Sözcük anlamı ve sayım vektörleri

Bu sayfa `lec07-VectorSemantics_Word2vec.pdf` sunumunun 1–48. sayfalarını aynı sırayla anlatır. Devamı [Word2vec ve gömmeler](./07b-word2vec-ve-gommeler.md) sayfasındadır.

## Sözcük anlambilimi {#sozcuk-anlambilimi}

**Sözcük anlambilimi** (*lexical semantics*), sözcük anlamını inceler. Sözcüğü yalnızca bir dizgi, sıra numarası veya `DOG` gibi bir simge saymak anlam hakkında çıkarım yapmaya yetmez (s. 3).

### Sözlük birimi ve anlam {#lemma-ve-anlam}

- **Lemma:** Sözlük biçimi. `mouse`, `mice` için de lemmadır; `sing`, `sang` ve `sung` için `sing`.
- **Sözcük biçimi** (*word form*): Metinde geçen biçim (`sung`, `carpets`).
- **Anlam** (*word sense*): Lemmanın anlamlarından biri. `mouse`: kemirgen veya imleç aygıtı.
- **Sözcük anlamı belirginleştirme** (*word sense disambiguation*): Bağlamda hangi anlamın kullanıldığını bulma (s. 4–5).

### Anlam ilişkileri {#anlam-iliskileri}

![Eş anlamlılık, zıt anlamlılık, benzerlik, ilişkililik ve alt-üst kavram ilişkileri](./gorseller/07-01-sozcuk-iliskileri.svg)

**Eş anlamlılık** (*synonymy*): Anlamlar aynı veya neredeyse aynıdır (`couch`/`sofa`). Kusursuz eş anlamlılık büyük olasılıkla yoktur: `big sister` abla demektir, `large sister` demek değildir. **Karşıtlık ilkesi:** Biçim farkı anlam farkı getirir (s. 6).

**Zıt anlamlılık** (*antonymy*): Tek bir özellikte karşıttırlar (`hot`/`cold`, `rise`/`fall`), diğer yönlerden çok benzerler. Benzer bağlamlarda geçtikleri için eş anlamlılardan otomatik ayırmak zordur (s. 7).

**Benzerlik** (*similarity*): Ortak anlam öğeleri vardır, `cat` ile `dog` gibi. SimLex-999 insan puanları (0–10, s. 8–9):

| Çift | Puan | Çift | Puan |
| --- | --- | --- | --- |
| vanish – disappear | 9,8 | muscle – bone | 3,65 |
| behave – obey | 7,3 | modest – flexible | 0,98 |
| belief – impression | 5,95 | hole – agreement | 0,3 |

**İlişkililik** (*relatedness*): Benzemezler ama aynı olayda yer alırlar: `coffee` ile `cup`, `scalpel` ile `surgeon` (s. 10).

- **Anlam alanı** (*semantic field*): Bir konunun sözcükleri. Restoran: waiter, menu, plate, chef (s. 11).
- **Anlam çerçevesi** (*semantic frame*): Bir olayın katılımcıları ve bakış açıları. "Sam **bought** the book from John" ile "John **sold** the book to Sam" aynı ticari işlemi anlatır: alıcı Sam, satıcı John, mal kitap (s. 12).

**Alt ve üst kavram** (*hyponym / hypernym*): `car`, `vehicle`'ın alt kavramıdır. IS-A sıradüzeni kurar ve gerektirme sağlar: Her araba bir araçtır (s. 13–14).

**Çağrışım** (*connotation*): Duygu ve değerlendirme yükü. `happy` olumlu, `sad` olumsuz. Dilde ifade edilen olumlu veya olumsuz değerlendirmeye **duygu** (*sentiment*) denir (s. 15).

::: tip Alıştırma 1 — Soru
İlişkinin türünü bul: (a) `gül` – `çiçek` (b) `doktor` – `reçete` (c) `açık` – `kapalı` (d) `otobüs` – `minibüs` (e) `okul` – `mektep`
:::

::: details Alıştırma 1 — Cevap
- (a) Alt kavram – üst kavram
- (b) İlişkililik (sağlık alanı)
- (c) Zıt anlamlılık
- (d) Benzerlik
- (e) Eş anlamlılık. Kullanım tonları yine de farklıdır.
:::

## Vektör anlambilimi {#vektor-anlambilimi}

Anlamın bütün yönlerini kusursuz modelleyen bir yöntem yoktur. WordNet gibi sözlük veri tabanları bir seçenektir. Sunum, NLP'de en iyi güncel yaklaşım olarak **vektör anlambilimini** (*vector semantics*) gösterir (s. 17).

**Dağılımcı yaklaşım** (*distributionalist approach*): Wittgenstein'a göre "bir sözcüğün anlamı, dildeki kullanımıdır". Çok benzer bağlamlarda geçen sözcüklerin anlamları büyük olasılıkla benzerdir (s. 18).

::: tip Örnek 1 — Soru
`Ongchoi` ne demektir (s. 19)?

- Ongchoi is **delicious sauteed with garlic**.
- Ongchoi is superb **over rice**.
- …spinach **sauteed with garlic over rice**…
- …spinach leaves are **delicious**…
:::

::: info Örnek 1 — Cevap
`ongchoi` ile `spinach` (ıspanak) aynı bağlam sözcüklerini paylaşır. Öyleyse ıspanağa benzer bir yeşillik olmalıdır. Gerçekten de "su ıspanağı"dır.
:::

Vektör anlambilimi iki sezgiyi birleştirir (s. 20): Sözcük **çevresindeki sözcüklerle** tanımlanır ve çok boyutlu uzayda **bir nokta** olarak gösterilir. Bu vektörlere **gömme** (*embedding*) denir. Benzer sözcükler uzayda yakındır (s. 21).

Yararları (s. 22): Eğitimde görülmeyen ama **benzeri** görülen sözcüklerle de çalışılır. Etiketli veri gerekmez, düz metinden öğrenilir.

| Model | Vektör | Nasıl? |
| --- | --- | --- |
| tf-idf | Uzun, seyrek | Komşu sözcük sayımları |
| Word2vec | Kısa, yoğun | Komşuyu ayırt eden bir sınıflandırıcı |

Kaynak: s. 23.

## Birlikte görülme matrisleri {#birlikte-gorulme}

### Terim-belge matrisi {#terim-belge}

Satırlar sözcük, sütunlar belgedir (s. 25):

| | As You Like It | Twelfth Night | Julius Caesar | Henry V |
| --- | --- | --- | --- | --- |
| **battle** | 1 | 0 | 7 | 13 |
| **good** | 114 | 80 | 62 | 89 |
| **fool** | 36 | 58 | 1 | 4 |
| **wit** | 20 | 15 | 2 | 3 |

- **Sütun** bir belge vektörüdür. Benzer belgelerin sözcükleri benzerdir, bu bilgi erişiminde (*information retrieval*) kullanılır (s. 27).
- **Satır** bir sözcük vektörüdür. `battle` tarihî oyunlarda, `fool` komedilerde geçen türden bir sözcüktür (s. 28).

![Komedilerin fool, tarihî oyunların battle ekseni boyunca uzanması](./gorseller/07-02-belge-vektorleri.svg)

### Sözcük-sözcük matrisi {#sozcuk-sozcuk}

$|V|\times|V|$ boyutundadır. Hücre, hedef sözcüğün (satır) bağlam sözcüğüyle (sütun) kaç kez birlikte geçtiğini gösterir. Bağlam çoğunlukla ±4 sözcük gibi bir **penceredir** (s. 29).

| | aardvark | computer | data | result | pie | sugar |
| --- | --- | --- | --- | --- | --- | --- |
| **cherry** | 0 | 2 | 8 | 9 | 442 | 25 |
| **strawberry** | 0 | 0 | 0 | 1 | 60 | 19 |
| **digital** | 0 | 1670 | 1683 | 85 | 5 | 4 |
| **information** | 0 | 3325 | 3982 | 378 | 5 | 13 |

Kaynak: s. 30. Gerçek vektörlerin uzunluğu 50.000'i aşar ve çoğu değer sıfırdır: **seyrek** (*sparse*) gösterim (s. 31).

::: tip Alıştırma 2 — Soru
"kedi süt içti köpek su içti kedi uyudu" metninde ±1 pencereyle `içti` satırını çıkar.
:::

::: details Alıştırma 2 — Cevap
`içti` iki kez geçer: (süt, köpek) ve (su, kedi) komşularıyla.

| | süt | köpek | su | kedi | uyudu |
| --- | --- | --- | --- | --- | --- |
| **içti** | 1 | 1 | 1 | 1 | 0 |
:::

## Kosinüs benzerliği {#kosinus}

**Nokta çarpımı** $v\cdot w=\sum_iv_iw_i$ aynı boyutlarda büyük değer varsa yüksektir, ancak **uzun vektörleri kayırır**. Sık sözcüklerin vektörleri uzundur (s. 32–33). Uzunluğa bölünce **kosinüs** elde edilir (s. 34):

$$
\cos(v,w)=\frac{v\cdot w}{|v|\,|w|}=\frac{\sum_{i=1}^{N}v_iw_i}{\sqrt{\sum_{i=1}^{N}v_i^2}\,\sqrt{\sum_{i=1}^{N}w_i^2}}
$$

1 aynı yön, 0 dik, −1 ters yön demektir. Sayımlar negatif olamadığından burada sonuç 0–1 arasındadır.

::: tip Örnek 2 — Soru
`information` sözcüğüne `cherry` mi `digital` mi daha yakındır (s. 35)?

| | pie | data | computer |
| --- | --- | --- | --- |
| cherry | 442 | 8 | 2 |
| digital | 5 | 1683 | 1670 |
| information | 5 | 3982 | 3325 |
:::

::: info Örnek 2 — Cevap
$$
\cos(\text{cherry},\text{inf.})=\frac{442\cdot5+8\cdot3982+2\cdot3325}{\sqrt{442^2+8^2+2^2}\sqrt{5^2+3982^2+3325^2}}\approx0{,}018
$$

$$
\cos(\text{digital},\text{inf.})=\frac{5\cdot5+1683\cdot3982+1670\cdot3325}{\sqrt{5^2+1683^2+1670^2}\sqrt{5^2+3982^2+3325^2}}\approx0{,}996
$$

**`digital`** çok daha yakındır.
:::

![pie ve computer eksenlerinde üç sözcüğün vektörleri ve açıları](./gorseller/07-03-kosinus-acisi.svg)

::: tip Alıştırma 3 — Soru
$a=[1,2]$, $b=[10,20]$, $c=[2,1]$. $a$'ya nokta çarpımıyla ve kosinüsle en yakın vektör hangisidir?
:::

::: details Alıştırma 3 — Cevap
| | Nokta çarpımı | Kosinüs |
| --- | --- | --- |
| $a,b$ | 50 | 1,0 |
| $a,c$ | 4 | $4/5=0{,}8$ |

İkisinde de $b$. Ancak kosinüs $a$ ile $b$'nin **aynı yönde** olduğunu gösterir: $b$, $a$'nın 10 kat sık görülen eşidir. Nokta çarpımındaki 50 değeri ise yalnızca uzunluktan gelir.
:::

## TF-IDF {#tf-idf}

Sık birlikte geçen sözcükler önemlidir, ama `the` gibi her yerde geçenler önemsizdir. TF-IDF iki düşünceyi çarpar (s. 37–40):

$$
\text{tf}_{t,d}=\begin{cases}1+\log_{10}\text{count}(t,d)&\text{count}>0\\0&\text{count}=0\end{cases}\qquad\text{idf}_t=\log_{10}\frac{N}{\text{df}_t}\qquad w_{t,d}=\text{tf}_{t,d}\cdot\text{idf}_t
$$

- **tf** (*term frequency*): Sözcüğün belgedeki sıklığı. Logaritma bastırır: 1, 10, 100 geçiş için 1, 2, 3.
- **idf** (*inverse document frequency*): $N$ belge sayısı, $\text{df}_t$ sözcüğün geçtiği belge sayısı. Az belgede geçen sözcük ayırt edicidir.

::: tip Örnek 3 — Soru
Shakespeare'in $N=37$ oyununda `battle` 21, `good` 37, `fool` 36, `wit` 34 oyunda geçiyor. Terim-belge matrisini tf-idf ile yeniden hesapla (s. 41).
:::

::: info Örnek 3 — Cevap
**idf:** battle $\log_{10}(37/21)=0{,}246$; good $\log_{10}(37/37)=0$; fool $0{,}012$; wit $0{,}037$.

Örnek hücre: $w_{\text{fool, As You Like It}}$ $=(1+\log_{10}36)\cdot0{,}012$ $=2{,}556\cdot0{,}012$ $\approx0{,}030$

| | As You Like It | Twelfth Night | Julius Caesar | Henry V |
| --- | --- | --- | --- | --- |
| **battle** | 0,246 | 0 | 0,454 | 0,520 |
| **good** | 0 | 0 | 0 | 0 |
| **fool** | 0,030 | 0,033 | **0,012** | **0,019** |
| **wit** | 0,085 | 0,080 | 0,048 | 0,054 |

`good` her oyunda geçtiği için ayırt ediciliğini tamamen yitirir.
:::

::: warning Kaynak düzeltmesi
Sunumun 41. sayfasındaki tabloda `fool` için Julius Caesar 0,0012 ve Henry V 0,0019 yazar. Formül 10 kat büyüğünü verir: $1\cdot0{,}0119\approx0{,}012$ ve $(1+\log_{10}4)\cdot0{,}0119\approx0{,}019$. Aynı sayfadaki hesapta ağırlık da $\text{tf}$ diye adlandırılmıştır, sol taraf $w_{\text{fool, AYLI}}$ olmalıdır.
:::

::: tip Alıştırma 4 — Soru
1.000 belgelik derlemde `robot` 10 belgede geçiyor. Bir belgede 100 kez geçerse tf-idf ağırlığı kaçtır? `ve` 1.000 belgede geçiyor ve o belgede 500 kez geçiyorsa?
:::

::: details Alıştırma 4 — Cevap
- `robot`: $(1+2)\cdot\log_{10}(1000/10)=3\cdot2=\mathbf6$
- `ve`: idf $=\log_{10}1=0$, ağırlık $\mathbf0$. Sıklığın önemi kalmaz.
:::

**Belge karşılaştırma:** Belgedeki $k$ sözcük vektörünün ortalaması (**merkez**, *centroid*) alınır: $d=(w_1+\dots+w_k)/k$. İki belgenin benzerliği $\cos(d_1,d_2)$'dir (s. 42).

## PMI ve PPMI {#ppmi}

**Noktasal karşılıklı bilgi** (*pointwise mutual information*, PMI), iki sözcüğün rastlantıya göre ne kadar daha sık birlikte geçtiğini ölçer (s. 43–44):

$$
\text{PMI}(w,c)=\log_2\frac{P(w,c)}{P(w)P(c)},\qquad\text{PPMI}(w,c)=\max\big(\text{PMI}(w,c),\,0\big)
$$

Negatif değerler dev derlemler olmadan güvenilmezdir, bu yüzden **PPMI** onları 0 yapar.

::: tip Örnek 4 — Soru
Aşağıdaki sayımlardan PPMI(information, data) değerini bul (s. 45–47).

| | computer | data | result | pie | sugar | Toplam |
| --- | --- | --- | --- | --- | --- | --- |
| cherry | 2 | 8 | 9 | 442 | 25 | 486 |
| strawberry | 0 | 0 | 1 | 60 | 19 | 80 |
| digital | 1670 | 1683 | 85 | 5 | 4 | 3447 |
| information | 3325 | 3982 | 378 | 5 | 13 | 7703 |
| **Toplam** | 4997 | 5673 | 473 | 512 | 61 | **11716** |
:::

::: info Örnek 4 — Cevap
- $P(w,c)=3982/11716=0{,}3399$
- $P(w)=7703/11716=0{,}6575$
- $P(c)=5673/11716=0{,}4842$

$$
\text{PPMI}=\log_2\frac{0{,}3399}{0{,}6575\cdot0{,}4842}\approx\mathbf{0{,}094}
$$

Bütün matris:

| | computer | data | result | pie | sugar |
| --- | --- | --- | --- | --- | --- |
| **cherry** | 0 | 0 | 0 | 4,38 | 3,30 |
| **strawberry** | 0 | 0 | 0 | 4,10 | 5,51 |
| **digital** | 0,18 | 0,01 | 0 | 0 | 0 |
| **information** | 0,02 | 0,09 | 0,28 | 0 | 0 |

`information` ile `data` en çok birlikte geçen çifttir (3982) ama ikisi de çok sık olduğundan PPMI düşüktür. `strawberry`–`sugar` yalnızca 19 kez geçer, yine de en yüksek değeri alır.
:::

::: tip Alıştırma 5 — Soru
Aynı tablodan PPMI(digital, computer) ve PPMI(digital, result) değerlerini hesapla.
:::

::: details Alıştırma 5 — Cevap
Olasılıklar yerine sayımlarla: $\text{PMI}=\log_2\frac{f_{ij}\,N}{f_{i*}\,f_{*j}}$.

- computer: $\log_2\frac{1670\cdot11716}{3447\cdot4997}=\log_2(1{,}136)\approx\mathbf{0{,}18}$
- result: $\log_2\frac{85\cdot11716}{3447\cdot473}=\log_2(0{,}611)<0$, PPMI $=\mathbf0$
:::

### Nadir sözcük yanlılığı {#ppmi-alfa}

PMI çok nadir sözcüklere aşırı yüksek değer verir. Çare, bağlam olasılığını $\alpha=0{,}75$ üssüyle yumuşatmaktır (s. 48):

$$
P_\alpha(c)=\frac{\text{count}(c)^\alpha}{\sum_{c'}\text{count}(c')^\alpha}
$$

::: tip Örnek 5 — Soru
$P(a)=0{,}99$ ve $P(b)=0{,}01$ için $\alpha=0{,}75$ ile yeni olasılıkları bul.
:::

::: info Örnek 5 — Cevap
$$
P_\alpha(a)=\frac{0{,}99^{0{,}75}}{0{,}99^{0{,}75}+0{,}01^{0{,}75}}\approx0{,}97,\qquad P_\alpha(b)\approx0{,}03
$$

Nadir sözcüğün olasılığı 3 katına çıkar. PMI'nin paydası büyür, şişmiş değer düşer.
:::

## Özet {#ozet}

- Sözcük anlamı eş anlamlılık, zıtlık, benzerlik, ilişkililik, IS-A ve çağrışım gibi yönler taşır.
- Dağılımcı yaklaşım: Benzer bağlamlarda geçen sözcükler benzer anlamlıdır.
- Terim-belge matrisi belgeleri, sözcük-sözcük matrisi sözcükleri karşılaştırmaya uygundur.
- Kosinüs, uzunluktan arındırılmış nokta çarpımıdır.

| Ağırlıklandırma | Ölçtüğü | Zayıf noktası |
| --- | --- | --- |
| Ham sayım | Sıklık | `the` gibi sözcükler baskındır |
| tf-idf | Sıklık × ayırt edicilik | Seyrek ve uzun vektör |
| PPMI | Rastlantıdan sapma | Nadir sözcükleri şişirir |

## Kaynaklar

- `lec07-VectorSemantics_Word2vec.pdf`, s. 1–48 ve 80. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır, hesaplar kodla yenilenmiştir. Alıştırma 5 sunumun verisini kullanır, diğerleri bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026: [Bölüm 5](https://web.stanford.edu/~jurafsky/slp3/5.pdf), s. 2–10; [Ek J](https://web.stanford.edu/~jurafsky/slp3/J.pdf).

## İlgili konular

- [Word2vec ve gömmeler](./07b-word2vec-ve-gommeler.md)
- [CMP711 ders dizini](./index.md)
